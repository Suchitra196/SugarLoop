import React, { useState, useEffect } from 'react';
import {
  FarmerEntry,
  IndustryFacility,
  WasteType,
  QuantityUnit,
  AvailabilityWindow,
  BagasseMoisture,
  FieldResidueProcessing,
  LocationPoint,
  MatchingOutput,
  MatchedIndustryResult
} from '../types';
import {
  MAHARASHTRA_LOCATIONS,
  INITIAL_FARMERS
} from '../data/initialData';
import {
  runMatchingEngine,
  convertAcresToTons
} from '../utils/matchingEngine';
import { Language, TRANSLATIONS } from '../utils/translations';
import {
  Sprout,
  Navigation,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Leaf,
  Truck,
  CheckCircle2,
  DollarSign,
  ShieldAlert,
  Layers,
  ArrowRight,
  RefreshCw,
  Star,
  Zap,
  Info,
  Calendar,
  MapPin,
  Mic,
  MessageSquare
} from 'lucide-react';
import { InteractiveMap } from './InteractiveMap';
import { TransporterModal } from './TransporterModal';
import { RatingModal } from './RatingModal';
import { TRANSPORTER_CONTACTS } from '../data/initialData';

interface FarmerModuleProps {
  currentLang: Language;
  allIndustries: IndustryFacility[];
  allFarmers: FarmerEntry[];
  onAddFarmerEntry?: (entry: FarmerEntry) => void;
}

const WASTE_TYPES: WasteType[] = [
  'Bagasse',
  'Press Mud',
  'Molasses / Spent Wash',
  'Field Residue (Trash / Tops / Leaves)'
];

export const FarmerModule: React.FC<FarmerModuleProps> = ({
  currentLang,
  allIndustries,
  allFarmers,
  onAddFarmerEntry
}) => {
  const t = TRANSLATIONS[currentLang];

  // Farmer Form State
  const [wasteType, setWasteType] = useState<WasteType>('Bagasse');
  const [quantityUnit, setQuantityUnit] = useState<QuantityUnit>('Tons');
  const [rawQuantity, setRawQuantity] = useState<number>(35);
  const [selectedLocation, setSelectedLocation] = useState<LocationPoint>(MAHARASHTRA_LOCATIONS[0]);
  const [availability, setAvailability] = useState<AvailabilityWindow>('Ready now');
  const [bagasseMoisture, setBagasseMoisture] = useState<BagasseMoisture>('Dry');
  const [fieldResidueProcessing, setFieldResidueProcessing] = useState<FieldResidueProcessing>('Baled-Shredded');
  const [farmerName, setFarmerName] = useState<string>('Ramesh Patil');
  const [contactNumber, setContactNumber] = useState<string>('+91 98220 14589');

  // Interactive Results & Modals
  const [matchingOutput, setMatchingOutput] = useState<MatchingOutput | null>(null);
  const [selectedResultIndustry, setSelectedResultIndustry] = useState<IndustryFacility | null>(null);
  const [isTransporterModalOpen, setIsTransporterModalOpen] = useState<boolean>(false);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState<boolean>(false);
  const [ratingTargetName, setRatingTargetName] = useState<string>('');
  const [isGpsLoading, setIsGpsLoading] = useState<boolean>(false);
  const [gpsSuccess, setGpsSuccess] = useState<boolean>(false);
  const [quickVoiceQuery, setQuickVoiceQuery] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [bgeM3Query, setBgeM3Query] = useState<string>('');
  const [notificationToast, setNotificationToast] = useState<string | null>(null);

  // Auto-calculated quantity in tons
  const calculatedTons =
    quantityUnit === 'Acres Harvested'
      ? convertAcresToTons(wasteType, rawQuantity)
      : rawQuantity;

  // Run matching engine whenever form inputs change
  const executeMatching = (overrideFarmer?: FarmerEntry, customQuery?: string) => {
    const currentFarmer: FarmerEntry = overrideFarmer || {
      id: 'current-farmer',
      farmerName: farmerName || 'Farmer User',
      contactNumber: contactNumber || '+91 98000 00000',
      wasteType,
      quantityUnit,
      rawQuantity,
      quantityTons: calculatedTons,
      acres: quantityUnit === 'Acres Harvested' ? rawQuantity : undefined,
      location: selectedLocation,
      availability,
      bagasseMoisture: wasteType === 'Bagasse' ? bagasseMoisture : undefined,
      fieldResidueProcessing:
        wasteType === 'Field Residue (Trash / Tops / Leaves)'
          ? fieldResidueProcessing
          : undefined,
      dateAdded: new Date().toISOString().split('T')[0]
    };

    const output = runMatchingEngine(currentFarmer, allIndustries, allFarmers, customQuery !== undefined ? customQuery : bgeM3Query);
    setMatchingOutput(output);
    if (output.results.length > 0) {
      setSelectedResultIndustry(output.results[0].industry);
    } else {
      setSelectedResultIndustry(null);
    }
  };

  // Initial match calculation on mount
  useEffect(() => {
    executeMatching();
  }, [wasteType, quantityUnit, rawQuantity, selectedLocation, availability, bagasseMoisture, fieldResidueProcessing, allIndustries, bgeM3Query]);

  // GPS Auto-detect
  const handleDetectGPS = () => {
    setIsGpsLoading(true);
    setGpsSuccess(false);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Find closest Maharashtra location or set custom
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          
          // Check closest predefined taluka
          let closest = MAHARASHTRA_LOCATIONS[0];
          let minDist = 99999;
          MAHARASHTRA_LOCATIONS.forEach((loc) => {
            const d = Math.hypot(loc.lat - userLat, loc.lng - userLng);
            if (d < minDist) {
              minDist = d;
              closest = loc;
            }
          });

          setSelectedLocation({
            name: `GPS Point (${closest.taluka})`,
            taluka: closest.taluka,
            district: closest.district,
            lat: userLat,
            lng: userLng
          });
          setIsGpsLoading(false);
          setGpsSuccess(true);
          setTimeout(() => setGpsSuccess(false), 3000);
        },
        (error) => {
          // Fallback to Kolhapur Hatkanangale
          setSelectedLocation(MAHARASHTRA_LOCATIONS[2]);
          setIsGpsLoading(false);
        },
        { timeout: 5000 }
      );
    } else {
      setIsGpsLoading(false);
    }
  };

  // Load Presets for fast testing
  const loadPreset = (presetKey: 'ramesh-dry-bagasse' | 'anand-baled-trash' | 'sunil-loose-trash' | 'sanjay-press-mud') => {
    if (presetKey === 'ramesh-dry-bagasse') {
      setWasteType('Bagasse');
      setQuantityUnit('Tons');
      setRawQuantity(45);
      setBagasseMoisture('Dry');
      setSelectedLocation(MAHARASHTRA_LOCATIONS[0]); // Shirol
      setAvailability('Ready now');
    } else if (presetKey === 'anand-baled-trash') {
      setWasteType('Field Residue (Trash / Tops / Leaves)');
      setQuantityUnit('Acres Harvested');
      setRawQuantity(8);
      setFieldResidueProcessing('Baled-Shredded');
      setSelectedLocation(MAHARASHTRA_LOCATIONS[2]); // Hatkanangale
      setAvailability('Ready now');
    } else if (presetKey === 'sunil-loose-trash') {
      setWasteType('Field Residue (Trash / Tops / Leaves)');
      setQuantityUnit('Acres Harvested');
      setRawQuantity(5);
      setFieldResidueProcessing('Loose');
      setSelectedLocation(MAHARASHTRA_LOCATIONS[8]); // Daund
      setAvailability('This week');
    } else if (presetKey === 'sanjay-press-mud') {
      setWasteType('Press Mud');
      setQuantityUnit('Tons');
      setRawQuantity(28);
      setSelectedLocation(MAHARASHTRA_LOCATIONS[4]); // Walwa
      setAvailability('This week');
    }
  };

  // Voice Query Assistant Simulator
  const handleVoiceQuery = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setWasteType('Field Residue (Trash / Tops / Leaves)');
      setQuantityUnit('Acres Harvested');
      setRawQuantity(6);
      setFieldResidueProcessing('Baled-Shredded');
      setSelectedLocation(MAHARASHTRA_LOCATIONS[0]);
    }, 1200);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Top Welcome / Guidance Banner */}
      <div className="bg-emerald-900 rounded-xl p-4 sm:p-5 text-white shadow-sm border border-emerald-800 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-md bg-emerald-800 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-1.5 border border-emerald-700">
              <Sprout className="w-3.5 h-3.5" />
              <span>Biomass Decision Engine • High-Density Industrial Matcher</span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight uppercase">
              {t.farmerFormTitle}
            </h1>
            <p className="text-xs text-emerald-100 mt-0.5 max-w-2xl">
              Optimize sugarcane residue off-take across Maharashtra sugar mills and bio-refineries. Fast rule-based scoring and carbon credit estimation.
            </p>
          </div>

          {/* Quick Presets for Fast Simulation */}
          <div className="bg-emerald-950/70 rounded-lg p-2.5 border border-emerald-700/80 text-xs shrink-0">
            <div className="text-emerald-300 font-bold text-[10px] uppercase tracking-wider mb-1 flex items-center space-x-1">
              <Zap className="w-3 h-3 text-emerald-400" />
              <span>Test Presets:</span>
            </div>
            <div className="grid grid-cols-2 gap-1">
              <button
                id="preset-dry-bagasse"
                type="button"
                onClick={() => loadPreset('ramesh-dry-bagasse')}
                className="px-2 py-1 bg-emerald-800/80 hover:bg-white hover:text-emerald-950 text-emerald-100 rounded text-[10px] font-bold uppercase tracking-wider transition-colors text-left truncate"
              >
                1. 45t Dry Bagasse
              </button>
              <button
                id="preset-baled-trash"
                type="button"
                onClick={() => loadPreset('anand-baled-trash')}
                className="px-2 py-1 bg-emerald-800/80 hover:bg-white hover:text-emerald-950 text-emerald-100 rounded text-[10px] font-bold uppercase tracking-wider transition-colors text-left truncate"
              >
                2. 8ac Baled Trash
              </button>
              <button
                id="preset-loose-trash"
                type="button"
                onClick={() => loadPreset('sunil-loose-trash')}
                className="px-2 py-1 bg-rose-900/80 hover:bg-rose-600 text-rose-100 rounded text-[10px] font-bold uppercase tracking-wider transition-colors text-left truncate"
              >
                3. Loose Trash
              </button>
              <button
                id="preset-press-mud"
                type="button"
                onClick={() => loadPreset('sanjay-press-mud')}
                className="px-2 py-1 bg-emerald-800/80 hover:bg-white hover:text-emerald-950 text-emerald-100 rounded text-[10px] font-bold uppercase tracking-wider transition-colors text-left truncate"
              >
                4. 28t Press Mud
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Form, Right Map & Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column: Farmer Input Form (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-xl p-4 sm:p-5 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
              <div>
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  1. Waste & Origin Parameters
                </h2>
              </div>

              {/* Voice Input Button */}
              <button
                id="voice-input-btn"
                type="button"
                onClick={handleVoiceQuery}
                className={`px-2.5 py-1 rounded-md border flex items-center space-x-1 text-[11px] font-semibold transition-colors ${
                  isListening
                    ? 'bg-rose-50 border-rose-400 text-rose-600 animate-pulse font-bold'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
                title="Voice Input in Marathi/Hindi/English"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>{isListening ? 'Listening...' : 'Voice Entry'}</span>
              </button>
            </div>

            <form className="space-y-3.5">
              {/* Waste Type Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                  {t.wasteTypeLabel} <span className="text-rose-500">*</span>
                </label>
                <select
                  id="waste-type-select"
                  value={wasteType}
                  onChange={(e) => setWasteType(e.target.value as WasteType)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                >
                  {WASTE_TYPES.map((wt) => (
                    <option key={wt} value={wt}>
                      {wt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Conditional Processing / Moisture Status */}
              {wasteType === 'Bagasse' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    {t.moistureLabel} Condition
                  </label>
                  <div className="flex gap-2">
                    <button
                      id="bagasse-moisture-dry"
                      type="button"
                      onClick={() => setBagasseMoisture('Dry')}
                      className={`flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all ${
                        bagasseMoisture === 'Dry'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {t.dry} (Dry Cogen)
                    </button>
                    <button
                      id="bagasse-moisture-wet"
                      type="button"
                      onClick={() => setBagasseMoisture('Wet')}
                      className={`flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all ${
                        bagasseMoisture === 'Wet'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {t.wet} (Wet Mill)
                    </button>
                  </div>
                </div>
              )}

              {wasteType === 'Field Residue (Trash / Tops / Leaves)' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    {t.processingLabel} Status
                  </label>
                  <div className="flex gap-2">
                    <button
                      id="field-residue-baled"
                      type="button"
                      onClick={() => setFieldResidueProcessing('Baled-Shredded')}
                      className={`flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all ${
                        fieldResidueProcessing === 'Baled-Shredded'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {t.baledShredded}
                    </button>
                    <button
                      id="field-residue-loose"
                      type="button"
                      onClick={() => setFieldResidueProcessing('Loose')}
                      className={`flex-1 py-2 px-3 rounded-md text-xs font-bold transition-all ${
                        fieldResidueProcessing === 'Loose'
                          ? 'bg-rose-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {t.loose}
                    </button>
                  </div>
                </div>
              )}

              {/* Quantity and Units */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    {t.quantityLabel}
                  </label>
                  <input
                    id="quantity-number-input"
                    type="number"
                    min="1"
                    step="1"
                    value={rawQuantity}
                    onChange={(e) => setRawQuantity(Math.max(1, Number(e.target.value)))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                    {t.unitLabel}
                  </label>
                  <select
                    id="quantity-unit-select"
                    value={quantityUnit}
                    onChange={(e) => setQuantityUnit(e.target.value as QuantityUnit)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="Tons">{t.tonsUnit}</option>
                    <option value="Acres Harvested">{t.acresUnit}</option>
                  </select>
                </div>
              </div>

              {/* Converted Tons Display Badge */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-md p-2 flex justify-between items-center text-xs">
                <span className="text-emerald-700 font-semibold uppercase tracking-wider text-[11px]">
                  Effective Weight:
                </span>
                <span className="text-sm font-bold text-emerald-900">
                  {calculatedTons.toFixed(1)} Tons
                  {quantityUnit === 'Acres Harvested' && (
                    <span className="text-[10px] font-normal text-slate-500 ml-1">
                      ({rawQuantity} ac)
                    </span>
                  )}
                </span>
              </div>

              {/* Location & GPS */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    {t.locationLabel} (Taluka / District)
                  </label>
                  <button
                    id="gps-detect-btn"
                    type="button"
                    onClick={handleDetectGPS}
                    disabled={isGpsLoading}
                    className="text-[10px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center space-x-1 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200 transition-colors uppercase tracking-wider"
                  >
                    <Navigation className={`w-3 h-3 ${isGpsLoading ? 'animate-spin' : ''}`} />
                    <span>{isGpsLoading ? '...' : 'GPS'}</span>
                  </button>
                </div>

                <select
                  id="farmer-location-select"
                  value={selectedLocation.taluka}
                  onChange={(e) => {
                    const match = MAHARASHTRA_LOCATIONS.find((l) => l.taluka === e.target.value);
                    if (match) setSelectedLocation(match);
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-sm text-slate-800 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {MAHARASHTRA_LOCATIONS.map((loc) => (
                    <option key={loc.taluka + loc.name} value={loc.taluka}>
                      {loc.name} ({loc.taluka}, {loc.district})
                    </option>
                  ))}
                </select>

                {gpsSuccess && (
                  <p className="text-[10px] text-emerald-700 mt-1 font-bold flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> GPS coordinates locked!
                  </p>
                )}
              </div>

              {/* Availability Window */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
                  {t.availabilityLabel}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['Ready now', 'This week', 'In 2 weeks'] as AvailabilityWindow[]).map((avail) => (
                    <button
                      key={avail}
                      id={`avail-btn-${avail.toLowerCase().replace(' ', '-')}`}
                      type="button"
                      onClick={() => setAvailability(avail)}
                      className={`py-1.5 px-1 text-center text-xs font-bold rounded-md transition-all ${
                        availability === avail
                          ? 'bg-emerald-900 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {avail === 'Ready now' ? t.readyNow : avail === 'This week' ? t.thisWeek : t.in2Weeks}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit / Re-run Button */}
              <button
                id="submit-farmer-match-btn"
                type="button"
                onClick={() => executeMatching()}
                className="w-full mt-2 bg-emerald-900 text-white py-3 rounded-xl font-bold uppercase tracking-widest shadow-md hover:bg-emerald-800 transition-all text-xs flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Find Best Industry Match</span>
              </button>
            </form>
          </div>

          {/* Quick DSS Execution Log */}
          <div className="bg-white rounded-xl p-3.5 border border-slate-200 text-xs shadow-sm">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5 mb-2">
              <Layers className="w-3.5 h-3.5 text-emerald-700" />
              <span>Step-by-Step Decision Verification:</span>
            </h4>
            <div className="space-y-1 text-slate-600 text-[11px]">
              {matchingOutput?.stepNotes.map((note, idx) => (
                <div key={idx} className="flex items-start space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1 shrink-0"></span>
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Output Screen & Interactive Map (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Geospatial Map Visualizer (Google Maps Styled) */}
          <InteractiveMap
            farmerLocation={selectedLocation}
            topResults={matchingOutput?.results || []}
            allIndustries={allIndustries}
            nearbyFarmers={allFarmers.filter((f) => f.location.district === selectedLocation.district)}
            selectedIndustry={selectedResultIndustry}
            onSelectIndustry={(ind) => setSelectedResultIndustry(ind)}
            onOpenTransporter={(facilityName) => {
              const matched = allIndustries.find((i) => i.facilityName === facilityName);
              if (matched) setSelectedResultIndustry(matched);
              setIsTransporterModalOpen(true);
            }}
          />

          {/* BAAI/bge-m3 Multilingual Neural Semantic Suggestion Assistant */}
          <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-900 rounded-xl p-3.5 sm:p-4 text-white border border-emerald-800 shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center space-x-2">
                <div className="w-7 h-7 rounded-lg bg-amber-400 text-slate-950 flex items-center justify-center font-black text-xs shadow-sm">
                  M3
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="text-xs sm:text-sm font-bold tracking-tight uppercase text-white">
                      BAAI/bge-m3 Neural Suggestion Engine
                    </h3>
                    <a
                      href="https://huggingface.co/BAAI/bge-m3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30 hover:bg-amber-400/30 transition-colors"
                    >
                      <span>HuggingFace Model</span>
                    </a>
                  </div>
                  <p className="text-[10px] text-emerald-200/80">
                    Multi-Lingual (Marathi • Hindi • English) • 1024-D Dense Vectors • Cross-Granularity Match
                  </p>
                </div>
              </div>

              {bgeM3Query && (
                <button
                  type="button"
                  onClick={() => setBgeM3Query('')}
                  className="text-[10px] text-slate-400 hover:text-white uppercase font-bold tracking-wider"
                >
                  Reset Query
                </button>
              )}
            </div>

            {/* Neural Query Input */}
            <div className="relative mb-2">
              <input
                id="bge-m3-search-input"
                type="text"
                value={bgeM3Query}
                onChange={(e) => setBgeM3Query(e.target.value)}
                placeholder="Ask in Marathi / Hindi / English (e.g. ओला बगॅस बायो सीएनजीला देणे / High calorific bagasse for cogen / डिस्टिलरी मैली)..."
                className="w-full pl-3 pr-20 py-2 bg-slate-900/90 text-xs text-white placeholder-slate-400 rounded-lg border border-emerald-700/60 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent font-medium shadow-inner"
              />
              <button
                type="button"
                onClick={() => executeMatching(undefined, bgeM3Query)}
                className="absolute right-1 top-1 bottom-1 px-3 bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-bold uppercase tracking-wider rounded-md transition-colors flex items-center space-x-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Align M3</span>
              </button>
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
              <span className="text-slate-400 uppercase font-semibold text-[9px]">Sample Semantic Intents:</span>
              {[
                { label: 'मराठी: बायो सीएनजी प्रकल्प', text: 'ओला बगॅस किंवा प्रेसमड जवळच्या बायो सीएनजी प्रकल्पाला देणे' },
                { label: 'English: Cogen Boiler', text: 'High calorific dry bagasse for high pressure cogeneration steam boiler' },
                { label: 'हिंदी: जैविक खाद व कंपोस्ट', text: 'गन्ने की मैली और प्रेस मड से जैविक खाद और बायोफर्टिलाइजर' },
                { label: 'मराठी: पाचट ब्रिकेटिंग', text: 'उसाचे पाचट गाठी करून ब्रिकेटिंग व पेलेट प्लांटला विकणे' }
              ].map((chip, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setBgeM3Query(chip.text);
                    executeMatching(undefined, chip.text);
                  }}
                  className="px-2 py-0.5 rounded bg-emerald-900/80 hover:bg-emerald-800 text-emerald-200 border border-emerald-700 text-[10px] transition-colors"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* CASE A: LOOSE FIELD RESIDUE GUARDRAIL */}
          {matchingOutput?.isLooseFieldResidue && (
            <div className="bg-amber-50 rounded-xl p-5 border-2 border-amber-400 shadow-sm">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-200 text-amber-950">
                    Step 1 Loose Residue Guardrail
                  </span>
                  <h3 className="text-base font-bold text-amber-950">
                    {matchingOutput.mulchingRecommendationMessage}
                  </h3>
                  <p className="text-xs text-amber-900 leading-relaxed">
                    Un-baled loose cane trash has high bulk volume and low density, making long-distance freight economically non-viable.
                  </p>
                </div>
              </div>

              {/* Actionable Recommendations */}
              <div className="mt-4 pt-3 border-t border-amber-200 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-2.5 bg-white rounded-lg border border-amber-200">
                  <h4 className="font-bold text-slate-900 flex items-center space-x-1 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>In-Situ Mulching</span>
                  </h4>
                  <p className="text-slate-600 text-[11px]">
                    Shred between ratoon rows. Conserves 30% soil moisture and saves ₹4,000/acre in weed control.
                  </p>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-amber-200">
                  <h4 className="font-bold text-slate-900 flex items-center space-x-1 mb-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Hire a Local Baler</span>
                  </h4>
                  <p className="text-slate-600 text-[11px]">
                    Compress into 25kg/250kg bales to unlock Briquette & BioCNG off-take.
                  </p>
                </div>
              </div>

              <div className="mt-3 flex justify-end">
                <button
                  id="switch-to-baled-btn"
                  type="button"
                  onClick={() => setFieldResidueProcessing('Baled-Shredded')}
                  className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-md text-xs font-bold uppercase tracking-wider shadow-sm transition-colors flex items-center space-x-1"
                >
                  <span>Switch to Baled & Match</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* CASE B: RANKED LIST OF TOP PATHWAYS */}
          {!matchingOutput?.isLooseFieldResidue && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Recommended Industrial Pathways</h2>
                  <p className="text-xs text-slate-500">
                    Ranked by multi-criteria optimization score & BAAI/bge-m3 dense semantic affinity.
                  </p>
                </div>
                <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider rounded-md border border-emerald-200">
                  {matchingOutput?.results.length} Matches Found
                </span>
              </div>

              {/* No results fallback */}
              {matchingOutput?.results.length === 0 && (
                <div className="bg-white rounded-xl p-6 text-center border border-slate-200">
                  <ShieldAlert className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <h4 className="font-bold text-slate-800 text-sm">No Eligible Facilities Found</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                    Try adjusting quantity or check if 10km community pooling is active in the Aggregation Hub.
                  </p>
                </div>
              )}

              {/* Result Cards */}
              {matchingOutput?.results.map((result, idx) => {
                const ind = result.industry;
                const isTop1 = idx === 0;

                if (isTop1) {
                  return (
                    <div
                      key={ind.id}
                      className="bg-white rounded-2xl p-5 border border-emerald-200 shadow-md relative overflow-hidden ring-2 ring-emerald-500 ring-opacity-20"
                    >
                      <div className="absolute top-0 right-0 bg-emerald-700 text-white px-4 py-1 rounded-bl-xl text-[10px] font-black uppercase tracking-tighter">
                        Best Value Match #1
                      </div>

                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-emerald-900">{ind.facilityName}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded font-bold uppercase">
                              {ind.industryType}
                            </span>
                            <span className="text-slate-400 text-xs">•</span>
                            <span className="text-xs text-slate-600 font-medium">
                              {result.distanceKm} km away ({ind.location.taluka})
                            </span>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-2xl font-black text-emerald-600">
                            ₹{ind.priceOfferedPerTon.toLocaleString('en-IN')}{' '}
                            <span className="text-xs font-medium text-slate-400 uppercase">/ Ton</span>
                          </div>
                          <div className="text-[10px] font-bold text-emerald-700">
                            Score: {result.scoreBreakdown.rawScore} pts
                          </div>
                        </div>
                      </div>

                      {/* BGE-M3 Dense Semantic Badge */}
                      {result.bgeM3Score && (
                        <div className="mb-3 p-2.5 bg-slate-900 text-white rounded-xl border border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex items-center space-x-2">
                            <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-black text-[10px] uppercase">
                              BGE-M3: {result.bgeM3Score.denseSimilarity}% Match
                            </span>
                            <span className="text-[11px] text-slate-300">
                              Biochemical Fit: <strong className="text-emerald-300">{result.bgeM3Score.biochemicalCompatibility}%</strong>
                            </span>
                          </div>
                          <p className="w-full text-[11px] text-slate-300 mt-1 italic">
                            {result.bgeM3Score.semanticExplanation}
                          </p>
                        </div>
                      )}

                      {/* Beyond Ideal Radius Note */}
                      {result.isBeyondIdealRadius && (
                        <div className="mb-3 p-2 bg-amber-50 rounded-md border border-amber-300 text-amber-900 text-[11px] flex items-center space-x-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span>Beyond ideal 50km radius corridor. Listed as nearest available processor.</span>
                        </div>
                      )}

                      {/* Aggregation Note */}
                      {result.aggregation && (
                        <div className="mb-3 p-2 bg-cyan-50 rounded-md border border-cyan-300 text-cyan-950 text-xs flex items-center space-x-2">
                          <Layers className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                          <span className="font-medium">{result.aggregation.message}</span>
                        </div>
                      )}

                      {/* Score Metrics Strip */}
                      <div className="grid grid-cols-4 gap-3 py-3 border-y border-slate-100 mb-3 text-center">
                        <div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">
                            Gross Profit
                          </div>
                          <div className="text-sm font-bold text-slate-700">
                            ₹{result.scoreBreakdown.profit.toLocaleString('en-IN')}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">
                            Transport ({result.distanceKm}km)
                          </div>
                          <div className="text-sm font-bold text-red-500">
                            -₹{result.scoreBreakdown.transportCost.toLocaleString('en-IN')}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">
                            Env. Benefit
                          </div>
                          <div className="text-sm font-bold text-emerald-600">
                            +{result.scoreBreakdown.environmentalBenefit} pts
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase mb-0.5">
                            Net Feasibility
                          </div>
                          <div className="text-sm font-bold text-blue-600">
                            {result.scoreBreakdown.rawScore >= 75 ? 'Excellent' : 'Good'}
                          </div>
                        </div>
                      </div>

                      {/* Plain Language Reason */}
                      <p className="text-xs text-slate-600 italic mb-3 font-medium">
                        "{result.plainLanguageReason}"
                      </p>

                      {/* Carbon Credit Box */}
                      {result.carbonCredit && (
                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                          <div className="flex items-center gap-2 text-blue-800 font-bold text-xs mb-1">
                            <Leaf className="w-3.5 h-3.5 text-blue-600" />
                            <span>Estimated CO2e Potential: {result.carbonCredit.totalTCO2e} tonnes (~₹{(result.carbonCredit.totalTCO2e * 1100).toLocaleString('en-IN')} value)</span>
                          </div>
                          <p className="text-[10px] text-blue-600 leading-tight">
                            {result.carbonCredit.disclaimer}
                          </p>
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-2.5 mt-3.5">
                        <button
                          id={`self-transport-btn-${ind.id}`}
                          type="button"
                          onClick={() => {
                            setNotificationToast(`Self-transport scheduled: You can haul ${calculatedTons}t of ${wasteType} directly to ${ind.facilityName} weighbridge.`);
                            setTimeout(() => setNotificationToast(null), 4000);
                          }}
                          className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold border border-slate-200 transition-colors"
                        >
                          {t.selfTransportBtn}
                        </button>
                        <button
                          id={`connect-transporter-btn-${ind.id}`}
                          type="button"
                          onClick={() => {
                            setSelectedResultIndustry(ind);
                            setIsTransporterModalOpen(true);
                          }}
                          className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center space-x-1"
                        >
                          <Truck className="w-3.5 h-3.5" />
                          <span>{t.connectTransporterBtn}</span>
                        </button>
                      </div>
                    </div>
                  );
                }

                // Rank 2 & Rank 3 cards (High Density compact format)
                return (
                  <div
                    key={ind.id}
                    className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm opacity-90 hover:opacity-100 transition-all flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="w-5 h-5 rounded-md bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center">
                            #{idx + 1}
                          </span>
                          <h3 className="text-sm font-bold text-slate-800">{ind.facilityName}</h3>
                          {result.bgeM3Score && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold">
                              M3: {result.bgeM3Score.denseSimilarity}%
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-500 font-medium uppercase mt-0.5 ml-7">
                          {ind.industryType} • {result.distanceKm} km • Score: {result.scoreBreakdown.rawScore} pts
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-black text-slate-700">
                          ₹{ind.priceOfferedPerTon.toLocaleString('en-IN')}{' '}
                          <span className="text-[10px] font-medium text-slate-400">/ Ton</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-[11px] text-slate-500">
                        Net Profit after freight: ₹{(result.scoreBreakdown.profit - result.scoreBreakdown.transportCost).toLocaleString('en-IN')}
                      </span>
                      <div className="flex items-center space-x-1">
                        <button
                          id={`quick-trans-btn-${ind.id}`}
                          type="button"
                          onClick={() => {
                            setSelectedResultIndustry(ind);
                            setIsTransporterModalOpen(true);
                          }}
                          className="px-2.5 py-1 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 rounded text-[11px] font-bold transition-colors"
                        >
                          Book Truck
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* High Density Info Ticker Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col gap-1 shadow-sm">
              <span className="text-[10px] font-black text-emerald-700 uppercase tracking-wider">
                PM-PRANAM & SATAT
              </span>
              <p className="text-[10px] text-slate-600 leading-tight">
                Get up to ₹4 Crore CFA for Bio-CNG units processing sugarcane spent wash and press mud.
              </p>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col gap-1 shadow-sm">
              <span className="text-[10px] font-black text-blue-700 uppercase tracking-wider">
                Agri-Infrastructure Fund
              </span>
              <p className="text-[10px] text-slate-600 leading-tight">
                3% interest subvention for 7 years on automatic cane trash balers and farm-gate shredders.
              </p>
            </div>
            <div className="bg-white p-3 rounded-xl border border-slate-200 flex flex-col gap-1 shadow-sm">
              <span className="text-[10px] font-black text-amber-700 uppercase tracking-wider">
                Carbon Credit Index
              </span>
              <p className="text-[10px] text-slate-600 leading-tight">
                Avoided open-field burning generates ~0.77 tCO2e/ton in verifiable carbon offsets.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Transporter Modal */}
      <TransporterModal
        isOpen={isTransporterModalOpen}
        onClose={() => setIsTransporterModalOpen(false)}
        transporters={TRANSPORTER_CONTACTS}
        currentLang={currentLang}
        wasteType={wasteType}
        quantityTons={calculatedTons}
        selectedFacilityName={selectedResultIndustry?.facilityName}
      />

      {/* Rating Modal */}
      <RatingModal
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        targetName={ratingTargetName}
        currentLang={currentLang}
        onSubmitRating={(rating, feedback) => {
          // Display-only for MVP
          console.log('Submitted rating:', rating, feedback);
        }}
      />
      {/* In-app Notification Toast */}
      {notificationToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-2xl border border-emerald-500/50 flex items-center space-x-3 text-xs max-w-md animate-fadeIn">
          <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="flex-1 font-medium">{notificationToast}</span>
          <button
            type="button"
            onClick={() => setNotificationToast(null)}
            className="text-slate-400 hover:text-white text-xs font-bold"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};
