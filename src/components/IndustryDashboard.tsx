import React from 'react';
import {
  UserProfile,
  TransactionRecord,
  FarmerRatingReview,
  IndustryRequirement
} from '../types';
import { Language, TRANSLATIONS } from '../utils/translations';
import {
  Building2,
  ShieldCheck,
  Star,
  CheckCircle2,
  DollarSign,
  TrendingUp,
  Leaf,
  Scale,
  CreditCard,
  History,
  FileCheck
} from 'lucide-react';

interface IndustryDashboardProps {
  currentLang: Language;
  currentUser: UserProfile;
  requirements: IndustryRequirement[];
  transactions: TransactionRecord[];
  ratingsGiven: FarmerRatingReview[];
}

export const IndustryDashboard: React.FC<IndustryDashboardProps> = ({
  currentLang,
  currentUser,
  requirements,
  transactions,
  ratingsGiven
}) => {
  const t = TRANSLATIONS[currentLang];

  const totalBiomassProcured = transactions.reduce((acc, curr) => acc + curr.quantityTons, 0);
  const totalDisbursed = transactions.reduce((acc, curr) => acc + curr.grossPayout, 0);
  const totalCarbonAvoided = transactions.reduce(
    (acc, curr) => acc + (curr.carbonCreditsEarned?.totalTCO2e || 0),
    0
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Industry Profile Hero */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-900 rounded-2xl p-5 sm:p-7 text-white shadow-md border border-emerald-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center space-x-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-emerald-400 text-emerald-950 flex items-center justify-center font-black text-2xl sm:text-3xl shadow-inner shrink-0">
              <Building2 className="w-9 h-9" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Certified Industrial Off-taker</span>
                </span>
                <span className="text-xs text-emerald-300/80 font-mono">
                  SATAT / Bioenergy Unit: {currentUser.id || 'IND-CBG-4401'}
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {currentUser.name}
              </h1>
              <p className="text-xs sm:text-sm text-emerald-200 mt-0.5">
                {currentUser.wasteTypeOrIndustryType || 'Biogas-BioCNG Plant'} • {currentUser.district} Sugar Belt • Desk: {currentUser.phone}
              </p>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 bg-emerald-950/60 p-3 sm:p-4 rounded-xl border border-emerald-800/80">
            <div className="text-center">
              <div className="text-[10px] uppercase font-bold text-emerald-300/80 tracking-wider">Total Procured</div>
              <div className="text-base sm:text-lg font-black text-white mt-0.5">{totalBiomassProcured} Tons</div>
              <div className="text-[10px] text-emerald-400">Direct from farmers</div>
            </div>

            <div className="text-center border-l border-emerald-800/80 pl-2">
              <div className="text-[10px] uppercase font-bold text-emerald-300/80 tracking-wider">Payments Disbursed</div>
              <div className="text-base sm:text-lg font-black text-emerald-300 mt-0.5">₹{(totalDisbursed / 1000).toFixed(1)}k</div>
              <div className="text-[10px] text-emerald-400">100% on-time settlement</div>
            </div>

            <div className="text-center border-l border-emerald-800/80 pl-2 col-span-2 sm:col-span-1">
              <div className="text-[10px] uppercase font-bold text-emerald-300/80 tracking-wider">Carbon Mitigated</div>
              <div className="text-base sm:text-lg font-black text-emerald-300 mt-0.5">{totalCarbonAvoided.toFixed(1)} tCO2e</div>
              <div className="text-[10px] text-emerald-400">GHG baseline reduction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Procurement History Ledger */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight">
              Biomass Procurement & Payment Ledger
            </h3>
            <p className="text-xs text-slate-500">
              Audited record of completed deliveries, weighing receipts, and farmer disbursements
            </p>
          </div>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-900 font-bold rounded-lg text-xs">
            {transactions.length} Deliveries Settled
          </span>
        </div>

        <div className="space-y-3">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-900 text-sm">{tx.farmerName}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-100 text-emerald-900">
                    {tx.quantityTons}t {tx.wasteType}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  Invoice: <strong className="font-mono text-slate-700">{tx.id}</strong> • Date: {tx.date} • Mode: {tx.paymentMethod}
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Gross Disbursed</div>
                  <div className="font-black text-emerald-800 text-sm">₹{tx.grossPayout.toLocaleString('en-IN')}</div>
                </div>

                <div className="flex items-center space-x-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-lg text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Settled</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
