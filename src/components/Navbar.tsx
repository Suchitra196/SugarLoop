import React from 'react';
import { Sprout, Factory, Users, Award, Leaf, LogOut, User, ShieldCheck, History, LineChart } from 'lucide-react';
import { Language, TRANSLATIONS } from '../utils/translations';
import { UserProfile } from '../types';

export type NavActiveTab = 'farmer' | 'profile' | 'aggregation' | 'schemes' | 'industry' | 'industry-profile';

interface NavbarProps {
  activeTab: NavActiveTab;
  setActiveTab: (tab: NavActiveTab) => void;
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
  currentUser?: UserProfile | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  currentLang,
  setCurrentLang,
  currentUser,
  onLogout
}) => {
  const t = TRANSLATIONS[currentLang];
  const isFarmer = currentUser?.role === 'farmer';

  return (
    <header className="bg-emerald-900 text-white border-b border-emerald-800 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo & Title */}
          <div
            className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer"
            onClick={() => setActiveTab(isFarmer ? 'farmer' : 'industry')}
          >
            <div className="w-8 h-8 bg-emerald-400 rounded-lg flex items-center justify-center shadow-sm text-emerald-900 shrink-0">
              <Leaf className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-sm sm:text-base font-black tracking-tight text-white">
                  Sugar<span className="text-[#e49e23]">Loop</span>
                </h1>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-800 text-emerald-300 border border-emerald-700">
                  Circular Bioeconomy
                </span>
                <span className="hidden xl:inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  BAAI/bge-m3 AI
                </span>
              </div>
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* User Session Profile Badge */}
            {currentUser && (
              <div className="flex items-center space-x-2 bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-700 text-xs">
                <div className="w-6 h-6 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center font-bold text-xs">
                  {isFarmer ? '👨‍🌾' : '🏭'}
                </div>
                <div className="text-left">
                  <span className="font-bold text-white text-[11px] block leading-tight truncate max-w-[130px] sm:max-w-[170px]">
                    {currentUser.name}
                  </span>
                  <span className="text-[9px] text-emerald-300 uppercase font-semibold">
                    {isFarmer ? t.farmerRole : t.industryRole} • {currentUser.district}
                  </span>
                </div>

                {onLogout && (
                  <button
                    type="button"
                    id="logout-nav-btn"
                    onClick={onLogout}
                    title={t.logout}
                    className="ml-1 p-1 hover:bg-red-900/50 rounded text-red-300 hover:text-red-100 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Language Toggle */}
            <div className="flex bg-emerald-800 rounded-md p-0.5 text-xs font-medium border border-emerald-700">
              <button
                id="lang-en"
                type="button"
                onClick={() => setCurrentLang('en')}
                className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors ${
                  currentLang === 'en'
                    ? 'bg-white text-emerald-900 rounded shadow-sm font-bold'
                    : 'text-emerald-200 hover:bg-emerald-700 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                id="lang-mr"
                type="button"
                onClick={() => setCurrentLang('mr')}
                className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors ${
                  currentLang === 'mr'
                    ? 'bg-white text-emerald-900 rounded shadow-sm font-bold'
                    : 'text-emerald-200 hover:bg-emerald-700 hover:text-white'
                }`}
              >
                मराठी
              </button>
              <button
                id="lang-hi"
                type="button"
                onClick={() => setCurrentLang('hi')}
                className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors ${
                  currentLang === 'hi'
                    ? 'bg-white text-emerald-900 rounded shadow-sm font-bold'
                    : 'text-emerald-200 hover:bg-emerald-700 hover:text-white'
                }`}
              >
                हिंदी
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Bar — STRICTLY ROLE-BASED */}
        <div className="flex space-x-1 sm:space-x-2 overflow-x-auto pb-1.5 scrollbar-none border-t border-emerald-800/80 pt-1.5">
          {isFarmer ? (
            <>
              {/* FARMER TABS ONLY */}
              <button
                id="tab-farmer"
                type="button"
                onClick={() => setActiveTab('farmer')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === 'farmer'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/80 hover:text-white'
                }`}
              >
                <Sprout className="w-3.5 h-3.5" />
                <span>{t.farmerStockTab || 'Stock & AI Matches'}</span>
              </button>

              <button
                id="tab-farmer-profile"
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === 'profile'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/80 hover:text-white'
                }`}
              >
                <Leaf className="w-3.5 h-3.5" />
                <span>{t.farmerDashboardTab}</span>
              </button>

              <button
                id="tab-aggregation"
                type="button"
                onClick={() => setActiveTab('aggregation')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === 'aggregation'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/80 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{t.aggregationHub}</span>
              </button>

              <button
                id="tab-schemes"
                type="button"
                onClick={() => setActiveTab('schemes')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === 'schemes'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/80 hover:text-white'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>{t.govtSchemes}</span>
              </button>
            </>
          ) : (
            <>
              {/* INDUSTRY TABS ONLY */}
              <button
                id="tab-industry"
                type="button"
                onClick={() => setActiveTab('industry')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === 'industry'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/80 hover:text-white'
                }`}
              >
                <Factory className="w-3.5 h-3.5" />
                <span>{t.industrySourcingTab || 'Requirements & Sourcing'}</span>
              </button>

              <button
                id="tab-industry-profile"
                type="button"
                onClick={() => setActiveTab('industry-profile')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === 'industry-profile'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/80 hover:text-white'
                }`}
              >
                <LineChart className="w-3.5 h-3.5" />
                <span>{t.industryProfileTab || 'Procurement Dashboard'}</span>
              </button>

              <button
                id="tab-schemes"
                type="button"
                onClick={() => setActiveTab('schemes')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === 'schemes'
                    ? 'bg-white text-emerald-900 shadow-sm'
                    : 'text-emerald-100 hover:bg-emerald-800/80 hover:text-white'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>{t.govtSchemes}</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
