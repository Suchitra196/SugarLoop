export type WasteType = 
  | 'Bagasse'
  | 'Press Mud'
  | 'Molasses / Spent Wash'
  | 'Field Residue (Trash / Tops / Leaves)';

export type IndustryType =
  | 'Cogeneration Plant'
  | 'Paper-Pulp Mill'
  | 'Particleboard Manufacturer'
  | 'Packaging-Tableware Manufacturer'
  | 'Ethanol Distillery'
  | 'Biogas-BioCNG Plant'
  | 'Composting-Bio-fertilizer Unit'
  | 'Briquette-Pellet Manufacturer';

export type IndustrySubType = 'Startup' | 'Small-Medium Scale' | 'Micro Processor';

export type QuantityUnit = 'Tons' | 'Acres Harvested';

export type AvailabilityWindow = 'Ready now' | 'This week' | 'In 2 weeks';

export type BagasseMoisture = 'Wet' | 'Dry';

export type FieldResidueProcessing = 'Baled-Shredded' | 'Loose';

export interface LocationPoint {
  name: string;
  taluka: string;
  district: string;
  lat: number;
  lng: number;
}

export interface FarmerEntry {
  id: string;
  farmerName: string;
  contactNumber: string;
  wasteType: WasteType;
  quantityUnit: QuantityUnit;
  rawQuantity: number;
  quantityTons: number;
  acres?: number;
  location: LocationPoint;
  availability: AvailabilityWindow;
  bagasseMoisture?: BagasseMoisture;
  fieldResidueProcessing?: FieldResidueProcessing;
  dateAdded: string;
}

export interface IndustryFacility {
  id: string;
  facilityName: string;
  industryType: IndustryType;
  subTypeLabel: IndustrySubType;
  location: LocationPoint;
  wasteTypesAccepted: WasteType[];
  capacity: number; // tons/month or tons/day
  capacityUnit: 'tons/day' | 'tons/month';
  priceOfferedPerTon: number; // ₹ per ton
  minimumQuantityAccepted: number; // tons
  contactPerson: string;
  phone: string;
  ratingAverage?: number;
  ratingCount?: number;
}

export interface ScoreBreakdown {
  profit: number; // Price per ton * tons
  transportCost: number; // Distance (km) * ₹15/km/ton * tons
  environmentalBenefit: number; // 4 to 9 points
  investmentSetupCost: number; // 2 to 8 points (subtracted)
  rawScore: number;
}

export interface BgeM3SemanticScore {
  denseSimilarity: number; // 0 - 100%
  lexicalOverlap: number; // 0 - 100%
  multiLingualIntentFit: number; // 0 - 100%
  biochemicalCompatibility: number; // 0 - 100%
  hybridScore: number; // Combined weighted semantic + DSS score
  matchedTokens: string[];
  semanticExplanation: string;
}

export interface CarbonCreditInfo {
  eligible: boolean;
  totalTCO2e: number;
  estimatedMinInr: number;
  estimatedMaxInr: number;
  reason: string;
  disclaimer: string;
}

export interface AggregationOption {
  needed: boolean;
  message: string;
  nearbyFarmerCount: number;
  nearbyFarmers: FarmerEntry[];
  combinedQuantityTons: number;
}

export interface MatchedIndustryResult {
  industry: IndustryFacility;
  distanceKm: number;
  isBeyondIdealRadius: boolean;
  scoreBreakdown: ScoreBreakdown;
  carbonCredit: CarbonCreditInfo | null;
  plainLanguageReason: string;
  aggregation: AggregationOption | null;
  bgeM3Score?: BgeM3SemanticScore;
}

export interface MatchingOutput {
  isLooseFieldResidue: boolean;
  mulchingRecommendationMessage?: string;
  results: MatchedIndustryResult[];
  eliminatedCount: number;
  totalEvaluated: number;
  stepNotes: string[];
}

export interface TransporterContact {
  id: string;
  name: string;
  location: string;
  phone: string;
  vehicleType: string;
  capacityTons: number;
  ratePerKmTon: number;
  availableNow: boolean;
}

export type UserRole = 'farmer' | 'industry';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  phone: string;
  district: string;
  taluka?: string;
  wasteTypeOrIndustryType?: string;
  quantityOrCapacity?: number;
  organization?: string;
  farmerCode?: string;
  reliabilityScore?: number;
  overallRating?: number;
  totalRatingsCount?: number;
}

export interface FarmerRatingReview {
  id: string;
  farmerId: string;
  farmerName: string;
  industryId: string;
  industryName: string;
  industryType: IndustryType;
  rating: number; // 1 to 5
  timelinessScore: number; // 1 to 5
  moistureAccuracyScore: number; // 1 to 5
  feedback: string;
  transactionTons: number;
  wasteType: WasteType;
  date: string;
  verifiedTransaction: boolean;
}

export interface TransactionRecord {
  id: string;
  farmerId: string;
  farmerName: string;
  industryId: string;
  industryName: string;
  industryType: IndustryType;
  wasteType: WasteType;
  quantityTons: number;
  pricePerTon: number;
  grossPayout: number;
  transportCost: number;
  netRevenue: number;
  date: string;
  status: 'Completed' | 'In Transit' | 'Pending Verification';
  paymentMethod: string;
  carbonCreditsEarned?: CarbonCreditInfo | null;
  industryRatingGiven?: {
    rating: number;
    feedback: string;
    date: string;
  };
}

export interface IndustryRequirement {
  id: string;
  industryId: string;
  industryName: string;
  industryType: IndustryType;
  wasteTypesRequired: WasteType[];
  dailyRequiredTons: number;
  offeredPricePerTon: number;
  minimumBatchTons: number;
  preferredTaluka?: string;
  status: 'Active' | 'Fulfilled' | 'Paused';
  datePosted: string;
}

export interface RatingReview {
  id: string;
  targetId: string; // Industry ID or Farmer ID
  targetName: string;
  raterRole: 'Farmer' | 'Industry';
  rating: number; // 1 to 5
  feedback: string;
  timestamp: string;
}

export interface GovernmentScheme {
  id: string;
  title: string;
  shortTag: string;
  agency: string;
  financialAssistance: string;
  targetWaste: string;
  eligibleBeneficiaries: string;
  description: string;
  keyBenefits: string[];
  linkText: string;
}
