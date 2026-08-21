import React, { useState } from 'react';
import { UserRole, UserProfile } from '../types';
import { Language, TRANSLATIONS } from '../utils/translations';
import { AuthModal } from './AuthModal';
import {
  Leaf,
  Tractor,
  Factory,
  Globe2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  Flame,
  CheckCircle,
  Truck,
  FileText,
  BadgeIndianRupee,
  Layers,
  ChevronRight
} from 'lucide-react';

interface LandingPageProps {
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
  onLogin: (user: UserProfile) => void;
  onViewSchemesPreview?: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  currentLang,
  setCurrentLang,
  onLogin
}) => {
  const t = TRANSLATIONS[currentLang];
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [modalInitialRole, setModalInitialRole] = useState<UserRole>('farmer');

  const openAuth = (role: UserRole) => {
    setModalInitialRole(role);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#071d13] text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#071d13]/90 backdrop-blur-md border-b border-emerald-900/60 px-4 sm:px-8 py-3.5 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center shadow-inner">
              <Leaf className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex items-baseline">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Sugar<span className="text-[#e49e23]">Loop</span>
              </span>
            </div>
          </div>

          {/* Nav Links + Controls */}
          <div className="flex items-center space-x-3 sm:space-x-6">
            <nav className="hidden md:flex items-center space-x-6 text-xs sm:text-sm font-medium text-emerald-100/90">
              <a href="#how-it-works" className="hover:text-amber-300 transition-colors">
                {t.navHowItWorks}
              </a>
              <a href="#waste-types" className="hover:text-amber-300 transition-colors">
                {t.navWasteTypes}
              </a>
              <a href="#gov-schemes" className="hover:text-amber-300 transition-colors">
                {t.navGovSchemes}
              </a>
            </nav>

            {/* Language Switcher */}
            <div className="flex items-center space-x-1 bg-emerald-950/80 px-2 py-1 rounded-lg border border-emerald-800/80 text-xs">
              <Globe2 className="w-3.5 h-3.5 text-emerald-400" />
              <select
                aria-label="Select Language"
                value={currentLang}
                onChange={(e) => setCurrentLang(e.target.value as Language)}
                className="bg-transparent text-emerald-200 text-xs font-semibold focus:outline-none cursor-pointer"
              >
                <option value="en" className="bg-emerald-950 text-white">EN</option>
                <option value="mr" className="bg-emerald-950 text-white">मराठी</option>
                <option value="hi" className="bg-emerald-950 text-white">हिंदी</option>
              </select>
            </div>

            {/* Sign In Button */}
            <button
              type="button"
              id="landing-signin-btn"
              onClick={() => openAuth('farmer')}
              className="bg-[#137a44] hover:bg-[#0f6437] text-white px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-extrabold shadow-md shadow-emerald-950/50 hover:shadow-emerald-700/30 transition-all border border-emerald-500/30"
            >
              {t.navSignIn}
            </button>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-8 border-b border-emerald-900/50">
        {/* Background lush green overlay and subtle lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(19,122,68,0.25),transparent_60%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#071d13,#04140d)] pointer-events-none opacity-95" />

        {/* Ambient grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#09332215_1px,transparent_1px),linear-gradient(to_bottom,#09332215_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Hero Copy & Main CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Smart Biomass Matching Tag */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-900/60 border border-emerald-700/50 text-amber-300 text-xs font-semibold backdrop-blur-sm shadow-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>{t.heroBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
              {t.heroTitle1}{' '}
              <span className="text-[#e49e23] sm:text-[#f59e0b] drop-shadow-sm">
                {t.heroTitleHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-emerald-100/80 leading-relaxed max-w-2xl">
              {t.heroSubtitle}
            </p>

            {/* Primary Action Cards / Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              {/* Farmer Button */}
              <button
                type="button"
                id="hero-farmer-cta-btn"
                onClick={() => openAuth('farmer')}
                className="group relative flex items-center justify-center space-x-3 px-6 sm:px-8 py-4 rounded-xl bg-[#e68c00] hover:bg-[#d47f00] text-slate-950 font-black text-sm sm:text-base shadow-xl shadow-amber-950/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span className="text-xl">🌾</span>
                <span className="text-white font-extrabold">{t.heroBtnFarmer}</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Industry Button */}
              <button
                type="button"
                id="hero-industry-cta-btn"
                onClick={() => openAuth('industry')}
                className="group flex items-center justify-center space-x-3 px-6 sm:px-8 py-4 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-600/60 text-white font-bold text-sm sm:text-base backdrop-blur-sm shadow-xl shadow-emerald-950/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <span className="text-xl">🏭</span>
                <span className="text-emerald-100 font-extrabold">{t.heroBtnIndustry}</span>
                <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Micro proof badges */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-emerald-300/80 pt-3">
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>50km Optimized Radius</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>₹15/km/ton Hauling Model</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <span>SATAT & PM-PRANAM Ready</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Match Floating Card Preview (matching Figma screenshot) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div
              onClick={() => openAuth('farmer')}
              className="w-full max-w-md bg-gradient-to-b from-[#133c2a]/95 to-[#0e2a1d]/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-emerald-600/50 shadow-2xl shadow-emerald-950/80 cursor-pointer hover:border-amber-400/60 transition-all hover:scale-[1.02] group"
            >
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-emerald-800/60">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <Leaf className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                    {t.heroLiveMatchTitle}
                  </span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              </div>

              {/* Biomass Spec */}
              <div className="py-4">
                <h3 className="text-lg sm:text-xl font-black text-white">
                  {t.heroLiveMatchSample}
                </h3>
                <p className="text-xs text-emerald-300/80">
                  {t.heroLiveMatchLocation}
                </p>
              </div>

              {/* Matched Facilities List */}
              <div className="space-y-2.5 mb-5">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-xs font-medium text-emerald-100">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span>Cogen Plant · 12 km</span>
                  </div>
                  <span className="text-[11px] font-bold text-amber-300">₹2,200/t</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-xs font-medium text-emerald-100">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span>Ethanol Unit · 28 km</span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-300">₹2,400/t</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-800/60 text-xs font-medium text-emerald-100">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                    <span>Biogas Plant · 35 km</span>
                  </div>
                  <span className="text-[11px] font-bold text-sky-300">₹2,100/t</span>
                </div>
              </div>

              {/* Result Pill */}
              <div className="py-2.5 px-4 rounded-xl bg-emerald-800/60 border border-emerald-600/40 text-center flex items-center justify-between group-hover:bg-emerald-700/60 transition-colors">
                <span className="text-xs font-bold text-emerald-200">
                  {t.heroLiveMatchFound}
                </span>
                <ChevronRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: HOW IT WORKS */}
      <section id="how-it-works" className="py-16 px-4 sm:px-8 bg-[#05180f] border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t.howItWorksHeading}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-300/80">
              {t.howItWorksSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-emerald-950/50 border border-emerald-800/60 hover:border-amber-400/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 text-amber-400 flex items-center justify-center font-black">
                1
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t.step1Title}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-200/70 leading-relaxed">
                {t.step1Desc}
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-emerald-950/50 border border-emerald-800/60 hover:border-emerald-400/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center font-black">
                2
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t.step2Title}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-200/70 leading-relaxed">
                {t.step2Desc}
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-emerald-950/50 border border-emerald-800/60 hover:border-sky-400/50 transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-400 flex items-center justify-center font-black">
                3
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                {t.step3Title}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-200/70 leading-relaxed">
                {t.step3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WASTE STREAMS */}
      <section id="waste-types" className="py-16 px-4 sm:px-8 bg-[#071d13] border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t.wasteTypesHeading}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-300/80">
              {t.wasteTypesSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Bagasse */}
            <div className="p-5 rounded-2xl bg-gradient-to-b from-emerald-950/80 to-[#04140d] border border-emerald-800/70 hover:border-amber-400/60 transition-all space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-2xl">🎋</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  ₹2,200 - ₹2,600 / Ton
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                {t.wasteBagasseTitle}
              </h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed">
                {t.wasteBagasseDesc}
              </p>
            </div>

            {/* Trash */}
            <div className="p-5 rounded-2xl bg-gradient-to-b from-emerald-950/80 to-[#04140d] border border-emerald-800/70 hover:border-emerald-400/60 transition-all space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-2xl">🍂</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
                  ₹1,600 - ₹2,100 / Ton
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                {t.wasteTrashTitle}
              </h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed">
                {t.wasteTrashDesc}
              </p>
            </div>

            {/* Press Mud */}
            <div className="p-5 rounded-2xl bg-gradient-to-b from-emerald-950/80 to-[#04140d] border border-emerald-800/70 hover:border-emerald-400/60 transition-all space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-2xl">🌱</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
                  ₹900 - ₹1,400 / Ton
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                {t.wastePressMudTitle}
              </h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed">
                {t.wastePressMudDesc}
              </p>
            </div>

            {/* Molasses */}
            <div className="p-5 rounded-2xl bg-gradient-to-b from-emerald-950/80 to-[#04140d] border border-emerald-800/70 hover:border-amber-400/60 transition-all space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-2xl">🧪</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  ₹7,000 - ₹9,500 / Ton
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                {t.wasteMolassesTitle}
              </h3>
              <p className="text-xs text-emerald-200/70 leading-relaxed">
                {t.wasteMolassesDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: GOV SCHEMES BANNER */}
      <section id="gov-schemes" className="py-16 px-4 sm:px-8 bg-[#05180f]">
        <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-r from-[#093522] to-[#0d472e] p-6 sm:p-10 border border-emerald-600/50 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 text-xs font-bold">
              <BadgeIndianRupee className="w-3.5 h-3.5" />
              <span>SATAT & PM-PRANAM Green Subsidies</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              Unlock Up to 50-80% Machinery Subsidies & ₹46/kg CBG Tariff
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/80 max-w-2xl">
              Access central and state incentives including SMAM machinery subsidies, Agriculture Infrastructure Fund (AIF) 3% interest subventions, and verified carbon credit offsets.
            </p>
          </div>

          <div className="flex-shrink-0">
            <button
              type="button"
              onClick={() => openAuth('farmer')}
              className="px-6 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transition-all flex items-center space-x-2"
            >
              <span>Explore Schemes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#030e09] text-emerald-300/80 border-t border-emerald-950 py-8 px-4 sm:px-8 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-6 h-6 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Leaf className="w-3.5 h-3.5" />
            </div>
            <span className="font-extrabold text-white text-sm">
              Sugar<span className="text-[#e49e23]">Loop</span>
            </span>
            <span className="text-emerald-400/60">• Maharashtra Sugarcane Circular Bioeconomy</span>
          </div>

          <div className="flex items-center space-x-4 text-[11px] text-emerald-400/80">
            <span>Kolhapur • Sangli • Satara • Solapur • Pune</span>
            <span>•</span>
            <a href="mailto:support@sugarloop.in" className="hover:text-white underline">
              Contact Support
            </a>
          </div>
        </div>
      </footer>

      {/* Auth Modal (Sign In / Register) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialRole={modalInitialRole}
        currentLang={currentLang}
        onLoginSuccess={onLogin}
      />
    </div>
  );
};
