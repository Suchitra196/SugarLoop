import {
  FarmerEntry,
  IndustryFacility,
  IndustryType,
  MatchingOutput,
  MatchedIndustryResult,
  ScoreBreakdown,
  CarbonCreditInfo,
  AggregationOption,
  WasteType,
  BagasseMoisture,
  FieldResidueProcessing,
  LocationPoint
} from '../types';
import { computeBgeM3Score } from '../services/bgeM3Engine';

/**
 * Haversine formula to calculate the distance between two coordinates in km
 */
export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10; // 1 decimal place
}

/**
 * Fixed Environmental Benefit values per exact Industry Type
 */
export const ENVIRONMENTAL_BENEFIT_SCORES: Record<IndustryType, number> = {
  'Biogas-BioCNG Plant': 9,
  'Composting-Bio-fertilizer Unit': 8,
  'Cogeneration Plant': 7,
  'Ethanol Distillery': 6,
  'Briquette-Pellet Manufacturer': 6,
  'Paper-Pulp Mill': 5,
  'Packaging-Tableware Manufacturer': 5,
  'Particleboard Manufacturer': 4,
};

/**
 * Fixed Investment/Setup Cost values per exact Industry Type (higher = more friction, subtracted)
 */
export const INVESTMENT_SETUP_COST_SCORES: Record<IndustryType, number> = {
  'Composting-Bio-fertilizer Unit': 2,
  'Briquette-Pellet Manufacturer': 4,
  'Packaging-Tableware Manufacturer': 4,
  'Biogas-BioCNG Plant': 6,
  'Particleboard Manufacturer': 6,
  'Paper-Pulp Mill': 7,
  'Cogeneration Plant': 7,
  'Ethanol Distillery': 8,
};

/**
 * Calculate estimated tons from acres based on exact prompt conversions:
 * Bagasse = 30% of cane weight (approx 35 t/acre cane -> 10.5 t/acre bagasse)
 * Press Mud = 4% of cane weight (approx 35 t/acre cane -> 1.4 t/acre press mud)
 * Molasses = 4% of cane weight (approx 35 t/acre cane -> 1.4 t/acre molasses)
 * Field Residue = 5-15 tons/acre (average 10 tons/acre)
 */
export function convertAcresToTons(wasteType: WasteType, acres: number): number {
  const avgCaneYieldPerAcre = 35; // typical sugarcane yield in Maharashtra (35-40 tons/acre)
  switch (wasteType) {
    case 'Bagasse':
      return Math.round(acres * avgCaneYieldPerAcre * 0.30 * 10) / 10; // 10.5 tons/acre
    case 'Press Mud':
      return Math.round(acres * avgCaneYieldPerAcre * 0.04 * 10) / 10; // 1.4 tons/acre
    case 'Molasses / Spent Wash':
      return Math.round(acres * avgCaneYieldPerAcre * 0.04 * 10) / 10; // 1.4 tons/acre
    case 'Field Residue (Trash / Tops / Leaves)':
      return Math.round(acres * 10 * 10) / 10; // average 10 tons/acre
    default:
      return acres * 10;
  }
}

/**
 * Step 1 Compatibility Checker (Hard Rule)
 */
export function isCompatibleWasteIndustry(
  wasteType: WasteType,
  industryType: IndustryType,
  bagasseMoisture?: BagasseMoisture,
  fieldResidueProcessing?: FieldResidueProcessing
): boolean {
  if (wasteType === 'Bagasse') {
    if (bagasseMoisture === 'Dry') {
      return (
        industryType === 'Cogeneration Plant' ||
        industryType === 'Paper-Pulp Mill' ||
        industryType === 'Particleboard Manufacturer' ||
        industryType === 'Packaging-Tableware Manufacturer'
      );
    } else if (bagasseMoisture === 'Wet') {
      return (
        industryType === 'Biogas-BioCNG Plant' ||
        industryType === 'Cogeneration Plant' ||
        industryType === 'Paper-Pulp Mill' ||
        industryType === 'Particleboard Manufacturer' ||
        industryType === 'Packaging-Tableware Manufacturer'
      );
    }
    return false;
  }

  if (wasteType === 'Press Mud') {
    return (
      industryType === 'Composting-Bio-fertilizer Unit' ||
      industryType === 'Biogas-BioCNG Plant'
    );
  }

  if (wasteType === 'Molasses / Spent Wash') {
    return (
      industryType === 'Ethanol Distillery' ||
      industryType === 'Biogas-BioCNG Plant'
    );
  }

  if (wasteType === 'Field Residue (Trash / Tops / Leaves)') {
    if (fieldResidueProcessing === 'Baled-Shredded') {
      return (
        industryType === 'Briquette-Pellet Manufacturer' ||
        industryType === 'Biogas-BioCNG Plant'
      );
    }
    // If Loose, no industry match is allowed
    return false;
  }

  return false;
}

/**
 * Step 5 Carbon Credit Calculation
 */
export function calculateCarbonCredit(
  wasteType: WasteType,
  industryType: IndustryType,
  quantityTons: number,
  fieldResidueProcessing?: FieldResidueProcessing
): CarbonCreditInfo | null {
  let totalTCO2e = 0;
  let reason = '';

  // 1. Field Residue (Baled-Shredded) -> any matched industry
  if (
    wasteType === 'Field Residue (Trash / Tops / Leaves)' &&
    fieldResidueProcessing === 'Baled-Shredded'
  ) {
    // 0.88 * 1.30 * 0.90 * 0.75 = 0.7722 tCO2e per wet tonne
    const factor = 0.88 * 1.30 * 0.90 * 0.75;
    totalTCO2e = Math.round(quantityTons * factor * 100) / 100;
    reason = 'Credited for avoided open-field burning.';
  }
  // 2. Bagasse -> Cogeneration Plant ONLY
  else if (wasteType === 'Bagasse' && industryType === 'Cogeneration Plant') {
    totalTCO2e = Math.round(quantityTons * 0.9 * 100) / 100;
    reason = 'Credited for fossil fuel / grid electricity displacement via efficient cogeneration.';
  }
  // 3. Press Mud -> Biogas-BioCNG Plant ONLY
  else if (wasteType === 'Press Mud' && industryType === 'Biogas-BioCNG Plant') {
    totalTCO2e = Math.round(quantityTons * 0.5 * 100) / 100;
    reason = 'Credited for avoided methane emissions and fossil fuel displacement via CBG.';
  }
  // 4. Molasses / Spent Wash -> Biogas-BioCNG Plant ONLY
  else if (wasteType === 'Molasses / Spent Wash' && industryType === 'Biogas-BioCNG Plant') {
    totalTCO2e = Math.round(quantityTons * 0.5 * 100) / 100;
    reason = 'Credited for avoided methane emissions and fossil fuel displacement via CBG.';
  } else {
    // Do not show any carbon estimate for other combinations
    return null;
  }

  const estimatedMinInr = Math.round(totalTCO2e * 800);
  const estimatedMaxInr = Math.round(totalTCO2e * 1200);

  const formattedDisclaimer = `Estimated CO2e potential: ${totalTCO2e} tonnes (~₹${estimatedMinInr.toLocaleString('en-IN')}-${estimatedMaxInr.toLocaleString('en-IN')} at current market rate of ₹800-1200/tonne). This is an ESTIMATE ONLY — actual carbon credit issuance requires enrollment through a certified FPO/aggregator and third-party verification. Not paid directly through this platform.`;

  return {
    eligible: true,
    totalTCO2e,
    estimatedMinInr,
    estimatedMaxInr,
    reason,
    disclaimer: formattedDisclaimer
  };
}

/**
 * Generate plain-language reason explaining why the facility is recommended
 */
export function generatePlainLanguageReason(
  facility: IndustryFacility,
  scoreBreakdown: ScoreBreakdown,
  distanceKm: number,
  carbonCredit: CarbonCreditInfo | null
): string {
  const netFinancial = scoreBreakdown.profit - scoreBreakdown.transportCost;
  const envScore = scoreBreakdown.environmentalBenefit;

  if (distanceKm <= 15 && netFinancial > 0 && envScore >= 7) {
    return `Highly recommended: Ultra-close proximity (${distanceKm} km) minimizes transport expenses while offering ₹${facility.priceOfferedPerTon}/ton with peak environmental sustainability score (${envScore}/9).`;
  }

  if (scoreBreakdown.profit >= 50000 && scoreBreakdown.transportCost < scoreBreakdown.profit * 0.2) {
    return `Recommended because it yields high net returns (₹${Math.round(netFinancial).toLocaleString('en-IN')}) with manageable freight and a favorable setup cost rating.`;
  }

  if (facility.industryType === 'Biogas-BioCNG Plant') {
    return `Recommended as a top circular-economy destination with highest environmental rating (9/9) and valuable biomethane valorization.`;
  }

  if (facility.industryType === 'Cogeneration Plant') {
    return `Recommended for strong local mill off-take, high boiler conversion efficiency, and grid power displacement.`;
  }

  return `Recommended because it offers strong net revenue (₹${Math.round(netFinancial).toLocaleString('en-IN')}) after transport cost, paired with reliable facility capacity.`;
}

/**
 * Main Rule-Based Decision Support Matching Engine
 */
export function runMatchingEngine(
  farmer: FarmerEntry,
  allIndustries: IndustryFacility[],
  allFarmers: FarmerEntry[],
  userCustomQuery?: string
): MatchingOutput {
  const stepNotes: string[] = [];
  const farmerTons = farmer.quantityTons;

  // STEP 1 - Check Loose Field Residue hard stop
  if (
    farmer.wasteType === 'Field Residue (Trash / Tops / Leaves)' &&
    farmer.fieldResidueProcessing === 'Loose'
  ) {
    return {
      isLooseFieldResidue: true,
      mulchingRecommendationMessage:
        'Loose field residue is not economical to transport — recommend in-field mulching or baling first.',
      results: [],
      eliminatedCount: allIndustries.length,
      totalEvaluated: allIndustries.length,
      stepNotes: [
        'Hard Filter: Loose field residue detected. In-situ mulching or mechanical baling required before industrial transport.'
      ]
    };
  }

  stepNotes.push(`Step 1: Evaluated ${allIndustries.length} facilities against compatibility table.`);

  // STEP 1 - Compatibility filter
  const step1Passed: IndustryFacility[] = [];

  for (const ind of allIndustries) {
    // (a) Waste type accepted inside industry's accepted list
    const acceptsWaste = ind.wasteTypesAccepted.includes(farmer.wasteType);
    // (b) Moisture/processing condition satisfied
    const meetsProcessing = isCompatibleWasteIndustry(
      farmer.wasteType,
      ind.industryType,
      farmer.bagasseMoisture,
      farmer.fieldResidueProcessing
    );

    if (acceptsWaste && meetsProcessing) {
      step1Passed.push(ind);
    }
  }

  stepNotes.push(
    `Step 1 Passed: ${step1Passed.length} compatible facilities match "${farmer.wasteType}" (${farmer.bagasseMoisture || farmer.fieldResidueProcessing || 'Standard'}).`
  );

  // STEP 2 - Quantity filter with Aggregation Rule
  interface Step2Candidate {
    industry: IndustryFacility;
    aggregation: AggregationOption | null;
  }

  const step2Passed: Step2Candidate[] = [];

  for (const ind of step1Passed) {
    if (farmerTons >= ind.minimumQuantityAccepted) {
      // Meets directly
      step2Passed.push({ industry: ind, aggregation: null });
    } else {
      // Below minimum: Search other farmers within 10km with SAME waste type and overlapping availability
      const nearbyEligible = allFarmers.filter((other) => {
        if (other.id === farmer.id) return false;
        if (other.wasteType !== farmer.wasteType) return false;

        // Check 10km radius
        const dist = calculateHaversineDistance(
          farmer.location.lat,
          farmer.location.lng,
          other.location.lat,
          other.location.lng
        );

        if (dist > 10) return false;

        // Check overlapping availability
        if (farmer.availability === 'Ready now') {
          return other.availability === 'Ready now' || other.availability === 'This week';
        }
        if (farmer.availability === 'This week') {
          return true; // overlaps with Ready now, This week, In 2 weeks
        }
        if (farmer.availability === 'In 2 weeks') {
          return other.availability === 'This week' || other.availability === 'In 2 weeks';
        }
        return true;
      });

      const pooledQuantity = farmerTons + nearbyEligible.reduce((acc, f) => acc + f.quantityTons, 0);

      if (pooledQuantity >= ind.minimumQuantityAccepted) {
        step2Passed.push({
          industry: ind,
          aggregation: {
            needed: true,
            message: `Combine with ${nearbyEligible.length} nearby farmer(s) to meet minimum — total: ${pooledQuantity} tons.`,
            nearbyFarmerCount: nearbyEligible.length,
            nearbyFarmers: nearbyEligible,
            combinedQuantityTons: pooledQuantity
          }
        });
      }
      // If no combination reaches the minimum, remove
    }
  }

  stepNotes.push(`Step 2 Passed: ${step2Passed.length} facilities passed quantity and aggregation checks.`);

  // STEP 3 - Distance filter
  interface Step3Candidate {
    industry: IndustryFacility;
    distanceKm: number;
    aggregation: AggregationOption | null;
  }

  const withDistances: Step3Candidate[] = step2Passed.map((item) => {
    const dist = calculateHaversineDistance(
      farmer.location.lat,
      farmer.location.lng,
      item.industry.location.lat,
      item.industry.location.lng
    );
    return {
      industry: item.industry,
      distanceKm: dist,
      aggregation: item.aggregation
    };
  });

  // Filter within 50km
  const within50km = withDistances.filter((item) => item.distanceKm <= 50);

  let step3Passed: Array<Step3Candidate & { isBeyondIdealRadius: boolean }> = [];

  if (within50km.length > 0) {
    step3Passed = within50km.map((item) => ({ ...item, isBeyondIdealRadius: false }));
    stepNotes.push(`Step 3: Found ${step3Passed.length} facility(ies) within ideal 50km radius.`);
  } else if (withDistances.length > 0) {
    // 0 industries remain within 50km -> show the single closest one regardless of distance with note
    withDistances.sort((a, b) => a.distanceKm - b.distanceKm);
    const closest = withDistances[0];
    step3Passed = [{ ...closest, isBeyondIdealRadius: true }];
    stepNotes.push(`Step 3: No facility within 50km. Selected closest facility (${closest.distanceKm} km) with radius disclaimer.`);
  } else {
    stepNotes.push(`Step 3: No facilities found.`);
  }

  // STEP 4 - Scoring
  // Score = Profit + Environmental Benefit - Transport Cost - Investment/Setup Cost
  // Profit = Price offered per ton * Farmer's quantity (tons)
  // Transport Cost = Distance (km) * ₹15/km/ton * Farmer's quantity (tons)
  const scoredResults: MatchedIndustryResult[] = step3Passed.map((item) => {
    const ind = item.industry;
    const profit = ind.priceOfferedPerTon * farmerTons;
    const transportCost = item.distanceKm * 15 * farmerTons;
    const environmentalBenefit = ENVIRONMENTAL_BENEFIT_SCORES[ind.industryType] || 5;
    const investmentSetupCost = INVESTMENT_SETUP_COST_SCORES[ind.industryType] || 5;

    const rawScore = profit + environmentalBenefit - transportCost - investmentSetupCost;

    const scoreBreakdown: ScoreBreakdown = {
      profit: Math.round(profit),
      transportCost: Math.round(transportCost),
      environmentalBenefit,
      investmentSetupCost,
      rawScore: Math.round(rawScore * 10) / 10
    };

    // STEP 5 - Carbon Credit Estimate
    const carbonCredit = calculateCarbonCredit(
      farmer.wasteType,
      ind.industryType,
      farmerTons,
      farmer.fieldResidueProcessing
    );

    // STEP 6 - Plain language reason
    const plainLanguageReason = generatePlainLanguageReason(
      ind,
      scoreBreakdown,
      item.distanceKm,
      carbonCredit
    );

    // BGE-M3 Multilingual Semantic Retrieval Scoring (BAAI/bge-m3)
    const bgeM3Score = computeBgeM3Score(farmer, ind, userCustomQuery);

    return {
      industry: ind,
      distanceKm: item.distanceKm,
      isBeyondIdealRadius: item.isBeyondIdealRadius,
      scoreBreakdown,
      carbonCredit,
      plainLanguageReason,
      aggregation: item.aggregation,
      bgeM3Score
    };
  });

  // STEP 6 - Rank by Score descending & Top 3
  scoredResults.sort((a, b) => b.scoreBreakdown.rawScore - a.scoreBreakdown.rawScore);
  const top3 = scoredResults.slice(0, 3);

  stepNotes.push(`Step 4 & 6: Ranked ${scoredResults.length} facilities by net score. Selected top ${top3.length}.`);

  return {
    isLooseFieldResidue: false,
    results: top3,
    eliminatedCount: allIndustries.length - top3.length,
    totalEvaluated: allIndustries.length,
    stepNotes
  };
}
