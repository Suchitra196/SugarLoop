import React, { useState } from 'react';
import {
  UserProfile,
  TransactionRecord,
  FarmerRatingReview,
  WasteType,
  IndustryType,
  FieldResidueProcessing,
  CarbonCreditInfo
} from '../types';
import { Language, TRANSLATIONS } from '../utils/translations';
import { calculateCarbonCredit } from '../utils/matchingEngine';
import {
  Leaf,
  Award,
  Star,
  ShieldCheck,
  TrendingUp,
  History,
  Calculator,
  Calendar,
  Building2,
  CheckCircle2,
  AlertCircle,
  FileText,
  BadgePercent,
  Flame,
  Zap,
  Info,
  Scale,
  DollarSign,
  ArrowUpRight
} from 'lucide-react';

interface FarmerDashboardProps {
  currentLang: Language;
  currentUser: UserProfile;
  transactions: TransactionRecord[];
  ratings: FarmerRatingReview[];
}

export const FarmerDashboard: React.FC<FarmerDashboardProps> = ({
  currentLang,
  currentUser,
  transactions,
  ratings
}) => {
  const t = TRANSLATIONS[currentLang];
  const [activeSection, setActiveSection] = useState<'overview' | 'carbon-estimator' | 'transactions' | 'ratings'>('overview');

  // Interactive Carbon Credit Estimator state
  const [calcWasteType, setCalcWasteType] = useState<WasteType>('Field Residue (Trash / Tops / Leaves)');
  const [calcProcessing, setCalcProcessing] = useState<FieldResidueProcessing>('Baled-Shredded');
  const [calcIndustryType, setCalcIndustryType] = useState<IndustryType>('Briquette-Pellet Manufacturer');
  const [calcQuantityTons, setCalcQuantityTons] = useState<number>(30);

  // Compute live interactive carbon credit
  const interactiveResult: CarbonCreditInfo | null = calculateCarbonCredit(
    calcWasteType,
    calcIndustryType,
    calcQuantityTons,
    calcWasteType === 'Field Residue (Trash / Tops / Leaves)' ? calcProcessing : undefined
  );

  // Calculate cumulative stats from transactions
  const totalBiomassTons = transactions.reduce((acc, curr) => acc + curr.quantityTons, 0);
  const totalGrossPayout = transactions.reduce((acc, curr) => acc + curr.grossPayout, 0);
  const totalNetEarnings = transactions.reduce((acc, curr) => acc + curr.netRevenue, 0);
  const totalFreightPaid = transactions.reduce((acc, curr) => acc + curr.transportCost, 0);
  
  // Calculate total historical carbon credits accumulated
  const totalHistoricalCarbonTons = transactions.reduce(
    (acc, curr) => acc + (curr.carbonCreditsEarned?.totalTCO2e || 0),
    0
  );
  const totalHistoricalMinInr = Math.round(totalHistoricalCarbonTons * 800);
  const totalHistoricalMaxInr = Math.round(totalHistoricalCarbonTons * 1200);

  // Average Rating
  const averageRating = ratings.length > 0
    ? (ratings.reduce((acc, curr) => acc + curr.rating, 0) / ratings.length).toFixed(1)
    : '4.9';

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Farmer Profile Hero Card */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-900 rounded-2xl p-5 sm:p-7 text-white shadow-md border border-emerald-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center space-x-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-emerald-400 text-emerald-950 flex items-center justify-center font-black text-2xl sm:text-3xl shadow-inner shrink-0">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified Sugarcane Farmer</span>
                </span>
                <span className="text-xs text-emerald-300/80 font-mono">
                  ID: {currentUser.farmerCode || 'MH-FARM-8821'}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {currentUser.name}
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                {currentUser.taluka ? `${currentUser.taluka}, ` : ''}{currentUser.district} Sugar Belt • Tel: {currentUser.phone}
              </p>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 bg-emerald-950/60 p-3 sm:p-4 rounded-xl border border-emerald-800/80">
            <div className="text-center">
              <div className="text-[10px] uppercase font-bold text-emerald-300/80 tracking-wider">Total Supplied</div>
              <div className="text-base sm:text-lg font-black text-white mt-0.5">{totalBiomassTons} Tons</div>
              <div className="text-[10px] text-emerald-400">Diverted from burning</div>
            </div>

            <div className="text-center border-l border-emerald-800/80 pl-2">
              <div className="text-[10px] uppercase font-bold text-emerald-300/80 tracking-wider">Net Realized</div>
              <div className="text-base sm:text-lg font-black text-emerald-300 mt-0.5">₹{(totalNetEarnings / 1000).toFixed(1)}k</div>
              <div className="text-[10px] text-emerald-400">Directly settled</div>
            </div>

            <div className="text-center border-l border-emerald-800/80 pl-2">
              <div className="text-[10px] uppercase font-bold text-emerald-300/80 tracking-wider">Industry Rating</div>
              <div className="text-base sm:text-lg font-black text-amber-300 flex items-center justify-center space-x-1 mt-0.5">
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                <span>{averageRating}</span>
              </div>
              <div className="text-[10px] text-amber-200/80">{ratings.length} Reviews</div>
            </div>

            <div className="text-center border-l border-emerald-800/80 pl-2">
              <div className="text-[10px] uppercase font-bold text-emerald-300/80 tracking-wider">Carbon Avoided</div>
              <div className="text-base sm:text-lg font-black text-emerald-300 mt-0.5">{totalHistoricalCarbonTons.toFixed(1)} tCO2e</div>
              <div className="text-[10px] text-emerald-400">GHG mitigated</div>
            </div>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex space-x-2 mt-6 pt-4 border-t border-emerald-800/80 overflow-x-auto scrollbar-none text-xs font-bold">
          <button
            type="button"
            id="tab-btn-carbon"
            onClick={() => setActiveSection('carbon-estimator')}
            className={`px-3.5 py-2 rounded-lg transition-all flex items-center space-x-2 uppercase tracking-wider ${
              activeSection === 'carbon-estimator'
                ? 'bg-emerald-400 text-emerald-950 shadow-md font-black'
                : 'text-emerald-200 hover:bg-emerald-800/70 hover:text-white'
            }`}
          >
            <Leaf className="w-4 h-4" />
            <span>Carbon Credit Estimator</span>
          </button>

          <button
            type="button"
            id="tab-btn-tx"
            onClick={() => setActiveSection('transactions')}
            className={`px-3.5 py-2 rounded-lg transition-all flex items-center space-x-2 uppercase tracking-wider ${
              activeSection === 'transactions'
                ? 'bg-emerald-400 text-emerald-950 shadow-md font-black'
                : 'text-emerald-200 hover:bg-emerald-800/70 hover:text-white'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Transaction History ({transactions.length})</span>
          </button>

          <button
            type="button"
            id="tab-btn-ratings"
            onClick={() => setActiveSection('ratings')}
            className={`px-3.5 py-2 rounded-lg transition-all flex items-center space-x-2 uppercase tracking-wider ${
              activeSection === 'ratings'
                ? 'bg-emerald-400 text-emerald-950 shadow-md font-black'
                : 'text-emerald-200 hover:bg-emerald-800/70 hover:text-white'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>Industry Ratings ({ratings.length})</span>
          </button>

          <button
            type="button"
            id="tab-btn-overview"
            onClick={() => setActiveSection('overview')}
            className={`px-3.5 py-2 rounded-lg transition-all flex items-center space-x-2 uppercase tracking-wider ${
              activeSection === 'overview'
                ? 'bg-emerald-400 text-emerald-950 shadow-md font-black'
                : 'text-emerald-200 hover:bg-emerald-800/70 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Profile Overview</span>
          </button>
        </div>
      </div>

      {/* SECTION 1: CARBON CREDIT ESTIMATOR */}
      {activeSection === 'carbon-estimator' && (
        <div className="space-y-6">
          {/* Cumulative Carbon Summary Card */}
          <div className="bg-gradient-to-br from-emerald-900 to-teal-950 rounded-2xl p-5 sm:p-6 text-white shadow-sm border border-emerald-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-md bg-emerald-800 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-2 border border-emerald-700">
                  <Leaf className="w-3.5 h-3.5" />
                  <span>Maharashtra Biomass Carbon Offset Ledger</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {t.carbonEstimatorTitle}
                </h2>
                <p className="text-xs sm:text-sm text-emerald-200 mt-1 max-w-2xl">
                  {t.carbonEstimatorSubtitle}
                </p>
              </div>

              <div className="bg-emerald-950/80 p-4 rounded-xl border border-emerald-700 text-right shrink-0">
                <div className="text-[10px] uppercase font-bold text-emerald-300 tracking-wider">
                  Lifetime Carbon Mitigated
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-300 mt-0.5">
                  {totalHistoricalCarbonTons.toFixed(2)} <span className="text-sm font-semibold text-emerald-400">tCO2e</span>
                </div>
                <div className="text-xs font-semibold text-emerald-200 mt-1">
                  Est. Value: ~₹{totalHistoricalMinInr.toLocaleString('en-IN')} - ₹{totalHistoricalMaxInr.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-emerald-400/90 mt-0.5">
                  (@ ₹800 - ₹1200 / tonne market rate)
                </div>
              </div>
            </div>

            {/* Approved Offset Categories Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-5 pt-4 border-t border-emerald-800/80 text-xs">
              <div className="bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/60 flex items-start space-x-2">
                <Flame className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">Avoided Open-Field Burning</div>
                  <div className="text-[10px] text-emerald-300">Field Residue baled & used in pellets/CBG (0.77 tCO2e/ton)</div>
                </div>
              </div>

              <div className="bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/60 flex items-start space-x-2">
                <Zap className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">Grid Fossil Fuel Displacement</div>
                  <div className="text-[10px] text-emerald-300">Bagasse to High-Efficiency Cogen Boilers (0.90 tCO2e/ton)</div>
                </div>
              </div>

              <div className="bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-800/60 flex items-start space-x-2">
                <Leaf className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white text-[11px]">Avoided Methane & CBG Gas</div>
                  <div className="text-[10px] text-emerald-300">Press Mud & Molasses into Bio-CNG plants (0.50 tCO2e/ton)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Calculator Box */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
            <div className="flex items-center space-x-2.5 mb-5 pb-3 border-b border-slate-100">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight">
                  Interactive Carbon Credit Potential Calculator
                </h3>
                <p className="text-xs text-slate-500">
                  Select your biomass supply, destination industry, and quantity to see exact tCO2e avoided.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Form Inputs (7 cols) */}
              <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.selectWasteForCalc}
                  </label>
                  <select
                    id="calc-waste-select"
                    value={calcWasteType}
                    onChange={(e) => {
                      const wt = e.target.value as WasteType;
                      setCalcWasteType(wt);
                      // Auto-adjust default compatible industry for good UX
                      if (wt === 'Bagasse') setCalcIndustryType('Cogeneration Plant');
                      else if (wt === 'Press Mud') setCalcIndustryType('Biogas-BioCNG Plant');
                      else if (wt === 'Molasses / Spent Wash') setCalcIndustryType('Biogas-BioCNG Plant');
                      else if (wt === 'Field Residue (Trash / Tops / Leaves)') setCalcIndustryType('Briquette-Pellet Manufacturer');
                    }}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Field Residue (Trash / Tops / Leaves)">Field Residue (Trash / Tops / Leaves)</option>
                    <option value="Bagasse">Bagasse (Sugarcane Fiber)</option>
                    <option value="Press Mud">Press Mud (Sugar Mill Filter Cake)</option>
                    <option value="Molasses / Spent Wash">Molasses / Spent Wash</option>
                  </select>
                </div>

                {/* If Field Residue, show processing radio */}
                {calcWasteType === 'Field Residue (Trash / Tops / Leaves)' && (
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                    <label className="block text-xs font-bold text-amber-950 uppercase tracking-wider mb-1.5">
                      Residue Processing Condition
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        id="calc-proc-baled"
                        onClick={() => setCalcProcessing('Baled-Shredded')}
                        className={`p-2 rounded-lg border text-xs font-bold transition-all text-center ${
                          calcProcessing === 'Baled-Shredded'
                            ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        Baled / Shredded (Eligible)
                      </button>
                      <button
                        type="button"
                        id="calc-proc-loose"
                        onClick={() => setCalcProcessing('Loose')}
                        className={`p-2 rounded-lg border text-xs font-bold transition-all text-center ${
                          calcProcessing === 'Loose'
                            ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        Loose / Unprocessed (In-situ only)
                      </button>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.selectIndustryForCalc}
                  </label>
                  <select
                    id="calc-industry-select"
                    value={calcIndustryType}
                    onChange={(e) => setCalcIndustryType(e.target.value as IndustryType)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="Cogeneration Plant">Cogeneration Plant (Steam & Grid Power)</option>
                    <option value="Biogas-BioCNG Plant">Biogas-BioCNG Plant (CBG Production)</option>
                    <option value="Briquette-Pellet Manufacturer">Briquette-Pellet Manufacturer</option>
                    <option value="Ethanol Distillery">Ethanol Distillery</option>
                    <option value="Composting-Bio-fertilizer Unit">Composting-Bio-fertilizer Unit</option>
                    <option value="Paper-Pulp Mill">Paper-Pulp Mill</option>
                    <option value="Particleboard Manufacturer">Particleboard Manufacturer</option>
                    <option value="Packaging-Tableware Manufacturer">Packaging-Tableware Manufacturer</option>
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      {t.quantityForCalc}
                    </label>
                    <span className="text-xs font-black text-emerald-800">{calcQuantityTons} Tons</span>
                  </div>
                  <input
                    id="calc-quantity-slider"
                    type="range"
                    min="5"
                    max="300"
                    step="5"
                    value={calcQuantityTons}
                    onChange={(e) => setCalcQuantityTons(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-700"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>5 Tons</span>
                    <span>150 Tons</span>
                    <span>300 Tons</span>
                  </div>
                </div>
              </div>

              {/* Calculation Output Card (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2">
                    Estimated Carbon Potential Output
                  </div>

                  {interactiveResult ? (
                    <div className="space-y-3">
                      <div className="bg-emerald-900 text-white p-4 rounded-xl shadow-sm">
                        <div className="text-[10px] uppercase font-semibold text-emerald-300">
                          {t.totalAvoidedCo2}
                        </div>
                        <div className="text-3xl font-black text-emerald-200 mt-0.5">
                          {interactiveResult.totalTCO2e} <span className="text-sm font-bold text-white">tCO2e</span>
                        </div>
                        <div className="text-xs font-medium text-emerald-100 mt-1">
                          Valuation: <span className="font-bold text-emerald-300">₹{interactiveResult.estimatedMinInr.toLocaleString('en-IN')} - ₹{interactiveResult.estimatedMaxInr.toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950">
                        <span className="font-bold block text-[11px] text-emerald-900 mb-0.5">Calculation Rule Applied:</span>
                        <p className="text-slate-700 leading-relaxed font-medium">
                          {interactiveResult.reason}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 space-y-2">
                      <div className="flex items-center space-x-1.5 text-amber-800 font-bold">
                        <AlertCircle className="w-4 h-4" />
                        <span>No Direct Carbon Offsets for this Pathway</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        Under carbon offset protocols:
                        {calcWasteType === 'Bagasse' && ' Bagasse only earns offsets when supplied to Cogeneration Plants (grid fossil fuel displacement).'}
                        {calcWasteType === 'Press Mud' && ' Press Mud only earns carbon offsets when converted to BioCNG (avoided methane).'}
                        {calcWasteType === 'Molasses / Spent Wash' && ' Molasses only earns offsets when used in BioCNG units.'}
                        {calcWasteType === 'Field Residue (Trash / Tops / Leaves)' && calcProcessing === 'Loose' && ' Loose residue must be shredded and baled before industrial transport to avoid excessive hauling emissions.'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Mandatory Disclaimer Display */}
                <div className="mt-4 pt-3 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed bg-white p-2.5 rounded-lg border">
                  <div className="font-bold text-slate-700 mb-0.5 flex items-center space-x-1">
                    <Info className="w-3 h-3 text-slate-400" />
                    <span>Mandatory Regulatory Disclaimer</span>
                  </div>
                  {interactiveResult ? interactiveResult.disclaimer : (
                    <span>
                      This is an ESTIMATE ONLY — actual carbon credit issuance requires enrollment through a certified FPO/aggregator and third-party verification. Not paid directly through this platform.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Scientific Carbon Formulas Reference Grid */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
              Approved Maharashtra Sugarcane Carbon Credit Methodologies (IPCC Tier-1)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <div className="flex items-center space-x-2 font-bold text-emerald-900 mb-1">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span>1. Cane Field Residue (Baled-Shredded) Avoided Burning</span>
                </div>
                <p className="font-mono text-[11px] bg-slate-100 p-1.5 rounded text-slate-800 mb-1">
                  tCO2e = Quantity × (0.88 dry matter × 1.30 EF × 0.90 oxidation × 0.75 discount) ≈ 0.772 tCO2e/ton
                </p>
                <p className="text-[11px] text-slate-600">
                  Prevents open agricultural burning smoke, particulate matter (PM2.5), and nitrous oxide emissions.
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <div className="flex items-center space-x-2 font-bold text-emerald-900 mb-1">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>2. Bagasse Cogeneration (Grid Electricity Displacement)</span>
                </div>
                <p className="font-mono text-[11px] bg-slate-100 p-1.5 rounded text-slate-800 mb-1">
                  tCO2e = Quantity (tons) × 0.90 tCO2e/ton
                </p>
                <p className="text-[11px] text-slate-600">
                  Replaces thermal coal-fired power on the Western Regional Grid with zero-fossil biomass power.
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <div className="flex items-center space-x-2 font-bold text-emerald-900 mb-1">
                  <Leaf className="w-4 h-4 text-emerald-600" />
                  <span>3. Press Mud to Biogas-BioCNG (Methane Abatement)</span>
                </div>
                <p className="font-mono text-[11px] bg-slate-100 p-1.5 rounded text-slate-800 mb-1">
                  tCO2e = Quantity (tons) × 0.50 tCO2e/ton
                </p>
                <p className="text-[11px] text-slate-600">
                  Captures anaerobic decomposition gases to produce vehicular green CBG under the SATAT scheme.
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-xl border border-slate-200">
                <div className="flex items-center space-x-2 font-bold text-emerald-900 mb-1">
                  <Leaf className="w-4 h-4 text-emerald-600" />
                  <span>4. Spent Wash / Molasses to Biogas-BioCNG</span>
                </div>
                <p className="font-mono text-[11px] bg-slate-100 p-1.5 rounded text-slate-800 mb-1">
                  tCO2e = Quantity (tons) × 0.50 tCO2e/ton
                </p>
                <p className="text-[11px] text-slate-600">
                  Continuous biomethanation of high-COD liquid effluents displacing fossil diesel and LPG.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: TRANSACTION HISTORY */}
      {activeSection === 'transactions' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-tight">
                {t.transactionsHistoryTitle}
              </h2>
              <p className="text-xs text-slate-500">
                Audited ledger of completed biomass deliveries, transport charges, net payouts, and carbon credits.
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-900 font-bold rounded-lg">
                {transactions.length} Verified Transactions
              </span>
            </div>
          </div>

          {/* Transactions List */}
          <div className="space-y-3">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-slate-200 hover:border-emerald-300 transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold text-xs">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 text-sm">{tx.industryName}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700 border border-slate-200">
                          {tx.industryType}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 flex items-center space-x-2 mt-0.5">
                        <span>Invoice: <strong className="font-mono text-slate-700">{tx.id}</strong></span>
                        <span>•</span>
                        <span>Date: {tx.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 self-start sm:self-auto">
                    <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{tx.status}</span>
                    </span>
                  </div>
                </div>

                {/* Financial & Biomass Breakdown */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <div className="text-[9px] uppercase font-semibold text-slate-400">Biomass Lot</div>
                    <div className="font-bold text-slate-900 text-xs mt-0.5">{tx.quantityTons}t {tx.wasteType.split(' ')[0]}</div>
                  </div>

                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <div className="text-[9px] uppercase font-semibold text-slate-400">Offered Rate</div>
                    <div className="font-bold text-slate-900 text-xs mt-0.5">₹{tx.pricePerTon}/t</div>
                  </div>

                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <div className="text-[9px] uppercase font-semibold text-slate-400">Gross Payout</div>
                    <div className="font-bold text-slate-900 text-xs mt-0.5">₹{tx.grossPayout.toLocaleString('en-IN')}</div>
                  </div>

                  <div className="bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <div className="text-[9px] uppercase font-semibold text-slate-400">Freight Cost</div>
                    <div className="font-bold text-rose-700 text-xs mt-0.5">-₹{tx.transportCost.toLocaleString('en-IN')}</div>
                  </div>

                  <div className="bg-emerald-50 p-2 rounded-lg border border-emerald-200 col-span-2 sm:col-span-1">
                    <div className="text-[9px] uppercase font-bold text-emerald-800">Net Settled</div>
                    <div className="font-black text-emerald-950 text-sm mt-0.5">₹{tx.netRevenue.toLocaleString('en-IN')}</div>
                  </div>
                </div>

                {/* Carbon Credits & Rating from Industry */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-xs border-t border-slate-100">
                  <div className="flex items-center space-x-2 text-[11px] text-slate-600">
                    <span className="text-slate-400 font-semibold">Settlement Mode:</span>
                    <span className="font-bold text-slate-800">{tx.paymentMethod}</span>
                  </div>

                  {tx.carbonCreditsEarned && (
                    <div className="flex items-center space-x-1.5 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 text-[11px]">
                      <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="font-bold text-emerald-900">
                        {tx.carbonCreditsEarned.totalTCO2e} tCO2e Avoided
                      </span>
                      <span className="text-emerald-700">(~₹{tx.carbonCreditsEarned.estimatedMinInr}-{tx.carbonCreditsEarned.estimatedMaxInr})</span>
                    </div>
                  )}

                  {tx.industryRatingGiven && (
                    <div className="flex items-center space-x-1 text-amber-500 font-bold text-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{tx.industryRatingGiven.rating} ★ Buyer Review</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: RATINGS & REVIEWS FROM INDUSTRIES */}
      {activeSection === 'ratings' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-tight">
                {t.ratingsReceivedTitle}
              </h2>
              <p className="text-xs text-slate-500">
                Verified feedback from industrial plants regarding weighing accuracy, moisture compliance, and punctuality.
              </p>
            </div>
            <div className="flex items-center space-x-2 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200 text-xs font-bold text-amber-900">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
              <span>Overall Score: {averageRating} / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {ratings.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:border-emerald-300 transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{rev.industryName}</h4>
                      <div className="text-[11px] font-semibold text-emerald-800">{rev.industryType}</div>
                    </div>

                    <div className="flex items-center space-x-1 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 text-amber-600 font-bold text-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{rev.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 italic mt-2.5 bg-slate-50 p-2.5 rounded-lg border border-slate-100 leading-relaxed">
                    "{rev.feedback}"
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex items-center space-x-2 text-slate-500">
                    <span>Timeliness: <strong className="text-slate-800">{rev.timelinessScore}★</strong></span>
                    <span>•</span>
                    <span>Moisture: <strong className="text-slate-800">{rev.moistureAccuracyScore}★</strong></span>
                  </div>

                  <span className="text-[10px] text-slate-400 font-medium">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: OVERVIEW & BADGES */}
      {activeSection === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">FPO & Sugar Mill Affiliation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Enrolled with the Shirol Cane Farmers Producer Co. Ltd. (FPO) for consolidated carbon registry aggregation and SATAT biofuel supply quotas.
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-800">
              <span>FPO Reg: MH-FPO-2024-81</span>
              <span>Verified ✓</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
              <Scale className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Quality Moisture Compliance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              100% of dispatched Bagasse & Field Residue lots tested compliant with &lt;20% moisture standard, ensuring zero deduction at factory weighbridges.
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-amber-900">
              <span>Compliance Rate</span>
              <span>100% Grade-A</span>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-900 flex items-center justify-center font-bold">
              <Leaf className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">Circular Bioeconomy Impact</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Diverted {totalBiomassTons} tons of cane biomass from burning, generating {totalHistoricalCarbonTons.toFixed(1)} tCO2e carbon mitigation for Maharashtra.
            </p>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-900">
              <span>Net Carbon Offsets</span>
              <span>{totalHistoricalCarbonTons.toFixed(1)} tCO2e</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
