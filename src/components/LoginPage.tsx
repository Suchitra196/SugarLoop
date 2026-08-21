import React, { useState } from 'react';
import { UserRole, UserProfile, WasteType, IndustryType } from '../types';
import { Language, TRANSLATIONS } from '../utils/translations';
import { MAHARASHTRA_LOCATIONS } from '../data/initialData';
import {
  Tractor,
  Factory,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Globe2,
  Leaf,
  Layers,
  Truck,
  DollarSign,
  Award,
  Zap,
  Building2,
  UserCheck,
  ChevronRight
} from 'lucide-react';

interface LoginPageProps {
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
  onLogin: (user: UserProfile) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  currentLang,
  setCurrentLang,
  onLogin
}) => {
  const t = TRANSLATIONS[currentLang];
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');
  const [loginMode, setLoginMode] = useState<'demo' | 'custom'>('demo');

  // Custom Farmer Form State
  const [farmerName, setFarmerName] = useState<string>('Balasaheb Patil');
  const [farmerPhone, setFarmerPhone] = useState<string>('+91 98220 12345');
  const [farmerDistrict, setFarmerDistrict] = useState<string>('Kolhapur');
  const [farmerTaluka, setFarmerTaluka] = useState<string>('Karveer');
  const [farmerWasteType, setFarmerWasteType] = useState<WasteType>('Bagasse');
  const [farmerQuantity, setFarmerQuantity] = useState<number>(45);

  // Custom Industry Form State
  const [industryName, setIndustryName] = useState<string>('KisanBio Green Fuels CBG');
  const [industryRepName, setIndustryRepName] = useState<string>('Sunil Shinde (GM Operations)');
  const [industryPhone, setIndustryPhone] = useState<string>('+91 231 268 4000');
  const [industryDistrict, setIndustryDistrict] = useState<string>('Sangli');
  const [industryType, setIndustryType] = useState<IndustryType>('Biogas-BioCNG Plant');
  const [industryCapacity, setIndustryCapacity] = useState<number>(120);

  const handleDemoLogin = (profileKey: 'farmer1' | 'farmer2' | 'industry1' | 'industry2') => {
    if (profileKey === 'farmer1') {
      onLogin({
        id: 'demo-farmer-1',
        name: 'Balasaheb Patil',
        role: 'farmer',
        phone: '+91 98220 12345',
        district: 'Kolhapur',
        taluka: 'Karveer',
        wasteTypeOrIndustryType: 'Bagasse',
        quantityOrCapacity: 45
      });
    } else if (profileKey === 'farmer2') {
      onLogin({
        id: 'demo-farmer-2',
        name: 'Ramesh Deshmukh',
        role: 'farmer',
        phone: '+91 98221 54321',
        district: 'Satara',
        taluka: 'Karad',
        wasteTypeOrIndustryType: 'Field Residue (Trash / Tops / Leaves)',
        quantityOrCapacity: 28
      });
    } else if (profileKey === 'industry1') {
      onLogin({
        id: 'demo-ind-1',
        name: 'Sunil Shinde (KisanBio CBG)',
        role: 'industry',
        phone: '+91 231 268 4000',
        district: 'Sangli',
        organization: 'KisanBio Green Fuels CBG',
        wasteTypeOrIndustryType: 'Biogas-BioCNG Plant',
        quantityOrCapacity: 120
      });
    } else if (profileKey === 'industry2') {
      onLogin({
        id: 'demo-ind-2',
        name: 'Anand Kulkarni (Sahyadri Sugar)',
        role: 'industry',
        phone: '+91 231 254 9900',
        district: 'Kolhapur',
        organization: 'Sahyadri Sugar & Cogeneration Mill',
        wasteTypeOrIndustryType: 'Cogeneration Plant',
        quantityOrCapacity: 250
      });
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole === 'farmer') {
      onLogin({
        id: `user-farmer-${Date.now()}`,
        name: farmerName.trim() || 'Sugarcane Farmer',
        role: 'farmer',
        phone: farmerPhone.trim() || '+91 98000 00000',
        district: farmerDistrict,
        taluka: farmerTaluka,
        wasteTypeOrIndustryType: farmerWasteType,
        quantityOrCapacity: Number(farmerQuantity) || 25
      });
    } else {
      onLogin({
        id: `user-industry-${Date.now()}`,
        name: industryRepName.trim() || 'Facility Manager',
        role: 'industry',
        phone: industryPhone.trim() || '+91 231 000 0000',
        district: industryDistrict,
        organization: industryName.trim() || 'Bioenergy Plant',
        wasteTypeOrIndustryType: industryType,
        quantityOrCapacity: Number(industryCapacity) || 100
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#062c1e] via-[#093a28] to-[#041a12] text-white flex flex-col justify-between selection:bg-emerald-400 selection:text-emerald-950 font-sans">
      {/* Top Header Bar with Language Switcher */}
      <header className="border-b border-emerald-800/60 bg-emerald-950/40 backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-400 text-emerald-950 flex items-center justify-center font-black shadow-md">
            <Leaf className="w-5 h-5 text-emerald-950" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-base sm:text-lg font-black tracking-tight uppercase text-white">
                Sugar<span className="text-emerald-300">Loop</span>
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-emerald-800/80 text-emerald-300 border border-emerald-700">
                DSS Portal
              </span>
            </div>
            <p className="text-[10px] text-emerald-300/80 hidden sm:block">
              Sugarcane Biomass Circular Bioeconomy & Matching Engine
            </p>
          </div>
        </div>

        {/* Language Selector */}
        <div className="flex items-center space-x-2 bg-emerald-900/80 p-1 rounded-lg border border-emerald-700/80">
          <Globe2 className="w-4 h-4 text-emerald-300 ml-1.5 shrink-0" />
          {(['en', 'mr', 'hi'] as Language[]).map((lang) => (
            <button
              key={lang}
              id={`login-lang-btn-${lang}`}
              type="button"
              onClick={() => setCurrentLang(lang)}
              className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                currentLang === lang
                  ? 'bg-emerald-400 text-emerald-950 shadow-sm'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800'
              }`}
            >
              {lang === 'en' ? 'English' : lang === 'mr' ? 'मराठी' : 'हिंदी'}
            </button>
          ))}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col justify-center">
        {/* Hero Title & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-8 space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-800/60 text-emerald-300 border border-emerald-600/50 text-xs font-bold uppercase tracking-wider mb-1 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{t.loginWelcomeBadge}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.loginTitle}
          </h1>
          <p className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed max-w-2xl mx-auto">
            {t.loginSubtitle}
          </p>
        </div>

        {/* Role Chooser Cards */}
        <div className="mb-8">
          <div className="text-center mb-4">
            <h2 className="text-base sm:text-lg font-bold text-white uppercase tracking-wider">
              {t.chooseRoleTitle}
            </h2>
            <p className="text-xs text-emerald-300/80">
              {t.chooseRoleSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* ROLE 1: FARMER */}
            <div
              id="select-farmer-role-card"
              onClick={() => setSelectedRole('farmer')}
              className={`cursor-pointer rounded-2xl p-5 sm:p-6 transition-all relative border-2 ${
                selectedRole === 'farmer'
                  ? 'bg-gradient-to-br from-emerald-900/90 via-emerald-900/60 to-emerald-950 border-emerald-400 shadow-xl shadow-emerald-950/50 ring-2 ring-emerald-400/40'
                  : 'bg-emerald-950/40 border-emerald-800/80 hover:border-emerald-700 hover:bg-emerald-950/60 opacity-80'
              }`}
            >
              {selectedRole === 'farmer' && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-emerald-400 text-emerald-950 flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-4 h-4 font-bold" />
                </div>
              )}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center shrink-0">
                  <Tractor className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
                    <span>{t.farmerRoleTitle}</span>
                  </h3>
                  <p className="text-xs text-emerald-200/80 leading-relaxed">
                    {t.farmerRoleDesc}
                  </p>
                  <div className="pt-2 space-y-1 text-[11px] text-emerald-300">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-amber-400 font-bold">✓</span>
                      <span>{t.farmerRoleFeature1}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-amber-400 font-bold">✓</span>
                      <span>{t.farmerRoleFeature2}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ROLE 2: INDUSTRY */}
            <div
              id="select-industry-role-card"
              onClick={() => setSelectedRole('industry')}
              className={`cursor-pointer rounded-2xl p-5 sm:p-6 transition-all relative border-2 ${
                selectedRole === 'industry'
                  ? 'bg-gradient-to-br from-emerald-900/90 via-emerald-900/60 to-emerald-950 border-amber-400 shadow-xl shadow-emerald-950/50 ring-2 ring-amber-400/40'
                  : 'bg-emerald-950/40 border-emerald-800/80 hover:border-emerald-700 hover:bg-emerald-950/60 opacity-80'
              }`}
            >
              {selectedRole === 'industry' && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-4 h-4 font-bold" />
                </div>
              )}
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-amber-400/20 border border-amber-400/30 text-amber-300 flex items-center justify-center shrink-0">
                  <Factory className="w-6 h-6" />
                </div>
                <div className="space-y-1.5 flex-1">
                  <h3 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
                    <span>{t.industryRoleTitle}</span>
                  </h3>
                  <p className="text-xs text-emerald-200/80 leading-relaxed">
                    {t.industryRoleDesc}
                  </p>
                  <div className="pt-2 space-y-1 text-[11px] text-amber-200">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-amber-400 font-bold">✓</span>
                      <span>{t.industryRoleFeature1}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-amber-400 font-bold">✓</span>
                      <span>{t.industryRoleFeature2}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Login Mode Switcher (Demo 1-Click vs Custom) */}
        <div className="bg-emerald-950/80 rounded-2xl border border-emerald-800/80 p-5 sm:p-7 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-emerald-800/80 pb-4 mb-5">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                {selectedRole === 'farmer' ? t.farmerRoleTitle : t.industryRoleTitle}
              </span>
            </div>
            <div className="flex bg-emerald-900/90 p-1 rounded-lg border border-emerald-700 text-xs">
              <button
                type="button"
                id="tab-demo-login"
                onClick={() => setLoginMode('demo')}
                className={`px-3 py-1 rounded font-bold transition-all ${
                  loginMode === 'demo'
                    ? 'bg-emerald-400 text-emerald-950 shadow-sm'
                    : 'text-emerald-300 hover:text-white'
                }`}
              >
                {t.quickDemoLoginTitle}
              </button>
              <button
                type="button"
                id="tab-custom-login"
                onClick={() => setLoginMode('custom')}
                className={`px-3 py-1 rounded font-bold transition-all ${
                  loginMode === 'custom'
                    ? 'bg-emerald-400 text-emerald-950 shadow-sm'
                    : 'text-emerald-300 hover:text-white'
                }`}
              >
                {t.customLoginTitle}
              </button>
            </div>
          </div>

          {/* DEMO 1-CLICK PROFILES */}
          {loginMode === 'demo' ? (
            <div className="space-y-4">
              <p className="text-xs text-emerald-200/90">
                Click any pre-configured profile below to immediately launch SugarLoop with realistic Maharashtra biomass parameters:
              </p>

              {selectedRole === 'farmer' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    id="demo-farmer-1-btn"
                    onClick={() => handleDemoLogin('farmer1')}
                    className="p-4 rounded-xl bg-emerald-900/60 hover:bg-emerald-800/80 border border-emerald-700/80 hover:border-emerald-400 text-left transition-all group flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-sm group-hover:text-emerald-300">
                          {t.demoFarmer1}
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-300/80">
                        Primary: 45t Fresh Bagasse • Karveer Taluka • Ready Now
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-emerald-800 text-emerald-300 group-hover:bg-emerald-400 group-hover:text-emerald-950 flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>

                  <button
                    type="button"
                    id="demo-farmer-2-btn"
                    onClick={() => handleDemoLogin('farmer2')}
                    className="p-4 rounded-xl bg-emerald-900/60 hover:bg-emerald-800/80 border border-emerald-700/80 hover:border-emerald-400 text-left transition-all group flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-sm group-hover:text-emerald-300">
                          {t.demoFarmer2}
                        </span>
                      </div>
                      <p className="text-[11px] text-emerald-300/80">
                        Primary: 28t Baled Trash • Karad Taluka • High Organic Content
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-emerald-800 text-emerald-300 group-hover:bg-emerald-400 group-hover:text-emerald-950 flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    id="demo-industry-1-btn"
                    onClick={() => handleDemoLogin('industry1')}
                    className="p-4 rounded-xl bg-emerald-900/60 hover:bg-emerald-800/80 border border-emerald-700/80 hover:border-amber-400 text-left transition-all group flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-sm group-hover:text-amber-300">
                          {t.demoIndustry1}
                        </span>
                      </div>
                      <p className="text-[11px] text-amber-200/80">
                        Bio-CNG / CBG Plant • Miraj Sourcing Zone • ₹2,300/t Off-take
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-emerald-800 text-amber-300 group-hover:bg-amber-400 group-hover:text-slate-950 flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>

                  <button
                    type="button"
                    id="demo-industry-2-btn"
                    onClick={() => handleDemoLogin('industry2')}
                    className="p-4 rounded-xl bg-emerald-900/60 hover:bg-emerald-800/80 border border-emerald-700/80 hover:border-amber-400 text-left transition-all group flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-white text-sm group-hover:text-amber-300">
                          {t.demoIndustry2}
                        </span>
                      </div>
                      <p className="text-[11px] text-amber-200/80">
                        Cogeneration Mill • 250 TPD Boiler • High Bagasse Demand
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-emerald-800 text-amber-300 group-hover:bg-amber-400 group-hover:text-slate-950 flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* CUSTOM REGISTRATION / LOGIN FORM */
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              {selectedRole === 'farmer' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
                      {t.fullNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={farmerName}
                      onChange={(e) => setFarmerName(e.target.value)}
                      placeholder="e.g. Balasaheb Patil"
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
                      {t.phoneLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={farmerPhone}
                      onChange={(e) => setFarmerPhone(e.target.value)}
                      placeholder="+91 98220 XXXXX"
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
                      {t.districtLabel}
                    </label>
                    <select
                      value={farmerDistrict}
                      onChange={(e) => setFarmerDistrict(e.target.value)}
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none font-medium"
                    >
                      <option value="Kolhapur">Kolhapur (कोल्हापूर)</option>
                      <option value="Satara">Satara (सातारा)</option>
                      <option value="Sangli">Sangli (सांगली)</option>
                      <option value="Pune">Pune (पुणे)</option>
                      <option value="Solapur">Solapur (सोलापूर)</option>
                      <option value="Ahmednagar">Ahmednagar (अहमदनगर)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
                      {t.talukaLabel}
                    </label>
                    <input
                      type="text"
                      value={farmerTaluka}
                      onChange={(e) => setFarmerTaluka(e.target.value)}
                      placeholder="e.g. Karveer, Shirol, Karad"
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
                      {t.wasteStreamLabel}
                    </label>
                    <select
                      value={farmerWasteType}
                      onChange={(e) => setFarmerWasteType(e.target.value as WasteType)}
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none font-medium"
                    >
                      <option value="Bagasse">Bagasse (बगॅस)</option>
                      <option value="Field Residue (Trash / Tops / Leaves)">Field Residue / Trash (पाचट)</option>
                      <option value="Press Mud">Press Mud / Filter Cake (मैली)</option>
                      <option value="Molasses / Spent Wash">Molasses (मळी)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-emerald-300 uppercase tracking-wider mb-1">
                      {t.quantityEstLabel}
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={farmerQuantity}
                      onChange={(e) => setFarmerQuantity(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none font-bold"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                      {t.organizationLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={industryName}
                      onChange={(e) => setIndustryName(e.target.value)}
                      placeholder="e.g. KisanBio Green Fuels CBG"
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                      {t.fullNameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={industryRepName}
                      onChange={(e) => setIndustryRepName(e.target.value)}
                      placeholder="e.g. Sunil Shinde (GM)"
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                      {t.industryTypeSelectLabel}
                    </label>
                    <select
                      value={industryType}
                      onChange={(e) => setIndustryType(e.target.value as IndustryType)}
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none font-medium"
                    >
                      <option value="Biogas-BioCNG Plant">Biogas / Bio-CNG (CBG) Plant</option>
                      <option value="Cogeneration Plant">Cogeneration Boiler / Power Plant</option>
                      <option value="Paper-Pulp Mill">Paper & Pulp Manufacturing Mill</option>
                      <option value="Particleboard Manufacturer">Particleboard / MDF Plant</option>
                      <option value="Packaging-Tableware Manufacturer">Eco-Tableware & Packaging</option>
                      <option value="Ethanol Distillery">Ethanol Distillery Unit</option>
                      <option value="Composting-Bio-fertilizer Unit">Composting & Bio-Fertilizer Unit</option>
                      <option value="Briquette-Pellet Manufacturer">Briquette & Pellet Manufacturer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                      {t.districtLabel}
                    </label>
                    <select
                      value={industryDistrict}
                      onChange={(e) => setIndustryDistrict(e.target.value)}
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none font-medium"
                    >
                      <option value="Sangli">Sangli (सांगली)</option>
                      <option value="Kolhapur">Kolhapur (कोल्हापूर)</option>
                      <option value="Satara">Satara (सातारा)</option>
                      <option value="Pune">Pune (पुणे)</option>
                      <option value="Solapur">Solapur (सोलापूर)</option>
                      <option value="Ahmednagar">Ahmednagar (अहमदनगर)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                      {t.capacityPerDayLabel}
                    </label>
                    <input
                      type="number"
                      min={10}
                      value={industryCapacity}
                      onChange={(e) => setIndustryCapacity(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-amber-300 uppercase tracking-wider mb-1">
                      {t.phoneLabel}
                    </label>
                    <input
                      type="text"
                      required
                      value={industryPhone}
                      onChange={(e) => setIndustryPhone(e.target.value)}
                      placeholder="+91 231 268 4000"
                      className="w-full px-3 py-2 bg-emerald-900/60 border border-emerald-700 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div className="pt-3">
                <button
                  type="submit"
                  id="custom-login-submit-btn"
                  className={`w-full py-3 rounded-xl font-extrabold text-sm uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-lg ${
                    selectedRole === 'farmer'
                      ? 'bg-emerald-400 hover:bg-emerald-300 text-emerald-950 shadow-emerald-950/50'
                      : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-950/50'
                  }`}
                >
                  <span>{t.enterPortalBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Feature Badges */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
          <div className="p-3 bg-emerald-950/40 rounded-xl border border-emerald-800/60">
            <div className="w-6 h-6 rounded-md bg-amber-400/20 text-amber-300 flex items-center justify-center mx-auto mb-1.5 font-black text-[10px]">
              M3
            </div>
            <span className="font-bold text-xs text-white block">BAAI/bge-m3</span>
            <span className="text-[10px] text-emerald-300/80">Neural Vector Search</span>
          </div>

          <div className="p-3 bg-emerald-950/40 rounded-xl border border-emerald-800/60">
            <div className="w-6 h-6 rounded-md bg-emerald-400/20 text-emerald-300 flex items-center justify-center mx-auto mb-1.5 font-bold text-xs">
              <Truck className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-xs text-white block">GIS Corridor Engine</span>
            <span className="text-[10px] text-emerald-300/80">₹15/km/ton Hauling Model</span>
          </div>

          <div className="p-3 bg-emerald-950/40 rounded-xl border border-emerald-800/60">
            <div className="w-6 h-6 rounded-md bg-emerald-400/20 text-emerald-300 flex items-center justify-center mx-auto mb-1.5 font-bold text-xs">
              <Award className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-xs text-white block">SATAT & PM-PRANAM</span>
            <span className="text-[10px] text-emerald-300/80">Govt Subsidies & Loans</span>
          </div>

          <div className="p-3 bg-emerald-950/40 rounded-xl border border-emerald-800/60">
            <div className="w-6 h-6 rounded-md bg-emerald-400/20 text-emerald-300 flex items-center justify-center mx-auto mb-1.5 font-bold text-xs">
              <Leaf className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-xs text-white block">Carbon Offsets</span>
            <span className="text-[10px] text-emerald-300/80">Zero Open Burning</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-900/80 py-4 px-4 text-center text-[11px] text-emerald-300/70">
        <p>{t.loginTrustBadge}</p>
      </footer>
    </div>
  );
};
