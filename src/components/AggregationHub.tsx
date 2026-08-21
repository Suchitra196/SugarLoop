import React, { useState } from 'react';
import { FarmerEntry, WasteType } from '../types';
import { calculateHaversineDistance } from '../utils/matchingEngine';
import { Language, TRANSLATIONS } from '../utils/translations';
import {
  Users,
  Layers,
  MapPin,
  TrendingUp,
  Truck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface AggregationHubProps {
  currentLang: Language;
  allFarmers: FarmerEntry[];
}

export const AggregationHub: React.FC<AggregationHubProps> = ({
  currentLang,
  allFarmers
}) => {
  const [selectedWasteType, setSelectedWasteType] = useState<WasteType>('Bagasse');

  // Find clusters of farmers within 10km having the same waste type
  const clusters: Array<{
    centerFarmer: FarmerEntry;
    nearbyFarmers: FarmerEntry[];
    totalQuantity: number;
    combinedFarmersCount: number;
  }> = [];

  const eligibleFarmers = allFarmers.filter((f) => f.wasteType === selectedWasteType);

  eligibleFarmers.forEach((farmer) => {
    const nearby = eligibleFarmers.filter((other) => {
      if (other.id === farmer.id) return false;
      const d = calculateHaversineDistance(
        farmer.location.lat,
        farmer.location.lng,
        other.location.lat,
        other.location.lng
      );
      return d <= 10;
    });

    if (nearby.length > 0) {
      const totalTons = farmer.quantityTons + nearby.reduce((acc, f) => acc + f.quantityTons, 0);
      clusters.push({
        centerFarmer: farmer,
        nearbyFarmers: nearby,
        totalQuantity: totalTons,
        combinedFarmersCount: nearby.length + 1
      });
    }
  });

  return (
    <div className="space-y-4 animate-fadeIn pb-12">
      {/* Banner */}
      <div className="bg-emerald-900 rounded-xl p-4 sm:p-5 text-white shadow-sm border border-emerald-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-md bg-emerald-800 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-1.5 border border-emerald-700">
              <Users className="w-3.5 h-3.5" />
              <span>Community Micro-Clusters & FPO Pooling (10km Radius)</span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight uppercase">
              Sugarcane Biomass Aggregation Hub
            </h1>
            <p className="text-xs text-emerald-100 mt-0.5 max-w-2xl leading-relaxed">
              Smallholder farmers with small quantities (5-15 tons) can pool their harvest residue with nearby neighbors to satisfy factory minimum batches (20-30 tons), unlocking higher off-take rates and sharing transport trucks.
            </p>
          </div>

          {/* Waste Filter Selector */}
          <div className="bg-emerald-950/70 p-2.5 rounded-lg border border-emerald-700 text-xs shrink-0">
            <label className="block text-[10px] font-bold text-emerald-300 uppercase tracking-wider mb-1">
              Select Waste Stream to Pool:
            </label>
            <select
              id="aggregation-waste-select"
              value={selectedWasteType}
              onChange={(e) => setSelectedWasteType(e.target.value as WasteType)}
              className="bg-white text-emerald-950 font-bold border border-emerald-300 rounded-md px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Bagasse">Bagasse</option>
              <option value="Field Residue (Trash / Tops / Leaves)">Field Residue</option>
              <option value="Press Mud">Press Mud</option>
              <option value="Molasses / Spent Wash">Molasses / Spent Wash</option>
            </select>
          </div>
        </div>
      </div>

      {/* Aggregation Value Formula Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-sm flex items-start space-x-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0">
            1
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Satisfy Factory Minimums</h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Factories often reject loads under 15-25 tons. Aggregating 2-3 farmers effortlessly clears Step 2 quantity checks.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-sm flex items-start space-x-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0">
            2
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Cut Freight Costs by 35%</h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Consolidating multiple farmer loads into one full 20-30t heavy tipper truck replaces inefficient single-trolley trips.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-3.5 border border-slate-200 shadow-sm flex items-start space-x-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs shrink-0">
            3
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Eligible for FPO Carbon Credits</h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Voluntary carbon registries require minimum 500+ ton aggregations for certified third-party monitoring.
            </p>
          </div>
        </div>
      </div>

      {/* Identified Active Clusters */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center space-x-2">
            <Layers className="w-4 h-4 text-emerald-800" />
            <span>Identified 10km Biomass Pooling Clusters in Maharashtra</span>
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Matching {selectedWasteType}
          </span>
        </div>

        {clusters.length === 0 ? (
          <div className="bg-white rounded-xl p-6 text-center border border-slate-200 shadow-sm">
            <Users className="w-8 h-8 text-slate-400 mx-auto mb-1.5" />
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">No Multi-Farmer Clusters in 10km for {selectedWasteType}</h4>
            <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
              Current registered farmer entries for this waste type are located further apart. Try selecting another waste stream or adding a new farmer lot.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {clusters.map((cluster, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 border border-emerald-300 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 mb-1">
                      <Zap className="w-3 h-3 mr-1 text-emerald-700" />
                      10km Active Pooling Ring
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      {cluster.centerFarmer.location.taluka} Agro Cluster
                    </h3>
                    <p className="text-xs text-slate-500">
                      Center: {cluster.centerFarmer.location.name} ({cluster.centerFarmer.farmerName})
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-black text-emerald-800">
                      {cluster.totalQuantity} Tons
                    </div>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                      Pooled Volume
                    </div>
                  </div>
                </div>

                {/* Farmers list in cluster */}
                <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5">
                  <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                    Participating Farmers ({cluster.combinedFarmersCount}):
                  </div>

                  {/* Primary */}
                  <div className="p-2 bg-emerald-50/80 rounded-md flex items-center justify-between text-xs text-emerald-950">
                    <span className="font-bold">{cluster.centerFarmer.farmerName} (Lead)</span>
                    <span className="font-extrabold">{cluster.centerFarmer.quantityTons}t • {cluster.centerFarmer.availability}</span>
                  </div>

                  {/* Nearby */}
                  {cluster.nearbyFarmers.map((nf) => (
                    <div
                      key={nf.id}
                      className="p-2 bg-slate-50 rounded-md flex items-center justify-between text-xs text-slate-800"
                    >
                      <span className="font-medium">{nf.farmerName} ({nf.location.taluka})</span>
                      <span className="font-semibold text-slate-900">{nf.quantityTons}t • {nf.availability}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-slate-500 font-medium">
                    Shared Freight: ~₹13.5/km/t (Save 10%)
                  </span>
                  <button
                    id={`pool-group-btn-${idx}`}
                    type="button"
                    onClick={() => alert(`Combined pool created with ${cluster.combinedFarmersCount} farmers for ${cluster.totalQuantity} tons of ${selectedWasteType}. Direct dispatch to nearby plant prepared.`)}
                    className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-md text-xs font-bold uppercase tracking-wider shadow-sm transition-colors flex items-center space-x-1"
                  >
                    <span>Form Joint Pool</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
