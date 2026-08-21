import React, { useState, useEffect, useRef } from 'react';
import { LocationPoint, IndustryFacility, FarmerEntry, MatchedIndustryResult, IndustryType } from '../types';
import {
  MapPin,
  Navigation,
  Factory,
  Users,
  Compass,
  Info,
  CheckCircle,
  Layers,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Crosshair,
  Play,
  Pause,
  RotateCcw,
  Truck,
  Eye,
  Activity,
  Ruler,
  ExternalLink,
  Phone,
  Clock,
  Sparkles,
  Zap,
  Star
} from 'lucide-react';

interface InteractiveMapProps {
  farmerLocation: LocationPoint;
  topResults: MatchedIndustryResult[];
  allIndustries: IndustryFacility[];
  nearbyFarmers?: FarmerEntry[];
  selectedIndustry?: IndustryFacility | null;
  onSelectIndustry?: (industry: IndustryFacility) => void;
  onOpenTransporter?: (facilityName?: string) => void;
}

type MapMode = 'streets' | 'satellite' | 'terrain' | 'night';

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  farmerLocation,
  topResults,
  allIndustries,
  nearbyFarmers = [],
  selectedIndustry,
  onSelectIndustry,
  onOpenTransporter
}) => {
  // Map View State
  const [mapMode, setMapMode] = useState<MapMode>('streets');
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showTraffic, setShowTraffic] = useState<boolean>(true);
  const [showAggregationRings, setShowAggregationRings] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilterType, setSelectedFilterType] = useState<string>('ALL');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isMeasuring, setIsMeasuring] = useState<boolean>(false);
  const [measurePoint, setMeasurePoint] = useState<{ x: number; y: number; lat: number; lng: number } | null>(null);

  // Transport Corridor Simulation
  const [isSimulatingRoute, setIsSimulatingRoute] = useState<boolean>(false);
  const [simProgress, setSimProgress] = useState<number>(0); // 0 to 100%
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [simulatedTollReached, setSimulatedTollReached] = useState<boolean>(false);

  // Selected Place Sheet (Google Maps style)
  const [activePlace, setActivePlace] = useState<{
    industry?: IndustryFacility;
    farmer?: FarmerEntry;
    isFarmerOrigin?: boolean;
    rank?: number;
    distanceKm?: number;
  } | null>(null);

  const [hoveredPoint, setHoveredPoint] = useState<{
    title: string;
    subtitle: string;
    type: 'farmer' | 'industry' | 'nearby-farmer';
    details?: string;
    x: number;
    y: number;
  } | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Target industry for active route (default to #1 top result or selectedIndustry)
  const targetMatch = topResults.find(
    (tr) => tr.industry.id === selectedIndustry?.id
  ) || topResults[0];

  // Maharashtra Sugarcane Zone Bounding Box for projection
  // Lat: 16.2 to 18.8 (South to North)
  // Lng: 73.8 to 75.8 (West to East)
  const minLat = 16.2;
  const maxLat = 18.8;
  const minLng = 73.8;
  const maxLng = 75.8;

  // Convert lat/lng to base SVG percentage coordinates (0 to 100)
  const projectCoordinates = (lat: number, lng: number) => {
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 100;
    return {
      x: Math.max(4, Math.min(96, x)),
      y: Math.max(4, Math.min(96, y))
    };
  };

  const farmerPos = projectCoordinates(farmerLocation.lat, farmerLocation.lng);

  // Calculate target position for simulation
  const targetPos = targetMatch
    ? projectCoordinates(targetMatch.industry.location.lat, targetMatch.industry.location.lng)
    : { x: farmerPos.x + 20, y: farmerPos.y - 20 };

  // Transport Corridor Simulation Tick
  useEffect(() => {
    let interval: any;
    if (isSimulatingRoute) {
      interval = setInterval(() => {
        setSimProgress((prev) => {
          if (prev >= 100) {
            setIsSimulatingRoute(false);
            return 100;
          }
          const next = prev + 1.2 * simSpeed;
          if (next >= 50 && prev < 50) {
            setSimulatedTollReached(true);
          }
          return Math.min(100, next);
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isSimulatingRoute, simSpeed]);

  // Handle Drag / Pan
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPanOffset({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Zoom Controls
  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(3.2, prev + 0.3));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(0.8, prev - 0.3));
  };

  const handleRecenter = () => {
    setZoomLevel(1.0);
    setPanOffset({ x: 0, y: 0 });
    setActivePlace({ isFarmerOrigin: true });
  };

  const handleResetOrientation = () => {
    setZoomLevel(1.0);
    setPanOffset({ x: 0, y: 0 });
    setSearchQuery('');
    setSelectedFilterType('ALL');
  };

  // Filter facilities based on search query and category
  const filteredIndustries = allIndustries.filter((ind) => {
    const matchesSearch =
      ind.facilityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ind.location.taluka.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ind.location.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ind.industryType.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesType =
      selectedFilterType === 'ALL' ||
      (selectedFilterType === 'CBG' && ind.industryType === 'Biogas-BioCNG Plant') ||
      (selectedFilterType === 'COGEN' && ind.industryType === 'Cogeneration Plant') ||
      (selectedFilterType === 'DISTILLERY' && ind.industryType === 'Ethanol Distillery') ||
      (selectedFilterType === 'PAPER' && ind.industryType === 'Paper-Pulp Mill') ||
      (selectedFilterType === 'FERTILIZER' && ind.industryType === 'Composting-Bio-fertilizer Unit');

    return matchesSearch && matchesType;
  });

  // Calculate truck position along the corridor during simulation
  const currentTruckX = farmerPos.x + ((targetPos.x - farmerPos.x) * simProgress) / 100;
  const currentTruckY = farmerPos.y + ((targetPos.y - farmerPos.y) * simProgress) / 100;

  // Map theme colors
  const getThemeBg = () => {
    switch (mapMode) {
      case 'satellite':
        return 'bg-[#132219]';
      case 'terrain':
        return 'bg-[#e7e1d3]';
      case 'night':
        return 'bg-[#0b131e]';
      case 'streets':
      default:
        return 'bg-[#e8ecef]';
    }
  };

  return (
    <div
      ref={containerRef}
      className={`rounded-xl border border-slate-300 shadow-sm transition-all overflow-hidden relative select-none font-sans ${
        isFullscreen ? 'fixed inset-4 z-50 bg-white' : 'bg-white'
      }`}
    >
      {/* Google Maps Style Header & Search Bar */}
      <div className="bg-white/95 backdrop-blur-md p-2.5 sm:p-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5 z-20 relative">
        {/* Left Search input & Brand */}
        <div className="flex items-center space-x-2 flex-1 min-w-[240px]">
          <div className="relative flex-1 max-w-sm">
            <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
              <Search className="w-3.5 h-3.5" />
            </div>
            <input
              id="gmaps-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mills, taluka (e.g. Karad, Baramati, Kolhapur)..."
              className="w-full pl-8 pr-7 py-1.5 bg-slate-100/90 hover:bg-slate-100 focus:bg-white text-xs text-slate-800 placeholder-slate-400 font-medium rounded-md border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-2 flex items-center text-xs text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filter Chips */}
          <div className="hidden md:flex items-center space-x-1 text-[11px] font-bold overflow-x-auto scrollbar-none">
            {[
              { key: 'ALL', label: 'All Mills' },
              { key: 'CBG', label: 'Bio-CNG / CBG' },
              { key: 'COGEN', label: 'Cogen' },
              { key: 'DISTILLERY', label: 'Distilleries' },
              { key: 'FERTILIZER', label: 'Bio-Fertilizer' }
            ].map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => setSelectedFilterType(chip.key)}
                className={`px-2 py-1 rounded-full whitespace-nowrap transition-all uppercase tracking-wider text-[10px] ${
                  selectedFilterType === chip.key
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Action Icons */}
        <div className="flex items-center space-x-1.5 text-xs">
          {/* Traffic Toggle */}
          <button
            id="btn-toggle-traffic"
            type="button"
            onClick={() => setShowTraffic(!showTraffic)}
            title="Toggle Live Highway Traffic Overlay"
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border transition-all ${
              showTraffic
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Activity className={`w-3.5 h-3.5 ${showTraffic ? 'text-emerald-600' : 'text-slate-400'}`} />
            <span className="hidden sm:inline">Traffic</span>
          </button>

          {/* 10km Pool Ring Toggle */}
          <button
            id="btn-toggle-rings"
            type="button"
            onClick={() => setShowAggregationRings(!showAggregationRings)}
            title="Toggle 10km Aggregation & 50km Freight Boundary"
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border transition-all ${
              showAggregationRings
                ? 'bg-cyan-50 text-cyan-900 border-cyan-300 shadow-xs'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Users className={`w-3.5 h-3.5 ${showAggregationRings ? 'text-cyan-600' : 'text-slate-400'}`} />
            <span className="hidden sm:inline">10km Ring</span>
          </button>

          {/* Route Simulation Trigger */}
          <button
            id="btn-simulate-route"
            type="button"
            onClick={() => {
              if (isSimulatingRoute) {
                setIsSimulatingRoute(false);
              } else {
                if (simProgress >= 100) setSimProgress(0);
                setIsSimulatingRoute(true);
              }
            }}
            className={`flex items-center space-x-1 px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider border shadow-xs transition-all ${
              isSimulatingRoute
                ? 'bg-amber-500 text-slate-950 border-amber-600 animate-pulse'
                : 'bg-emerald-800 text-white border-emerald-900 hover:bg-emerald-900'
            }`}
          >
            {isSimulatingRoute ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isSimulatingRoute ? 'Pause Run' : 'Simulate Route'}</span>
          </button>

          {/* Fullscreen Toggle */}
          <button
            id="btn-map-fullscreen"
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-1.5 text-slate-600 hover:text-slate-900 rounded-md border border-slate-200 hover:bg-slate-100"
            title="Toggle Expanded View"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Map Viewport */}
      <div
        className={`relative w-full overflow-hidden cursor-grab active:cursor-grabbing ${
          isFullscreen ? 'h-[calc(100vh-120px)]' : 'h-80 sm:h-96'
        } ${getThemeBg()}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* SVG Map Layer with Pan & Zoom Transform */}
        <div
          className="w-full h-full transform-gpu transition-transform duration-75 origin-center"
          style={{
            transform: `scale(${zoomLevel}) translate(${panOffset.x / zoomLevel}px, ${panOffset.y / zoomLevel}px)`
          }}
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Map Gradients & Patterns */}
            <defs>
              {/* Satellite texture pattern */}
              <pattern id="satelliteTexture" width="60" height="60" patternUnits="userSpaceOnUse">
                <rect width="60" height="60" fill="#1b2e23" />
                <path d="M0,20 Q30,10 60,30 L60,60 L0,60 Z" fill="#17271e" opacity="0.6" />
                <circle cx="15" cy="45" r="8" fill="#1f372a" opacity="0.5" />
                <circle cx="45" cy="15" r="12" fill="#14261c" opacity="0.4" />
                <path d="M0,0 L60,60 M60,0 L0,60" stroke="#254233" strokeWidth="0.5" opacity="0.3" strokeDasharray="3 3" />
              </pattern>

              {/* Terrain Contour Pattern */}
              <pattern id="terrainTexture" width="80" height="80" patternUnits="userSpaceOnUse">
                <rect width="80" height="80" fill="#ede8dc" />
                <path d="M0,40 Q40,10 80,40 T160,40" fill="none" stroke="#d5cbbb" strokeWidth="1" />
                <path d="M0,20 Q40,50 80,20 T160,20" fill="none" stroke="#ded5c4" strokeWidth="0.8" />
                <path d="M0,60 Q40,30 80,60 T160,60" fill="none" stroke="#ded5c4" strokeWidth="0.8" />
              </pattern>

              {/* Streets Grid Pattern */}
              <pattern id="streetsGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <rect width="40" height="40" fill="#f4f6f8" />
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.75" />
              </pattern>

              {/* Night Pattern */}
              <pattern id="nightGrid" width="50" height="50" patternUnits="userSpaceOnUse">
                <rect width="50" height="50" fill="#0b131e" />
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#1e293b" strokeWidth="0.6" strokeDasharray="2 2" />
              </pattern>

              <filter id="glowRoute" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Base Tile Layer */}
            {mapMode === 'satellite' && <rect width="1000" height="600" fill="url(#satelliteTexture)" />}
            {mapMode === 'terrain' && <rect width="1000" height="600" fill="url(#terrainTexture)" />}
            {mapMode === 'night' && <rect width="1000" height="600" fill="url(#nightGrid)" />}
            {mapMode === 'streets' && <rect width="1000" height="600" fill="url(#streetsGrid)" />}

            {/* Western Ghats Foothills Shading */}
            <path
              d="M 50,0 Q 120,200 180,400 T 220,600 L 0,600 L 0,0 Z"
              fill={mapMode === 'satellite' ? '#14251b' : mapMode === 'terrain' ? '#dbd1be' : mapMode === 'night' ? '#0f172a' : '#e2e8f0'}
              opacity="0.7"
            />

            {/* River Basins (Krishna, Panchganga, Nira, Bhima) */}
            {/* Krishna River Path */}
            <path
              d="M 120,580 Q 280,520 400,500 T 650,440 T 900,480"
              fill="none"
              stroke={mapMode === 'satellite' ? '#1e3a8a' : mapMode === 'night' ? '#0284c7' : '#93c5fd'}
              strokeWidth="6"
              opacity="0.85"
            />
            {/* Panchganga River Path (Kolhapur) */}
            <path
              d="M 80,560 Q 200,540 320,530"
              fill="none"
              stroke={mapMode === 'satellite' ? '#1e3a8a' : mapMode === 'night' ? '#0284c7' : '#93c5fd'}
              strokeWidth="3.5"
              opacity="0.8"
            />
            {/* Nira & Bhima Rivers (Pune / Daund / Baramati / Solapur) */}
            <path
              d="M 220,180 Q 420,200 580,240 T 880,340"
              fill="none"
              stroke={mapMode === 'satellite' ? '#1e3a8a' : mapMode === 'night' ? '#0284c7' : '#93c5fd'}
              strokeWidth="4.5"
              opacity="0.8"
            />

            {/* River Labels */}
            <text x="320" y="515" fill={mapMode === 'night' ? '#38bdf8' : '#3b82f6'} fontSize="9" fontWeight="bold" fontStyle="italic" letterSpacing="1">
              KRISHNA RIVER BASIN
            </text>
            <text x="500" y="225" fill={mapMode === 'night' ? '#38bdf8' : '#3b82f6'} fontSize="9" fontWeight="bold" fontStyle="italic" letterSpacing="1">
              BHIMA & NIRA RIVER BASIN
            </text>

            {/* Realistic Highway Network Corridors */}
            {/* NH-48 (Pune - Satara - Karad - Kolhapur - Bangalore Corridor) */}
            <path
              d="M 280,60 Q 300,180 320,280 T 360,450 T 330,580"
              fill="none"
              stroke={mapMode === 'night' ? '#475569' : '#cbd5e1'}
              strokeWidth="8"
            />
            <path
              d="M 280,60 Q 300,180 320,280 T 360,450 T 330,580"
              fill="none"
              stroke={mapMode === 'night' ? '#f59e0b' : '#f59e0b'}
              strokeWidth="4.5"
            />

            {/* NH-65 (Pune - Daund - Indapur - Solapur Corridor) */}
            <path
              d="M 280,120 Q 450,180 620,280 T 880,450"
              fill="none"
              stroke={mapMode === 'night' ? '#475569' : '#cbd5e1'}
              strokeWidth="7"
            />
            <path
              d="M 280,120 Q 450,180 620,280 T 880,450"
              fill="none"
              stroke="#fbbf24"
              strokeWidth="3.5"
            />

            {/* State Highway SH-10 & SH-194 (Baramati - Phaltan - Sangli bypass) */}
            <path
              d="M 460,200 L 420,330 L 400,480 L 480,560"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2.5"
              strokeDasharray="4 2"
            />

            {/* Highway Badges */}
            <g transform="translate(305, 340)">
              <rect width="38" height="15" rx="3" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
              <text x="19" y="11" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle">
                NH-48
              </text>
            </g>
            <g transform="translate(680, 310)">
              <rect width="38" height="15" rx="3" fill="#1e293b" stroke="#f59e0b" strokeWidth="1" />
              <text x="19" y="11" fill="#f8fafc" fontSize="8" fontWeight="bold" textAnchor="middle">
                NH-65
              </text>
            </g>

            {/* Live Traffic Overlay (Green = 60km/h, Orange = 35km/h, Red = 15km/h near weighbridge) */}
            {showTraffic && (
              <g opacity="0.85">
                {/* NH-48 Fast Flow */}
                <path d="M 280,60 Q 295,150 315,240" fill="none" stroke="#22c55e" strokeWidth="3" />
                {/* Satara / Karad Moderate Traffic */}
                <path d="M 315,240 Q 330,300 345,360" fill="none" stroke="#eab308" strokeWidth="3.5" />
                {/* Kolhapur Sugar Mill Entrance Weighbridge Queue */}
                <path d="M 345,360 Q 360,450 330,580" fill="none" stroke="#22c55e" strokeWidth="3" />
                <path d="M 335,530 L 330,550" fill="none" stroke="#ef4444" strokeWidth="4.5" strokeDasharray="3 3" />
              </g>
            )}

            {/* District Labels */}
            <text x="350" y="80" fill={mapMode === 'night' ? '#64748b' : '#64748b'} fontSize="11" fontWeight="bold" letterSpacing="2">
              PUNE / HAVELI
            </text>
            <text x="490" y="190" fill={mapMode === 'night' ? '#64748b' : '#64748b'} fontSize="11" fontWeight="bold" letterSpacing="2">
              BARAMATI / DAUND
            </text>
            <text x="290" y="320" fill={mapMode === 'night' ? '#64748b' : '#64748b'} fontSize="11" fontWeight="bold" letterSpacing="2">
              SATARA / KARAD
            </text>
            <text x="440" y="520" fill={mapMode === 'night' ? '#64748b' : '#64748b'} fontSize="11" fontWeight="bold" letterSpacing="2">
              SANGLI / MIRAJ
            </text>
            <text x="260" y="550" fill={mapMode === 'night' ? '#64748b' : '#64748b'} fontSize="11" fontWeight="bold" letterSpacing="2">
              KOLHAPUR / HATKANANGALE
            </text>
            <text x="800" y="380" fill={mapMode === 'night' ? '#64748b' : '#64748b'} fontSize="11" fontWeight="bold" letterSpacing="2">
              SOLAPUR / MALSHIRAS
            </text>

            {/* Radius Rings around Farmer Origin */}
            {showAggregationRings && (
              <g>
                {/* 10km Aggregation Pool Circle */}
                <circle
                  cx={`${farmerPos.x * 10}`}
                  cy={`${farmerPos.y * 6}`}
                  r="45"
                  fill="#06b6d4"
                  fillOpacity="0.12"
                  stroke="#06b6d4"
                  strokeWidth="1.8"
                  strokeDasharray="5 4"
                />
                <text
                  x={`${farmerPos.x * 10 + 48}`}
                  y={`${farmerPos.y * 6 - 8}`}
                  fill="#0891b2"
                  fontSize="9"
                  fontWeight="bold"
                >
                  10km Pooling Ring
                </text>

                {/* 50km Ideal Economic Freight Radius */}
                <circle
                  cx={`${farmerPos.x * 10}`}
                  cy={`${farmerPos.y * 6}`}
                  r="135"
                  fill="#10b981"
                  fillOpacity="0.05"
                  stroke="#10b981"
                  strokeWidth="1.4"
                  strokeDasharray="6 6"
                />
                <text
                  x={`${farmerPos.x * 10 + 138}`}
                  y={`${farmerPos.y * 6 - 8}`}
                  fill="#059669"
                  fontSize="9"
                  fontWeight="bold"
                >
                  50km Economic Freight Zone (₹15/km/t)
                </text>
              </g>
            )}

            {/* Connective Routes to Top 3 Matches (Google Maps Navigation Style) */}
            {topResults.map((match, idx) => {
              const indPos = projectCoordinates(match.industry.location.lat, match.industry.location.lng);
              const isSelected = selectedIndustry?.id === match.industry.id || idx === 0;

              const x1 = farmerPos.x * 10;
              const y1 = farmerPos.y * 6;
              const x2 = indPos.x * 10;
              const y2 = indPos.y * 6;

              // Curved realistic road trajectory
              const midX = (x1 + x2) / 2 + (idx === 1 ? -25 : idx === 2 ? 30 : 0);
              const midY = (y1 + y2) / 2 + (idx === 1 ? 15 : idx === 2 ? -20 : 0);

              return (
                <g key={`corridor-route-${match.industry.id}`}>
                  {/* Outer glow line */}
                  <path
                    d={`M ${x1},${y1} Q ${midX},${midY} ${x2},${y2}`}
                    fill="none"
                    stroke={isSelected ? '#3b82f6' : '#94a3b8'}
                    strokeWidth={isSelected ? 6 : 3}
                    strokeOpacity={isSelected ? 0.85 : 0.4}
                    strokeLinecap="round"
                  />
                  {/* Inner active path line */}
                  <path
                    d={`M ${x1},${y1} Q ${midX},${midY} ${x2},${y2}`}
                    fill="none"
                    stroke={isSelected ? '#60a5fa' : '#cbd5e1'}
                    strokeWidth={isSelected ? 3 : 1.5}
                    strokeDasharray={match.isBeyondIdealRadius ? '6 4' : 'none'}
                    strokeLinecap="round"
                  />

                  {/* Highway Distance Badge along route */}
                  <g transform={`translate(${midX - 22}, ${midY - 10})`}>
                    <rect
                      width="44"
                      height="18"
                      rx="4"
                      fill="#0f172a"
                      stroke={isSelected ? '#3b82f6' : '#475569'}
                      strokeWidth="1.2"
                      className="shadow-md"
                    />
                    <text
                      x="22"
                      y="12"
                      fill="#f8fafc"
                      fontSize="9"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {match.distanceKm} km
                    </text>
                  </g>
                </g>
              );
            })}

            {/* Active Transport Simulator Moving Truck */}
            {(isSimulatingRoute || simProgress > 0) && (
              <g transform={`translate(${currentTruckX * 10 - 14}, ${currentTruckY * 6 - 14})`}>
                <circle cx="14" cy="14" r="18" fill="#f59e0b" fillOpacity="0.25" className="animate-ping" />
                <rect width="28" height="28" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" className="shadow-lg" />
                <Truck className="w-4 h-4 text-amber-400 transform translate-x-1.5 translate-y-1.5" />
              </g>
            )}
          </svg>

          {/* HTML Interactive Marker Pins positioned on top */}

          {/* 1. Filtered Other Registered Mills */}
          {filteredIndustries
            .filter((ind) => !topResults.some((tr) => tr.industry.id === ind.id))
            .map((ind) => {
              const pos = projectCoordinates(ind.location.lat, ind.location.lng);
              return (
                <button
                  key={`ind-pin-${ind.id}`}
                  type="button"
                  onClick={() => {
                    setActivePlace({ industry: ind, isFarmerOrigin: false });
                    onSelectIndustry?.(ind);
                  }}
                  onMouseEnter={() =>
                    setHoveredPoint({
                      title: ind.facilityName,
                      subtitle: `${ind.industryType} • ${ind.location.taluka}`,
                      type: 'industry',
                      details: `Capacity: ${ind.capacity} ${ind.capacityUnit} • ₹${ind.priceOfferedPerTon}/t`,
                      x: pos.x,
                      y: pos.y
                    })
                  }
                  onMouseLeave={() => setHoveredPoint(null)}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-10 transition-transform hover:scale-130"
                >
                  <div className="w-5 h-5 rounded-md bg-slate-700/90 hover:bg-slate-800 border border-slate-400 text-slate-200 flex items-center justify-center shadow-md">
                    <Factory className="w-3 h-3" />
                  </div>
                </button>
              );
            })}

          {/* 2. Nearby Farmers (10km Pooling Group) */}
          {showAggregationRings &&
            nearbyFarmers.map((nf) => {
              const pos = projectCoordinates(nf.location.lat, nf.location.lng);
              return (
                <button
                  key={`nf-pin-${nf.id}`}
                  type="button"
                  onClick={() => setActivePlace({ farmer: nf, isFarmerOrigin: false })}
                  onMouseEnter={() =>
                    setHoveredPoint({
                      title: `${nf.farmerName} (Nearby Lot)`,
                      subtitle: `${nf.quantityTons}t ${nf.wasteType} • ${nf.availability}`,
                      type: 'nearby-farmer',
                      details: `Within 10km pooling corridor (${nf.location.taluka})`,
                      x: pos.x,
                      y: pos.y
                    })
                  }
                  onMouseLeave={() => setHoveredPoint(null)}
                  style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                  className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-15 transition-transform hover:scale-130"
                >
                  <div className="w-4 h-4 rounded-full bg-cyan-400 border-2 border-cyan-100 flex items-center justify-center text-cyan-950 font-bold text-[9px] shadow-md animate-pulse">
                    •
                  </div>
                </button>
              );
            })}

          {/* 3. Top 3 Recommended Match Pins (Ranked Google Pins) */}
          {topResults.map((match, idx) => {
            const pos = projectCoordinates(match.industry.location.lat, match.industry.location.lng);
            const isSelected = selectedIndustry?.id === match.industry.id;
            return (
              <button
                key={`top-pin-${match.industry.id}`}
                type="button"
                onClick={() => {
                  setActivePlace({
                    industry: match.industry,
                    rank: idx + 1,
                    distanceKm: match.distanceKm,
                    isFarmerOrigin: false
                  });
                  onSelectIndustry?.(match.industry);
                }}
                onMouseEnter={() =>
                  setHoveredPoint({
                    title: `#${idx + 1} ${match.industry.facilityName}`,
                    subtitle: `${match.industry.industryType} (${match.industry.subTypeLabel})`,
                    type: 'industry',
                    details: `Distance: ${match.distanceKm} km • Net Match Score: ${match.scoreBreakdown.rawScore} pts • Off-take: ₹${match.industry.priceOfferedPerTon}/ton`,
                    x: pos.x,
                    y: pos.y
                  })
                }
                onMouseLeave={() => setHoveredPoint(null)}
                style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group z-25 transition-transform hover:scale-125"
              >
                <div
                  className={`flex flex-col items-center cursor-pointer ${
                    isSelected ? 'scale-110' : ''
                  }`}
                >
                  {/* Google Maps Teardrop Pin */}
                  <div
                    className={`relative w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shadow-xl border-2 ${
                      idx === 0
                        ? 'bg-amber-400 text-slate-950 border-white ring-4 ring-amber-400/40'
                        : idx === 1
                        ? 'bg-emerald-600 text-white border-white ring-2 ring-emerald-500/40'
                        : 'bg-blue-600 text-white border-white ring-2 ring-blue-500/40'
                    }`}
                  >
                    <span>#{idx + 1}</span>
                    {idx === 0 && (
                      <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                      </span>
                    )}
                  </div>
                  {/* Text Badge */}
                  <div className="bg-slate-900/90 backdrop-blur px-1.5 py-0.5 rounded text-[10px] text-white font-bold whitespace-nowrap shadow-md mt-0.5 border border-slate-700">
                    {match.industry.facilityName.split(' ')[0]}
                  </div>
                </div>
              </button>
            );
          })}

          {/* 4. Farmer Location (Green Beacon Marker) */}
          <div
            style={{ left: `${farmerPos.x}%`, top: `${farmerPos.y}%` }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto"
            onClick={() => setActivePlace({ isFarmerOrigin: true })}
            onMouseEnter={() =>
              setHoveredPoint({
                title: 'Your Farm Location (Origin)',
                subtitle: `${farmerLocation.name} (${farmerLocation.taluka}, ${farmerLocation.district})`,
                type: 'farmer',
                details: `GPS: ${farmerLocation.lat.toFixed(3)}°N, ${farmerLocation.lng.toFixed(3)}°E`,
                x: farmerPos.x,
                y: farmerPos.y
              })
            }
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <div className="flex flex-col items-center cursor-pointer">
              <div className="relative w-8 h-8 rounded-full bg-emerald-500 text-emerald-950 flex items-center justify-center shadow-2xl ring-4 ring-emerald-400/50 border-2 border-white animate-bounce">
                <MapPin className="w-4 h-4 stroke-[3]" />
              </div>
              <div className="bg-emerald-900 text-emerald-100 font-bold px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider shadow-md mt-0.5 border border-emerald-700 whitespace-nowrap">
                {farmerLocation.taluka} (Origin)
              </div>
            </div>
          </div>
        </div>

        {/* Floating Google Maps Layer Switcher (Bottom-Left) */}
        <div className="absolute bottom-3 left-3 z-30 bg-white/95 backdrop-blur-md rounded-lg shadow-lg border border-slate-200 p-1 flex items-center space-x-1 text-[11px] font-bold">
          <button
            id="gmaps-layer-streets"
            type="button"
            onClick={() => setMapMode('streets')}
            className={`px-2 py-1 rounded transition-colors uppercase tracking-wider text-[10px] ${
              mapMode === 'streets'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Map
          </button>
          <button
            id="gmaps-layer-satellite"
            type="button"
            onClick={() => setMapMode('satellite')}
            className={`px-2 py-1 rounded transition-colors uppercase tracking-wider text-[10px] ${
              mapMode === 'satellite'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Satellite
          </button>
          <button
            id="gmaps-layer-terrain"
            type="button"
            onClick={() => setMapMode('terrain')}
            className={`px-2 py-1 rounded transition-colors uppercase tracking-wider text-[10px] ${
              mapMode === 'terrain'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Terrain
          </button>
          <button
            id="gmaps-layer-night"
            type="button"
            onClick={() => setMapMode('night')}
            className={`px-2 py-1 rounded transition-colors uppercase tracking-wider text-[10px] ${
              mapMode === 'night'
                ? 'bg-emerald-800 text-white shadow-xs'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            Dark
          </button>
        </div>

        {/* Floating Google Maps Zoom & Navigation Controls (Bottom-Right) */}
        <div className="absolute bottom-3 right-3 z-30 flex flex-col space-y-1.5 shadow-lg">
          <div className="bg-white/95 backdrop-blur-md rounded-lg border border-slate-200 p-0.5 flex flex-col divide-y divide-slate-100">
            <button
              id="gmaps-zoom-in"
              type="button"
              onClick={handleZoomIn}
              title="Zoom In"
              className="p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-t transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              id="gmaps-zoom-out"
              type="button"
              onClick={handleZoomOut}
              title="Zoom Out"
              className="p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-b transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          <button
            id="gmaps-recenter-farm"
            type="button"
            onClick={handleRecenter}
            title="Center on Your Farm"
            className="p-2 bg-white/95 backdrop-blur-md rounded-lg border border-slate-200 text-emerald-800 hover:bg-emerald-50 transition-colors shadow-sm"
          >
            <Crosshair className="w-4 h-4" />
          </button>

          <button
            id="gmaps-compass"
            type="button"
            onClick={handleResetOrientation}
            title="Reset North & Zoom"
            className="p-2 bg-white/95 backdrop-blur-md rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors shadow-sm"
          >
            <Compass className="w-4 h-4" />
          </button>
        </div>

        {/* Hover Tooltip Card */}
        {hoveredPoint && !activePlace && (
          <div
            className="absolute z-40 pointer-events-none bg-slate-900/95 backdrop-blur-md border border-slate-700 text-white p-2.5 rounded-lg shadow-2xl text-xs max-w-xs transition-all"
            style={{
              left: `${Math.min(75, Math.max(12, hoveredPoint.x))}%`,
              top: `${Math.min(65, Math.max(15, hoveredPoint.y - 14))}%`
            }}
          >
            <div className="font-bold text-slate-100">{hoveredPoint.title}</div>
            <div className="text-emerald-300 text-[11px] mt-0.5">{hoveredPoint.subtitle}</div>
            {hoveredPoint.details && (
              <div className="text-slate-300 text-[10px] mt-1 pt-1 border-t border-slate-800">
                {hoveredPoint.details}
              </div>
            )}
          </div>
        )}

        {/* Google Maps Place Sheet Modal (On Pin Click) */}
        {activePlace && (
          <div className="absolute top-3 left-3 max-w-sm w-full bg-white rounded-xl shadow-2xl border border-slate-200 p-3.5 z-40 animate-fadeIn text-xs">
            <div className="flex items-start justify-between">
              <div>
                {activePlace.isFarmerOrigin ? (
                  <>
                    <div className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 mb-1">
                      <MapPin className="w-3 h-3" />
                      <span>Farm Origin Coordinates</span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{farmerLocation.name}</h4>
                    <p className="text-[11px] text-slate-500">
                      Taluka {farmerLocation.taluka}, District {farmerLocation.district}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 font-mono">
                      GPS: {farmerLocation.lat.toFixed(4)}°N, {farmerLocation.lng.toFixed(4)}°E
                    </p>
                  </>
                ) : activePlace.industry ? (
                  <>
                    <div className="flex items-center space-x-1.5 mb-1">
                      {activePlace.rank && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-200">
                          Rank #{activePlace.rank} Match
                        </span>
                      )}
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                        {activePlace.industry.industryType}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm leading-tight">
                      {activePlace.industry.facilityName}
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {activePlace.industry.location.taluka}, {activePlace.industry.location.district}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded-md border border-slate-100">
                      <div>
                        <div className="text-[9px] uppercase font-bold text-slate-400">Off-Take Price</div>
                        <div className="font-black text-emerald-800 text-xs">
                          ₹{activePlace.industry.priceOfferedPerTon} / ton
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] uppercase font-bold text-slate-400">Processing Capacity</div>
                        <div className="font-bold text-slate-800 text-xs">
                          {activePlace.industry.capacity} {activePlace.industry.capacityUnit}
                        </div>
                      </div>
                    </div>
                  </>
                ) : activePlace.farmer ? (
                  <>
                    <div className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-cyan-100 text-cyan-800 mb-1">
                      <Users className="w-3 h-3" />
                      <span>10km Pooling Partner</span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm">{activePlace.farmer.farmerName}</h4>
                    <p className="text-[11px] text-slate-500">
                      {activePlace.farmer.quantityTons}t {activePlace.farmer.wasteType} • {activePlace.farmer.availability}
                    </p>
                  </>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => setActivePlace(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            {/* Place Actions */}
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
              {activePlace.industry && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      onOpenTransporter?.(activePlace.industry?.facilityName);
                    }}
                    className="flex-1 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center space-x-1"
                  >
                    <Truck className="w-3 h-3" />
                    <span>Book Transport</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSimulatingRoute(true);
                      setSimProgress(0);
                    }}
                    className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center space-x-1"
                  >
                    <Navigation className="w-3 h-3" />
                    <span>Directions</span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Corridor Simulation Status & Live Freight Telemetry Bar */}
      <div className="bg-slate-900 text-white p-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center text-emerald-300 shrink-0 font-bold">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-slate-100 text-xs">
                Active Transport Corridor: {farmerLocation.taluka} → {targetMatch ? targetMatch.industry.facilityName : 'Nearby Mill'}
              </span>
              {isSimulatingRoute && (
                <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[9px] font-extrabold uppercase bg-amber-400 text-slate-950 animate-pulse">
                  Live Dispatch
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Distance: <span className="text-white font-bold">{targetMatch ? targetMatch.distanceKm : 24.5} km</span> • Route: NH-48 Expressway • Freight Rate: ₹15/km/ton
            </p>
          </div>
        </div>

        {/* Simulation Controls & Progress */}
        <div className="flex items-center space-x-2">
          {/* Progress bar */}
          <div className="w-28 sm:w-36 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
            <div
              className="bg-gradient-to-r from-emerald-400 to-amber-400 h-full transition-all duration-100"
              style={{ width: `${simProgress}%` }}
            />
          </div>
          <span className="font-mono text-[11px] text-emerald-300 font-bold min-w-[35px]">
            {Math.round(simProgress)}%
          </span>

          <button
            id="gmaps-sim-reset"
            type="button"
            onClick={() => {
              setIsSimulatingRoute(false);
              setSimProgress(0);
              setSimulatedTollReached(false);
            }}
            title="Reset Simulation"
            className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
