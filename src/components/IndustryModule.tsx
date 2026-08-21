import React, { useState } from 'react';
import {
  IndustryFacility,
  IndustryType,
  IndustrySubType,
  WasteType,
  LocationPoint,
  FarmerEntry,
  IndustryRequirement,
  TransactionRecord,
  FarmerRatingReview,
  UserProfile
} from '../types';
import { MAHARASHTRA_LOCATIONS } from '../data/initialData';
import { Language, TRANSLATIONS } from '../utils/translations';
import {
  Factory,
  PlusCircle,
  Check,
  Building,
  MapPin,
  TrendingUp,
  Scale,
  DollarSign,
  Users,
  ShieldCheck,
  Star,
  Sparkles,
  PhoneCall,
  Search,
  Filter,
  CreditCard,
  CheckCircle2,
  FileCheck,
  Send,
  MessageSquare,
  AlertCircle,
  Truck,
  Leaf
} from 'lucide-react';

interface IndustryModuleProps {
  currentLang: Language;
  currentUser?: UserProfile | null;
  allIndustries: IndustryFacility[];
  allFarmers: FarmerEntry[];
  allRequirements: IndustryRequirement[];
  allTransactions: TransactionRecord[];
  allFarmerRatings: FarmerRatingReview[];
  onAddIndustry: (industry: IndustryFacility) => void;
  onAddRequirement: (req: IndustryRequirement) => void;
  onProcessPayment: (tx: TransactionRecord) => void;
  onSubmitFarmerRating: (rating: FarmerRatingReview) => void;
}

const ALL_INDUSTRY_TYPES: IndustryType[] = [
  'Cogeneration Plant',
  'Paper-Pulp Mill',
  'Particleboard Manufacturer',
  'Packaging-Tableware Manufacturer',
  'Ethanol Distillery',
  'Biogas-BioCNG Plant',
  'Composting-Bio-fertilizer Unit',
  'Briquette-Pellet Manufacturer'
];

const ALL_SUB_TYPES: IndustrySubType[] = [
  'Startup',
  'Small-Medium Scale',
  'Micro Processor'
];

const ALL_WASTE_TYPES: WasteType[] = [
  'Bagasse',
  'Press Mud',
  'Molasses / Spent Wash',
  'Field Residue (Trash / Tops / Leaves)'
];

export const IndustryModule: React.FC<IndustryModuleProps> = ({
  currentLang,
  currentUser,
  allIndustries,
  allFarmers,
  allRequirements,
  allTransactions,
  allFarmerRatings,
  onAddIndustry,
  onAddRequirement,
  onProcessPayment,
  onSubmitFarmerRating
}) => {
  const t = TRANSLATIONS[currentLang];
  const [activeTab, setActiveTab] = useState<'requirements' | 'farmer-supply' | 'payments' | 'rate-farmers' | 'directory' | 'register'>('requirements');

  // New Requirement Form State
  const [reqWasteTypes, setReqWasteTypes] = useState<WasteType[]>(['Bagasse']);
  const [reqDailyTons, setReqDailyTons] = useState<number>(100);
  const [reqOfferedPrice, setReqOfferedPrice] = useState<number>(2400);
  const [reqMinBatch, setReqMinBatch] = useState<number>(15);
  const [reqPreferredTaluka, setReqPreferredTaluka] = useState<string>('Kolhapur & Shirol');
  const [reqPostedSuccess, setReqPostedSuccess] = useState<boolean>(false);

  // New Facility Form State
  const [facilityName, setFacilityName] = useState<string>('');
  const [industryType, setIndustryType] = useState<IndustryType>('Biogas-BioCNG Plant');
  const [subTypeLabel, setSubTypeLabel] = useState<IndustrySubType>('Small-Medium Scale');
  const [selectedLocation, setSelectedLocation] = useState<LocationPoint>(MAHARASHTRA_LOCATIONS[0]);
  const [wasteTypesAccepted, setWasteTypesAccepted] = useState<WasteType[]>(['Press Mud', 'Bagasse']);
  const [capacity, setCapacity] = useState<number>(100);
  const [capacityUnit, setCapacityUnit] = useState<'tons/day' | 'tons/month'>('tons/day');
  const [priceOfferedPerTon, setPriceOfferedPerTon] = useState<number>(2300);
  const [minimumQuantityAccepted, setMinimumQuantityAccepted] = useState<number>(15);
  const [contactPerson, setContactPerson] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [formSuccess, setFormSuccess] = useState<boolean>(false);

  // Filters for directory & farmer supply
  const [wasteFilter, setWasteFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Payment Modal / Interaction State
  const [selectedFarmerForPayment, setSelectedFarmerForPayment] = useState<FarmerEntry | null>(null);
  const [paymentAmountPerTon, setPaymentAmountPerTon] = useState<number>(2300);
  const [paymentMethod, setPaymentMethod] = useState<string>('Direct Bank Transfer (NEFT/RTGS)');
  const [paymentSuccessMsg, setPaymentSuccessMsg] = useState<string | null>(null);

  // Rating Modal / Interaction State
  const [selectedFarmerForRating, setSelectedFarmerForRating] = useState<FarmerEntry | null>(null);
  const [ratingStars, setRatingStars] = useState<number>(5);
  const [timelinessScore, setTimelinessScore] = useState<number>(5);
  const [moistureScore, setMoistureScore] = useState<number>(5);
  const [ratingFeedback, setRatingFeedback] = useState<string>('');
  const [ratingSuccessMsg, setRatingSuccessMsg] = useState<string | null>(null);

  const toggleWasteAccepted = (wt: WasteType) => {
    if (wasteTypesAccepted.includes(wt)) {
      if (wasteTypesAccepted.length > 1) {
        setWasteTypesAccepted(wasteTypesAccepted.filter((w) => w !== wt));
      }
    } else {
      setWasteTypesAccepted([...wasteTypesAccepted, wt]);
    }
  };

  const toggleReqWaste = (wt: WasteType) => {
    if (reqWasteTypes.includes(wt)) {
      if (reqWasteTypes.length > 1) {
        setReqWasteTypes(reqWasteTypes.filter((w) => w !== wt));
      }
    } else {
      setReqWasteTypes([...reqWasteTypes, wt]);
    }
  };

  const handlePostRequirement = (e: React.FormEvent) => {
    e.preventDefault();
    const newReq: IndustryRequirement = {
      id: `req-${Date.now()}`,
      industryId: currentUser?.id || 'ind-user',
      industryName: currentUser?.name || 'KisanBio Green Fuels CBG',
      industryType: (currentUser?.wasteTypeOrIndustryType as IndustryType) || 'Biogas-BioCNG Plant',
      wasteTypesRequired: reqWasteTypes,
      dailyRequiredTons: reqDailyTons,
      offeredPricePerTon: reqOfferedPrice,
      minimumBatchTons: reqMinBatch,
      preferredTaluka: reqPreferredTaluka,
      status: 'Active',
      datePosted: new Date().toISOString().split('T')[0]
    };

    onAddRequirement(newReq);
    setReqPostedSuccess(true);
    setTimeout(() => {
      setReqPostedSuccess(false);
    }, 2500);
  };

  const handleRegisterFacility = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facilityName.trim()) return;

    const newFacility: IndustryFacility = {
      id: `ind-${Date.now()}`,
      facilityName: facilityName.trim(),
      industryType,
      subTypeLabel,
      location: selectedLocation,
      wasteTypesAccepted,
      capacity,
      capacityUnit,
      priceOfferedPerTon,
      minimumQuantityAccepted,
      contactPerson: contactPerson.trim() || 'Operations Desk',
      phone: phone.trim() || '+91 231 000 0000',
      ratingAverage: 5.0,
      ratingCount: 1
    };

    onAddIndustry(newFacility);
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setActiveTab('directory');
      setFacilityName('');
    }, 1500);
  };

  const handleConfirmPayment = (farmer: FarmerEntry) => {
    const grossPayout = farmer.quantityTons * paymentAmountPerTon;
    const transportCost = Math.round(farmer.quantityTons * 15 * 12); // ~12km default freight
    const netRevenue = grossPayout - transportCost;

    const newTx: TransactionRecord = {
      id: `tx-${Date.now().toString().slice(-4)}`,
      farmerId: farmer.id,
      farmerName: farmer.farmerName,
      industryId: currentUser?.id || 'ind-user',
      industryName: currentUser?.name || 'Sahyadri BioCNG Clean Energy Infra',
      industryType: (currentUser?.wasteTypeOrIndustryType as IndustryType) || 'Biogas-BioCNG Plant',
      wasteType: farmer.wasteType,
      quantityTons: farmer.quantityTons,
      pricePerTon: paymentAmountPerTon,
      grossPayout,
      transportCost,
      netRevenue,
      date: new Date().toISOString().split('T')[0],
      status: 'Completed',
      paymentMethod,
      carbonCreditsEarned: {
        eligible: true,
        totalTCO2e: Math.round(farmer.quantityTons * 0.77 * 10) / 10,
        estimatedMinInr: Math.round(farmer.quantityTons * 0.77 * 800),
        estimatedMaxInr: Math.round(farmer.quantityTons * 0.77 * 1200),
        reason: 'Avoided open burning / fossil fuel displacement',
        disclaimer: 'Display only estimate'
      }
    };

    onProcessPayment(newTx);
    setPaymentSuccessMsg(`Payment of ₹${netRevenue.toLocaleString('en-IN')} successfully settled with ${farmer.farmerName}!`);
    setTimeout(() => {
      setSelectedFarmerForPayment(null);
      setPaymentSuccessMsg(null);
    }, 2000);
  };

  const handleConfirmRating = (farmer: FarmerEntry) => {
    const newRating: FarmerRatingReview = {
      id: `fr-${Date.now().toString().slice(-4)}`,
      farmerId: farmer.id,
      farmerName: farmer.farmerName,
      industryId: currentUser?.id || 'ind-user',
      industryName: currentUser?.name || 'Sahyadri BioCNG Clean Energy Infra',
      industryType: (currentUser?.wasteTypeOrIndustryType as IndustryType) || 'Biogas-BioCNG Plant',
      rating: ratingStars,
      timelinessScore,
      moistureAccuracyScore: moistureScore,
      feedback: ratingFeedback || 'Excellent quality cane biomass delivered on schedule with proper moisture testing.',
      transactionTons: farmer.quantityTons,
      wasteType: farmer.wasteType,
      date: new Date().toISOString().split('T')[0],
      verifiedTransaction: true
    };

    onSubmitFarmerRating(newRating);
    setRatingSuccessMsg(`Rating and feedback successfully submitted to ${farmer.farmerName}'s profile!`);
    setTimeout(() => {
      setSelectedFarmerForRating(null);
      setRatingSuccessMsg(null);
      setRatingFeedback('');
    }, 2000);
  };

  const filteredIndustries = allIndustries.filter((ind) => {
    const matchesWaste =
      wasteFilter === 'all' || ind.wasteTypesAccepted.includes(wasteFilter as WasteType);
    const matchesSearch =
      ind.facilityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ind.location.taluka.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ind.industryType.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesWaste && matchesSearch;
  });

  const filteredFarmers = allFarmers.filter((f) => {
    const matchesWaste = wasteFilter === 'all' || f.wasteType === wasteFilter;
    const matchesSearch =
      f.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.location.taluka.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.wasteType.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesWaste && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-900 rounded-2xl p-5 sm:p-6 text-white shadow-md border border-emerald-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-md bg-emerald-800 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-1.5 border border-emerald-700">
            <Factory className="w-3.5 h-3.5" />
            <span>Industrial Biomass Sourcing & Procurement Hub</span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight uppercase">
            {t.industryRole}
          </h1>
          <p className="text-xs text-emerald-200 mt-0.5 max-w-xl">
            Post factory biomass requirements, discover local farmer supply lots, disburse payments, and rate deliveries.
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex flex-wrap bg-emerald-950/80 p-1 rounded-xl border border-emerald-700 text-xs shrink-0 gap-1">
          <button
            id="ind-tab-requirements"
            type="button"
            onClick={() => setActiveTab('requirements')}
            className={`px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider text-[11px] transition-colors ${
              activeTab === 'requirements'
                ? 'bg-emerald-400 text-emerald-950 shadow-sm font-black'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            Post Requirements ({allRequirements.length})
          </button>
          <button
            id="ind-tab-supply"
            type="button"
            onClick={() => setActiveTab('farmer-supply')}
            className={`px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider text-[11px] transition-colors ${
              activeTab === 'farmer-supply'
                ? 'bg-emerald-400 text-emerald-950 shadow-sm font-black'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            Farmer Lots ({allFarmers.length})
          </button>
          <button
            id="ind-tab-payments"
            type="button"
            onClick={() => setActiveTab('payments')}
            className={`px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider text-[11px] transition-colors ${
              activeTab === 'payments'
                ? 'bg-emerald-400 text-emerald-950 shadow-sm font-black'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            Disburse Payment
          </button>
          <button
            id="ind-tab-rate"
            type="button"
            onClick={() => setActiveTab('rate-farmers')}
            className={`px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider text-[11px] transition-colors ${
              activeTab === 'rate-farmers'
                ? 'bg-emerald-400 text-emerald-950 shadow-sm font-black'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            Rate Farmers
          </button>
          <button
            id="ind-tab-directory"
            type="button"
            onClick={() => setActiveTab('directory')}
            className={`px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider text-[11px] transition-colors ${
              activeTab === 'directory'
                ? 'bg-emerald-400 text-emerald-950 shadow-sm font-black'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            Directory ({allIndustries.length})
          </button>
          <button
            id="ind-tab-register"
            type="button"
            onClick={() => setActiveTab('register')}
            className={`px-3 py-1.5 rounded-lg font-bold uppercase tracking-wider text-[11px] transition-colors ${
              activeTab === 'register'
                ? 'bg-emerald-400 text-emerald-950 shadow-sm font-black'
                : 'text-emerald-200 hover:text-white'
            }`}
          >
            + Register Plant
          </button>
        </div>
      </div>

      {/* TAB 1: REQUIREMENTS (UPLOAD & MANAGE) */}
      {activeTab === 'requirements' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Post Requirement Form (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
            <div className="flex items-center space-x-2.5 mb-4 pb-3 border-b border-slate-100">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  {t.postRequirementBtn}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Publish daily biomass procurement demand to local farmers
                </p>
              </div>
            </div>

            {reqPostedSuccess && (
              <div className="mb-4 p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-950 font-bold flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Demand posted live! Local farmers in Maharashtra can now view and match with your facility.</span>
              </div>
            )}

            <form onSubmit={handlePostRequirement} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Required Waste Stream(s) <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {ALL_WASTE_TYPES.map((wt) => {
                    const isSelected = reqWasteTypes.includes(wt);
                    return (
                      <button
                        key={wt}
                        type="button"
                        onClick={() => toggleReqWaste(wt)}
                        className={`p-2 rounded-lg border text-left text-[11px] font-semibold transition-all ${
                          isSelected
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {wt.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Daily Demand (Tons/Day) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="req-daily-tons"
                    type="number"
                    required
                    min="5"
                    value={reqDailyTons}
                    onChange={(e) => setReqDailyTons(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Offered Price (₹/Ton) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="req-offered-price"
                    type="number"
                    required
                    min="500"
                    step="50"
                    value={reqOfferedPrice}
                    onChange={(e) => setReqOfferedPrice(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-bold text-emerald-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Min Batch Size (Tons)
                  </label>
                  <input
                    id="req-min-batch"
                    type="number"
                    required
                    min="1"
                    value={reqMinBatch}
                    onChange={(e) => setReqMinBatch(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Target Talukas
                  </label>
                  <input
                    id="req-taluka"
                    type="text"
                    value={reqPreferredTaluka}
                    onChange={(e) => setReqPreferredTaluka(e.target.value)}
                    placeholder="e.g. Shirol, Kagal, Karad"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                id="submit-requirement-btn"
                type="submit"
                className="w-full py-2.5 bg-emerald-900 hover:bg-emerald-800 text-white font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2 mt-2"
              >
                <Send className="w-4 h-4" />
                <span>Publish Requirement</span>
              </button>
            </form>
          </div>

          {/* Active Requirements List (7 cols) */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200 flex items-center justify-between text-xs text-emerald-950">
              <span className="font-bold uppercase tracking-wider">Live Factory Procurement Orders</span>
              <span className="px-2 py-0.5 bg-emerald-200 rounded font-bold">{allRequirements.length} Active</span>
            </div>

            <div className="space-y-3">
              {allRequirements.map((req) => (
                <div
                  key={req.id}
                  className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:border-emerald-300 transition-all flex flex-col justify-between space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-bold text-slate-900 text-sm">{req.industryName}</h4>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-100 text-slate-700">
                          {req.industryType}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        Target Talukas: <strong className="text-slate-700">{req.preferredTaluka || 'All Maharashtra'}</strong> • Posted: {req.datePosted}
                      </div>
                    </div>

                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800">
                      {req.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {req.wasteTypesRequired.map((wt) => (
                      <span
                        key={wt}
                        className="px-2 py-0.5 bg-emerald-50 text-emerald-900 border border-emerald-200 rounded text-[10px] font-bold"
                      >
                        {wt}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-100 grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-slate-50 p-1.5 rounded border border-slate-100">
                      <div className="text-[9px] uppercase font-semibold text-slate-400">Buying Rate</div>
                      <div className="font-black text-emerald-800 text-xs">₹{req.offeredPricePerTon}/t</div>
                    </div>
                    <div className="bg-slate-50 p-1.5 rounded border border-slate-100">
                      <div className="text-[9px] uppercase font-semibold text-slate-400">Daily Demand</div>
                      <div className="font-bold text-slate-900 text-xs">{req.dailyRequiredTons} Tons</div>
                    </div>
                    <div className="bg-slate-50 p-1.5 rounded border border-slate-100">
                      <div className="text-[9px] uppercase font-semibold text-slate-400">Min Batch</div>
                      <div className="font-bold text-slate-900 text-xs">{req.minimumBatchTons} Tons</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FARMER SUPPLY PIPELINE & CONNECT */}
      {activeTab === 'farmer-supply' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                id="search-farmer-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search farmers by name, taluka, crop..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 text-xs font-medium"
              />
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="text-slate-600 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Filter:</span>
              <select
                id="filter-farmer-waste-select"
                value={wasteFilter}
                onChange={(e) => setWasteFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Waste Types</option>
                {ALL_WASTE_TYPES.map((wt) => (
                  <option key={wt} value={wt}>
                    {wt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredFarmers.map((f) => (
              <div
                key={f.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:border-emerald-300 transition-all flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{f.farmerName}</h4>
                      <div className="flex items-center text-xs text-slate-500 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1" />
                        <span>
                          {f.location.name}, {f.location.taluka} ({f.location.district})
                        </span>
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        f.availability === 'Ready now'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {f.availability}
                    </span>
                  </div>

                  <div className="mt-2 p-2.5 bg-slate-50 rounded-lg border border-slate-100 text-xs">
                    <div className="text-slate-400 uppercase font-semibold text-[9px]">Available Lot</div>
                    <div className="font-extrabold text-emerald-900 text-sm mt-0.5">
                      {f.quantityTons} Tons • {f.wasteType}
                    </div>
                    {(f.bagasseMoisture || f.fieldResidueProcessing) && (
                      <div className="text-[11px] text-slate-600 font-medium mt-0.5">
                        Quality: <span className="font-bold text-slate-800">{f.bagasseMoisture || f.fieldResidueProcessing}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-xs">
                  <div className="text-slate-500 text-[11px] font-mono">{f.contactNumber}</div>
                  <div className="flex space-x-1.5">
                    <button
                      type="button"
                      id={`pay-farmer-${f.id}`}
                      onClick={() => {
                        setSelectedFarmerForPayment(f);
                        setActiveTab('payments');
                      }}
                      className="px-2.5 py-1 bg-emerald-800 hover:bg-emerald-900 text-white rounded font-bold text-[10px] uppercase tracking-wider transition-colors flex items-center space-x-1"
                    >
                      <CreditCard className="w-3 h-3" />
                      <span>Settle & Pay</span>
                    </button>
                    <button
                      type="button"
                      id={`rate-farmer-btn-${f.id}`}
                      onClick={() => {
                        setSelectedFarmerForRating(f);
                        setActiveTab('rate-farmers');
                      }}
                      className="px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 rounded font-bold text-[10px] uppercase tracking-wider transition-colors flex items-center space-x-1"
                    >
                      <Star className="w-3 h-3 text-amber-500" />
                      <span>Rate</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MAKE PAYMENTS TO FARMERS */}
      {activeTab === 'payments' && (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Biomass Delivery Payment & Settlement
              </h2>
              <p className="text-[11px] text-slate-500">
                Direct bank transfer or Sugar Mill cane slip credit for sugarcane biomass deliveries
              </p>
            </div>
          </div>

          {paymentSuccessMsg && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-950 font-bold flex items-center space-x-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{paymentSuccessMsg}</span>
            </div>
          )}

          <div className="space-y-4 text-xs sm:text-sm">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Select Farmer & Supply Batch <span className="text-rose-500">*</span>
              </label>
              <select
                id="select-payment-farmer"
                value={selectedFarmerForPayment?.id || ''}
                onChange={(e) => {
                  const found = allFarmers.find((f) => f.id === e.target.value);
                  setSelectedFarmerForPayment(found || null);
                }}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="">-- Choose Farmer Delivery Lot --</option>
                {allFarmers.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.farmerName} • {f.quantityTons}t {f.wasteType} ({f.location.taluka})
                  </option>
                ))}
              </select>
            </div>

            {selectedFarmerForPayment && (
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Farmer Contact:</span>
                  <span className="font-mono font-bold text-slate-800">{selectedFarmerForPayment.contactNumber}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Delivered Weight:</span>
                  <span className="font-bold text-slate-900">{selectedFarmerForPayment.quantityTons} Tons</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[11px]">
                      Agreed Rate (₹/Ton)
                    </label>
                    <input
                      id="payment-rate-input"
                      type="number"
                      value={paymentAmountPerTon}
                      onChange={(e) => setPaymentAmountPerTon(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2 font-bold text-emerald-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[11px]">
                      Payment Settlement Mode
                    </label>
                    <select
                      id="payment-method-select"
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2 font-semibold text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-xs"
                    >
                      <option value="Direct Bank Transfer (NEFT/RTGS)">Direct Bank Transfer (NEFT/RTGS)</option>
                      <option value="Sugar Mill Cane Slip Settlement">Sugar Mill Cane Slip Settlement</option>
                      <option value="Escrow Bio-Deposit">Escrow Bio-Deposit</option>
                    </select>
                  </div>
                </div>

                {/* Calculation Summary */}
                <div className="bg-emerald-900 text-white p-3 rounded-lg flex justify-between items-center">
                  <div>
                    <div className="text-[10px] text-emerald-300 uppercase font-semibold">Net Payable Payout</div>
                    <div className="text-lg font-black text-white">
                      ₹{(selectedFarmerForPayment.quantityTons * paymentAmountPerTon - Math.round(selectedFarmerForPayment.quantityTons * 15 * 12)).toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div className="text-right text-[10px] text-emerald-200">
                    Gross: ₹{(selectedFarmerForPayment.quantityTons * paymentAmountPerTon).toLocaleString('en-IN')}<br />
                    Freight: -₹{(Math.round(selectedFarmerForPayment.quantityTons * 15 * 12)).toLocaleString('en-IN')}
                  </div>
                </div>

                <button
                  type="button"
                  id="confirm-disburse-payment-btn"
                  onClick={() => handleConfirmPayment(selectedFarmerForPayment)}
                  className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2"
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Confirm & Disburse Payment</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: RATE FARMERS ON COMPLETED DELIVERIES */}
      {activeTab === 'rate-farmers' && (
        <div className="max-w-2xl mx-auto bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200">
          <div className="flex items-center space-x-3 mb-4 pb-3 border-b border-slate-100">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold">
              <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Rate Farmer Delivery & Biomass Quality
              </h2>
              <p className="text-[11px] text-slate-500">
                Rate supplier timeliness, moisture accuracy, and provide verified review
              </p>
            </div>
          </div>

          {ratingSuccessMsg && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-xl text-xs text-emerald-950 font-bold flex items-center space-x-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{ratingSuccessMsg}</span>
            </div>
          )}

          <div className="space-y-4 text-xs sm:text-sm">
            <div>
              <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1">
                Select Farmer to Rate <span className="text-rose-500">*</span>
              </label>
              <select
                id="select-rate-farmer"
                value={selectedFarmerForRating?.id || ''}
                onChange={(e) => {
                  const found = allFarmers.find((f) => f.id === e.target.value);
                  setSelectedFarmerForRating(found || null);
                }}
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 font-bold text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="">-- Select Farmer to Rate --</option>
                {allFarmers.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.farmerName} ({f.location.taluka}) • {f.quantityTons}t {f.wasteType}
                  </option>
                ))}
              </select>
            </div>

            {selectedFarmerForRating && (
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3.5">
                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5 text-xs">
                    Overall Experience Rating: <span className="text-amber-600">{ratingStars} / 5 Stars</span>
                  </label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRatingStars(star)}
                        className={`p-2 rounded-lg border flex items-center justify-center transition-all ${
                          star <= ratingStars
                            ? 'bg-amber-100 border-amber-300 text-amber-600'
                            : 'bg-white border-slate-200 text-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[11px]">
                      Timeliness / Punctuality
                    </label>
                    <select
                      value={timelinessScore}
                      onChange={(e) => setTimelinessScore(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-bold"
                    >
                      <option value="5">5 ★ Prompt on Schedule</option>
                      <option value="4">4 ★ Minor Delay (&lt;1 hr)</option>
                      <option value="3">3 ★ Moderate Delay</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[11px]">
                      Moisture / Quality Grade
                    </label>
                    <select
                      value={moistureScore}
                      onChange={(e) => setMoistureScore(Number(e.target.value))}
                      className="w-full bg-white border border-slate-300 rounded-lg p-2 text-xs font-bold"
                    >
                      <option value="5">5 ★ Grade A (&lt;20% Moisture)</option>
                      <option value="4">4 ★ Grade B (Compliant)</option>
                      <option value="3">3 ★ Marginal Moisture</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1 text-[11px]">
                    Feedback / Review Comments
                  </label>
                  <textarea
                    id="rating-feedback-text"
                    rows={3}
                    value={ratingFeedback}
                    onChange={(e) => setRatingFeedback(e.target.value)}
                    placeholder="e.g. Excellent cane trash bales with high density and zero contaminants..."
                    className="w-full bg-white border border-slate-300 rounded-lg p-2.5 text-xs text-slate-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  id="submit-farmer-rating-btn"
                  onClick={() => handleConfirmRating(selectedFarmerForRating)}
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 text-amber-950 font-black uppercase tracking-wider rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2"
                >
                  <Star className="w-4 h-4 fill-amber-950" />
                  <span>Submit Rating to Farmer Profile</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: DIRECTORY */}
      {activeTab === 'directory' && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="relative w-full sm:w-72">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                id="search-industry-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name, taluka, type..."
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 text-xs font-medium"
              />
            </div>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <Filter className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="text-slate-600 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">Filter:</span>
              <select
                id="filter-waste-select"
                value={wasteFilter}
                onChange={(e) => setWasteFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="all">All Waste Types</option>
                {ALL_WASTE_TYPES.map((wt) => (
                  <option key={wt} value={wt}>
                    {wt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredIndustries.map((ind) => (
              <div
                key={ind.id}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:border-emerald-400 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                      {ind.subTypeLabel}
                    </span>
                    <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{ind.ratingAverage || 4.8}</span>
                      <span className="text-slate-400 font-normal text-[10px]">
                        ({ind.ratingCount || 10})
                      </span>
                    </div>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm leading-snug">
                    {ind.facilityName}
                  </h3>
                  <div className="text-xs font-semibold text-emerald-700 mt-0.5">
                    {ind.industryType}
                  </div>

                  <div className="flex items-center text-xs text-slate-500 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mr-1 shrink-0" />
                    <span>
                      {ind.location.name}, {ind.location.taluka} ({ind.location.district})
                    </span>
                  </div>

                  <div className="mt-2.5">
                    <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">
                      Waste Types Accepted
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {ind.wasteTypesAccepted.map((wt) => (
                        <span
                          key={wt}
                          className="px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded text-[10px] font-semibold"
                        >
                          {wt}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-slate-100 grid grid-cols-3 gap-1.5 text-center text-xs">
                  <div className="bg-slate-50 p-1.5 rounded-md border border-slate-100">
                    <div className="text-[9px] uppercase font-semibold text-slate-400">Offered Price</div>
                    <div className="font-bold text-emerald-700 text-xs">₹{ind.priceOfferedPerTon}/t</div>
                  </div>
                  <div className="bg-slate-50 p-1.5 rounded-md border border-slate-100">
                    <div className="text-[9px] uppercase font-semibold text-slate-400">Min Accept</div>
                    <div className="font-bold text-slate-800 text-xs">{ind.minimumQuantityAccepted}t</div>
                  </div>
                  <div className="bg-slate-50 p-1.5 rounded-md border border-slate-100">
                    <div className="text-[9px] uppercase font-semibold text-slate-400">Capacity</div>
                    <div className="font-bold text-slate-800 text-xs">{ind.capacity} {ind.capacityUnit === 'tons/day' ? 't/d' : 't/m'}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: REGISTER FACILITY FORM */}
      {activeTab === 'register' && (
        <div className="max-w-2xl mx-auto bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center space-x-3 mb-4 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">{t.industryFormTitle}</h2>
              <p className="text-[11px] text-slate-500">Add an industrial plant, biomass aggregator, or bio-refinery</p>
            </div>
          </div>

          {formSuccess ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Facility Registered Successfully!</h3>
              <p className="text-xs text-slate-500 mt-1">Redirecting to facility directory...</p>
            </div>
          ) : (
            <form onSubmit={handleRegisterFacility} className="space-y-3.5 text-xs sm:text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                  {t.facilityNameLabel} <span className="text-rose-500">*</span>
                </label>
                <input
                  id="reg-facility-name"
                  type="text"
                  required
                  value={facilityName}
                  onChange={(e) => setFacilityName(e.target.value)}
                  placeholder="e.g. Kolhapur Bio-Energy Solutions"
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs sm:text-sm text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    {t.industryTypeLabel} <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="reg-industry-type"
                    value={industryType}
                    onChange={(e) => setIndustryType(e.target.value as IndustryType)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {ALL_INDUSTRY_TYPES.map((it) => (
                      <option key={it} value={it}>
                        {it}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    {t.subTypeLabel}
                  </label>
                  <select
                    id="reg-sub-type"
                    value={subTypeLabel}
                    onChange={(e) => setSubTypeLabel(e.target.value as IndustrySubType)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    {ALL_SUB_TYPES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                  Plant Location / Taluka <span className="text-rose-500">*</span>
                </label>
                <select
                  id="reg-location"
                  value={selectedLocation.taluka}
                  onChange={(e) => {
                    const found = MAHARASHTRA_LOCATIONS.find((l) => l.taluka === e.target.value);
                    if (found) setSelectedLocation(found);
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {MAHARASHTRA_LOCATIONS.map((loc) => (
                    <option key={loc.taluka + loc.name} value={loc.taluka}>
                      {loc.name} ({loc.taluka}, {loc.district})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                  {t.wasteAcceptedLabel} (Multi-select) <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ALL_WASTE_TYPES.map((wt) => {
                    const isChecked = wasteTypesAccepted.includes(wt);
                    return (
                      <button
                        key={wt}
                        type="button"
                        id={`toggle-waste-${wt.split(' ')[0]}`}
                        onClick={() => toggleWasteAccepted(wt)}
                        className={`p-2 rounded-md border text-xs font-semibold flex items-center justify-between transition-all ${
                          isChecked
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <span>{wt}</span>
                        <div
                          className={`w-3.5 h-3.5 rounded flex items-center justify-center ${
                            isChecked ? 'bg-emerald-700 text-white' : 'border border-slate-300'
                          }`}
                        >
                          {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    Price Offered (₹/Ton) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="reg-price"
                    type="number"
                    required
                    min="100"
                    step="50"
                    value={priceOfferedPerTon}
                    onChange={(e) => setPriceOfferedPerTon(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    Min Quantity (Tons) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="reg-min-qty"
                    type="number"
                    required
                    min="1"
                    value={minimumQuantityAccepted}
                    onChange={(e) => setMinimumQuantityAccepted(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    Daily Capacity (Tons)
                  </label>
                  <input
                    id="reg-capacity"
                    type="number"
                    required
                    min="5"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    Contact Person Name
                  </label>
                  <input
                    id="reg-contact-person"
                    type="text"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g. Vijay Patil"
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    Phone / Desk
                  </label>
                  <input
                    id="reg-phone"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98220 00000"
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <button
                id="submit-register-facility-btn"
                type="submit"
                className="w-full py-3 bg-emerald-900 hover:bg-emerald-800 text-white font-bold uppercase tracking-wider rounded-xl text-xs sm:text-sm shadow-sm transition-all flex items-center justify-center space-x-2"
              >
                <Building className="w-4 h-4" />
                <span>{t.addFacilityBtn}</span>
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};
