import React, { useState } from 'react';
import { GOVERNMENT_SCHEMES, SUSTAINABILITY_TERMS } from '../data/initialData';
import { Language, TRANSLATIONS } from '../utils/translations';
import {
  Award,
  BookOpen,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  Leaf,
  FileText,
  ExternalLink,
  Percent,
  Landmark,
  Calculator,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

interface SchemesDashboardProps {
  currentLang: Language;
}

export const SchemesDashboard: React.FC<SchemesDashboardProps> = ({ currentLang }) => {
  const [activeTab, setActiveTab] = useState<'schemes' | 'loans' | 'terms' | 'calculator'>('schemes');
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(GOVERNMENT_SCHEMES[0].id);

  // Subsidy Estimator Calculator State
  const [calcEquipment, setCalcEquipment] = useState<'baler' | 'shredder' | 'cbg' | 'briquette'>('baler');
  const [calcCost, setCalcCost] = useState<number>(1400000); // 14 Lakhs for automatic cane trash baler
  const [calcCategory, setCalcCategory] = useState<'general' | 'sc_st_women' | 'fpo_chc'>('fpo_chc');

  const calculateSubsidy = () => {
    let subsidyPct = 0.40;
    let maxCap = 600000;

    if (calcEquipment === 'baler') {
      if (calcCategory === 'sc_st_women') {
        subsidyPct = 0.50;
        maxCap = 700000;
      } else if (calcCategory === 'fpo_chc') {
        subsidyPct = 0.80;
        maxCap = 1200000;
      } else {
        subsidyPct = 0.40;
        maxCap = 550000;
      }
    } else if (calcEquipment === 'shredder') {
      if (calcCategory === 'sc_st_women') {
        subsidyPct = 0.50;
        maxCap = 120000;
      } else if (calcCategory === 'fpo_chc') {
        subsidyPct = 0.80;
        maxCap = 250000;
      } else {
        subsidyPct = 0.40;
        maxCap = 100000;
      }
    } else if (calcEquipment === 'cbg') {
      subsidyPct = 0.25;
      maxCap = 40000000; // 4 Crore CFA
    } else if (calcEquipment === 'briquette') {
      subsidyPct = 0.30;
      maxCap = 4500000; // 45 Lakh
    }

    const estimatedSubsidy = Math.min(calcCost * subsidyPct, maxCap);
    const farmerShare = calcCost - estimatedSubsidy;

    return {
      percentage: Math.round(subsidyPct * 100),
      estimatedSubsidy: Math.round(estimatedSubsidy),
      farmerShare: Math.round(farmerShare)
    };
  };

  const calcResult = calculateSubsidy();

  return (
    <div className="space-y-4 animate-fadeIn pb-12">
      {/* Hero Header */}
      <div className="bg-emerald-900 rounded-xl p-4 sm:p-5 text-white shadow-sm border border-emerald-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-md bg-emerald-800 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-1.5 border border-emerald-700">
              <Award className="w-3.5 h-3.5" />
              <span>Agri-Sustainability & Clean Energy Finance Portal</span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight uppercase">
              Government Schemes, Subsidies & Green Loans
            </h1>
            <p className="text-xs text-emerald-100 mt-0.5 max-w-2xl leading-relaxed">
              Explore central & state incentives (SATAT, PM-PRANAM, MahaDBT SMAM, AIF 3% subvention, MNRE Bioenergy) designed to valorize sugarcane residues and eliminate open-field burning.
            </p>
          </div>

          {/* Sub Navigation */}
          <div className="flex bg-emerald-950/70 p-1 rounded-lg border border-emerald-700 text-xs shrink-0">
            <button
              id="subtab-schemes"
              type="button"
              onClick={() => setActiveTab('schemes')}
              className={`px-3 py-1.5 rounded-md font-bold uppercase tracking-wider text-[11px] transition-all ${
                activeTab === 'schemes'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-emerald-200 hover:text-white'
              }`}
            >
              Schemes ({GOVERNMENT_SCHEMES.length})
            </button>
            <button
              id="subtab-loans"
              type="button"
              onClick={() => setActiveTab('loans')}
              className={`px-3 py-1.5 rounded-md font-bold uppercase tracking-wider text-[11px] transition-all ${
                activeTab === 'loans'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-emerald-200 hover:text-white'
              }`}
            >
              Green Loans
            </button>
            <button
              id="subtab-calculator"
              type="button"
              onClick={() => setActiveTab('calculator')}
              className={`px-3 py-1.5 rounded-md font-bold uppercase tracking-wider text-[11px] transition-all ${
                activeTab === 'calculator'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-emerald-200 hover:text-white'
              }`}
            >
              Subsidy Calculator
            </button>
            <button
              id="subtab-terms"
              type="button"
              onClick={() => setActiveTab('terms')}
              className={`px-3 py-1.5 rounded-md font-bold uppercase tracking-wider text-[11px] transition-all ${
                activeTab === 'terms'
                  ? 'bg-white text-emerald-900 shadow-sm'
                  : 'text-emerald-200 hover:text-white'
              }`}
            >
              Agri Terms ({SUSTAINABILITY_TERMS.length})
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: GOVERNMENT SCHEMES & SUBSIDIES */}
      {activeTab === 'schemes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {GOVERNMENT_SCHEMES.map((scheme) => (
            <div
              key={scheme.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-200">
                    {scheme.shortTag}
                  </span>
                  <Award className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                </div>

                <h3 className="font-bold text-slate-900 text-sm leading-snug mb-0.5">
                  {scheme.title}
                </h3>
                <div className="text-[10px] font-semibold uppercase text-slate-400 mb-2">
                  Authority: {scheme.agency}
                </div>

                {/* Financial highlight box */}
                <div className="p-2.5 bg-emerald-50/80 rounded-lg border border-emerald-200 mb-2.5">
                  <div className="text-[9px] font-bold text-emerald-800 uppercase tracking-wider">
                    Financial Assistance / Grant
                  </div>
                  <div className="text-xs font-bold text-emerald-950 mt-0.5 leading-snug">
                    {scheme.financialAssistance}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
                  {scheme.description}
                </p>

                {/* Key Benefits List */}
                <div className="space-y-1 mb-2.5">
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                    Key Highlights & Eligibility:
                  </div>
                  {scheme.keyBenefits.map((kb, idx) => (
                    <div key={idx} className="flex items-start space-x-1.5 text-[11px] text-slate-700">
                      <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{kb}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[10px] font-medium text-slate-500">
                  Target: {scheme.targetWaste.split(',')[0]}
                </span>
                <button
                  id={`apply-scheme-${scheme.id}`}
                  type="button"
                  onClick={() => alert(`Application checklist for ${scheme.title}: You will need 7/12 land extract, Aadhaar, Bank passbook, and GST/FPO registration for subsidy claims via MahaDBT / National Bioenergy Portal.`)}
                  className="px-2.5 py-1 bg-emerald-800 hover:bg-emerald-900 text-white rounded text-[11px] font-bold uppercase tracking-wider transition-colors flex items-center space-x-1"
                >
                  <span>Checklist</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: GREEN LOANS & PRIORITY SECTOR LENDING */}
      {activeTab === 'loans' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-2.5">
                <Landmark className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">NABARD Agriculture Infrastructure Fund</h3>
              <p className="text-xs text-slate-600 mt-1 mb-2.5">
                3% annual interest subvention for 7 years on term loans up to ₹2 Crores. Covers automated cane trash balers, shredders, and farm-gate aggregation sheds.
              </p>
              <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 p-2 rounded-md border border-emerald-100">
                Effective Interest Rate: ~5.5% - 6.5%
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-2.5">
                <Leaf className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">SBI Green Energy & Bio-CBG Loan</h3>
              <p className="text-xs text-slate-600 mt-1 mb-2.5">
                Concessional project financing under SATAT scheme for commercial Compressed Bio-Gas (CBG) units using press mud, spent wash, and bagasse feedstocks.
              </p>
              <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 p-2 rounded-md border border-emerald-100">
                Debt-to-Equity Ratio: Up to 75:25
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold mb-2.5">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">CGTMSE Collateral-Free Guarantee</h3>
              <p className="text-xs text-slate-600 mt-1 mb-2.5">
                Government credit guarantee scheme that waives third-party collateral requirements for FPOs and custom hiring centers buying sugarcane mechanization equipment.
              </p>
              <div className="text-[11px] font-bold text-emerald-800 bg-emerald-50 p-2 rounded-md border border-emerald-100">
                Zero Collateral up to ₹2 Crores
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SUBSIDY ESTIMATOR CALCULATOR */}
      {activeTab === 'calculator' && (
        <div className="max-w-2xl mx-auto bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <div className="flex items-center space-x-3 mb-4 border-b border-slate-100 pb-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                MahaDBT & Central Scheme Subsidy Calculator
              </h2>
              <p className="text-[11px] text-slate-500">
                Estimate government subsidy and net farmer investment for biomass equipment
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                Machinery / Clean Tech Equipment
              </label>
              <select
                id="calc-equipment-select"
                value={calcEquipment}
                onChange={(e) => {
                  const val = e.target.value as any;
                  setCalcEquipment(val);
                  if (val === 'baler') setCalcCost(1400000);
                  if (val === 'shredder') setCalcCost(250000);
                  if (val === 'cbg') setCalcCost(150000000);
                  if (val === 'briquette') setCalcCost(20000000);
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                <option value="baler">Automatic Cane Trash Baler (Square/Round Bales)</option>
                <option value="shredder">Tractor-Mounted In-Field Trash Shredder / Slasher</option>
                <option value="briquette">Biomass Briquetting / Pelletizing Plant (MNRE CFA)</option>
                <option value="cbg">Compressed Bio-Gas (CBG) Unit under SATAT</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                  Beneficiary Category
                </label>
                <select
                  id="calc-category-select"
                  value={calcCategory}
                  onChange={(e) => setCalcCategory(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="fpo_chc">FPO / Custom Hiring Centre (Up to 80% Subsidy)</option>
                  <option value="sc_st_women">SC / ST / Women / Small Farmers (50% Subsidy)</option>
                  <option value="general">General Category Individual Farmer (40% Subsidy)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-1">
                  Equipment Benchmark Cost (₹)
                </label>
                <input
                  id="calc-cost-input"
                  type="number"
                  step="10000"
                  value={calcCost}
                  onChange={(e) => setCalcCost(Math.max(10000, Number(e.target.value)))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Calculated Breakdown Card */}
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 shadow-sm mt-3">
              <div className="flex items-center justify-between pb-2.5 border-b border-emerald-200">
                <span className="text-[10px] font-bold text-emerald-950 uppercase tracking-wider">
                  Applicable Subsidy Percentage
                </span>
                <span className="text-base font-black text-emerald-800">
                  {calcResult.percentage}%
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-2.5">
                <div className="p-2.5 bg-white rounded-lg border border-emerald-200">
                  <div className="text-[9px] uppercase font-bold text-slate-400">
                    Direct Govt Grant (DBT)
                  </div>
                  <div className="text-sm font-black text-emerald-700 mt-0.5">
                    ₹{calcResult.estimatedSubsidy.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="p-2.5 bg-white rounded-lg border border-emerald-200">
                  <div className="text-[9px] uppercase font-bold text-slate-400">
                    Net Farmer / Unit Share
                  </div>
                  <div className="text-sm font-black text-slate-900 mt-0.5">
                    ₹{calcResult.farmerShare.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div className="mt-2.5 text-[11px] text-emerald-900 bg-white/80 p-2 rounded-md border border-emerald-200 flex items-start space-x-1.5">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  Eligible for 3% interest subvention under AIF scheme for the farmer share amount. Applications processed through MahaDBT / Agriculture Department portal.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: AGRI SUSTAINABILITY GLOSSARY & TERMS */}
      {activeTab === 'terms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SUSTAINABILITY_TERMS.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm hover:border-emerald-400 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-2 text-emerald-800 mb-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm">{item.term}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.definition}</p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Impact Metric</span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[10px]">
                  {item.factor}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
