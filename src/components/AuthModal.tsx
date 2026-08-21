import React, { useState } from 'react';
import { UserRole, UserProfile, WasteType, IndustryType } from '../types';
import { Language, TRANSLATIONS } from '../utils/translations';
import {
  Tractor,
  Factory,
  X,
  ArrowRight,
  Sparkles,
  Phone,
  User,
  MapPin,
  Scale,
  Building2,
  CheckCircle2,
  Lock,
  ChevronRight
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: UserRole;
  currentLang: Language;
  onLoginSuccess: (user: UserProfile) => void;
  onExploreSchemes?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialRole = 'farmer',
  currentLang,
  onLoginSuccess
}) => {
  const t = TRANSLATIONS[currentLang];
  const [role, setRole] = useState<UserRole>(initialRole);
  const [authMode, setAuthMode] = useState<'signin' | 'register'>('signin');

  // Existing User Sign In fields
  const [signInName, setSignInName] = useState<string>('Balasaheb Patil');
  const [signInPhone, setSignInPhone] = useState<string>('+91 98220 12345');

  // New Farmer Registration fields
  const [regFarmerName, setRegFarmerName] = useState<string>('');
  const [regFarmerPhone, setRegFarmerPhone] = useState<string>('');
  const [regFarmerDistrict, setRegFarmerDistrict] = useState<string>('Kolhapur');
  const [regFarmerTaluka, setRegFarmerTaluka] = useState<string>('Karveer');
  const [regFarmerWasteType, setRegFarmerWasteType] = useState<WasteType>('Bagasse');
  const [regFarmerQuantity, setRegFarmerQuantity] = useState<number>(35);

  // New Industry Registration fields
  const [regIndustryName, setRegIndustryName] = useState<string>('');
  const [regIndustryRep, setRegIndustryRep] = useState<string>('');
  const [regIndustryPhone, setRegIndustryPhone] = useState<string>('');
  const [regIndustryDistrict, setRegIndustryDistrict] = useState<string>('Sangli');
  const [regIndustryTaluka, setRegIndustryTaluka] = useState<string>('Miraj');
  const [regIndustryType, setRegIndustryType] = useState<IndustryType>('Biogas-BioCNG Plant');
  const [regIndustryCapacity, setRegIndustryCapacity] = useState<number>(100);
  const [regIndustryPrice, setRegIndustryPrice] = useState<number>(2300);

  // Sync initial role when modal opens
  React.useEffect(() => {
    if (isOpen) {
      setRole(initialRole);
      if (initialRole === 'farmer') {
        setSignInName('Balasaheb Patil');
        setSignInPhone('+91 98220 12345');
      } else {
        setSignInName('KisanBio Green Fuels CBG');
        setSignInPhone('+91 231 268 4000');
      }
    }
  }, [isOpen, initialRole]);

  if (!isOpen) return null;

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === 'farmer') {
      setSignInName('Balasaheb Patil');
      setSignInPhone('+91 98220 12345');
    } else {
      setSignInName('KisanBio Green Fuels CBG');
      setSignInPhone('+91 231 268 4000');
    }
  };

  const handleQuickPrefill = (name: string, phone: string, district: string, wasteOrType?: string) => {
    setSignInName(name);
    setSignInPhone(phone);
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user: UserProfile = {
      id: `user-${role}-${Date.now()}`,
      name: signInName.trim() || (role === 'farmer' ? 'Balasaheb Patil' : 'KisanBio Green Fuels'),
      role,
      phone: signInPhone.trim() || '+91 98000 00000',
      district: role === 'farmer' ? 'Kolhapur' : 'Sangli',
      taluka: role === 'farmer' ? 'Karveer' : 'Miraj',
      wasteTypeOrIndustryType: role === 'farmer' ? 'Bagasse' : 'Biogas-BioCNG Plant',
      quantityOrCapacity: role === 'farmer' ? 45 : 120,
      organization: role === 'industry' ? signInName : undefined
    };
    onLoginSuccess(user);
    onClose();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role === 'farmer') {
      const newFarmerUser: UserProfile = {
        id: `farmer-${Date.now()}`,
        name: regFarmerName.trim() || 'Sugarcane Farmer',
        role: 'farmer',
        phone: regFarmerPhone.trim() || '+91 98220 00000',
        district: regFarmerDistrict,
        taluka: regFarmerTaluka.trim() || 'Karveer',
        wasteTypeOrIndustryType: regFarmerWasteType,
        quantityOrCapacity: Number(regFarmerQuantity) || 25
      };
      onLoginSuccess(newFarmerUser);
    } else {
      const newIndustryUser: UserProfile = {
        id: `industry-${Date.now()}`,
        name: regIndustryRep.trim() || regIndustryName.trim() || 'Plant Manager',
        organization: regIndustryName.trim() || 'Bioenergy Facility',
        role: 'industry',
        phone: regIndustryPhone.trim() || '+91 231 000 0000',
        district: regIndustryDistrict,
        taluka: regIndustryTaluka.trim() || 'Miraj',
        wasteTypeOrIndustryType: regIndustryType,
        quantityOrCapacity: Number(regIndustryCapacity) || 100
      };
      onLoginSuccess(newIndustryUser);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-xl bg-gradient-to-b from-[#0a3324] via-[#08281c] to-[#041710] text-white rounded-2xl shadow-2xl border border-emerald-600/40 p-5 sm:p-7 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-emerald-300 hover:text-white hover:bg-emerald-800/60 transition-colors"
          title="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center space-y-1 mb-5">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-emerald-800/80 text-emerald-300 border border-emerald-600/50 text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>{t.authModalTitle}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            {role === 'farmer' ? t.farmerRoleTitle : t.industryRoleTitle}
          </h2>
          <p className="text-xs text-emerald-200/80 max-w-md mx-auto">
            {t.authModalSubtitle}
          </p>
        </div>

        {/* Step 1: Category Selector (Farmer vs Industry) */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-emerald-950/80 rounded-xl border border-emerald-800/80 mb-5">
          <button
            type="button"
            id="auth-role-farmer-btn"
            onClick={() => handleRoleChange('farmer')}
            className={`flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg text-xs font-bold transition-all ${
              role === 'farmer'
                ? 'bg-amber-500 text-slate-950 shadow-md ring-1 ring-amber-300 font-extrabold'
                : 'text-emerald-200 hover:text-white hover:bg-emerald-900/60'
            }`}
          >
            <Tractor className="w-4 h-4" />
            <span>{t.heroBtnFarmer}</span>
          </button>

          <button
            type="button"
            id="auth-role-industry-btn"
            onClick={() => handleRoleChange('industry')}
            className={`flex items-center justify-center space-x-2 py-2.5 px-3 rounded-lg text-xs font-bold transition-all ${
              role === 'industry'
                ? 'bg-emerald-400 text-emerald-950 shadow-md ring-1 ring-emerald-300 font-extrabold'
                : 'text-emerald-200 hover:text-white hover:bg-emerald-900/60'
            }`}
          >
            <Factory className="w-4 h-4" />
            <span>{t.heroBtnIndustry}</span>
          </button>
        </div>

        {/* Step 2: Auth Mode Selector (Existing User / Sign In vs New User / Register) */}
        <div className="flex border-b border-emerald-800/80 pb-3 mb-5">
          <button
            type="button"
            id="auth-tab-signin"
            onClick={() => setAuthMode('signin')}
            className={`flex-1 pb-2 text-center text-xs font-bold uppercase tracking-wider transition-colors relative ${
              authMode === 'signin'
                ? 'text-white border-b-2 border-amber-400 font-extrabold'
                : 'text-emerald-300/70 hover:text-emerald-200'
            }`}
          >
            {t.existingUserTab}
          </button>
          <button
            type="button"
            id="auth-tab-register"
            onClick={() => setAuthMode('register')}
            className={`flex-1 pb-2 text-center text-xs font-bold uppercase tracking-wider transition-colors relative ${
              authMode === 'register'
                ? 'text-white border-b-2 border-emerald-400 font-extrabold'
                : 'text-emerald-300/70 hover:text-emerald-200'
            }`}
          >
            {t.newUserTab}
          </button>
        </div>

        {/* MODE A: EXISTING USER SIGN IN (NAME + PHONE) */}
        {authMode === 'signin' ? (
          <form onSubmit={handleSignInSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-emerald-200 uppercase tracking-wider mb-1.5">
                {role === 'farmer' ? t.farmerNameLabel : t.organizationLabel}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-emerald-400">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={signInName}
                  onChange={(e) => setSignInName(e.target.value)}
                  placeholder={role === 'farmer' ? 'e.g. Balasaheb Patil' : 'e.g. KisanBio Green Fuels CBG'}
                  className="w-full pl-9 pr-3 py-2.5 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-xl text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none placeholder-emerald-400/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-emerald-200 uppercase tracking-wider mb-1.5">
                {t.phoneLabel}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-emerald-400">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={signInPhone}
                  onChange={(e) => setSignInPhone(e.target.value)}
                  placeholder="+91 98220 XXXXX"
                  className="w-full pl-9 pr-3 py-2.5 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-xl text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none placeholder-emerald-400/50 font-mono"
                />
              </div>
            </div>

            {/* Quick Prefill helper chips */}
            <div className="pt-1">
              <span className="text-[11px] text-emerald-300/80 block mb-1.5 font-medium">
                {t.quickDemoHint}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {role === 'farmer' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleQuickPrefill('Balasaheb Patil', '+91 98220 12345', 'Kolhapur')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-[11px] text-emerald-200 border border-emerald-700/60 transition-colors"
                    >
                      Balasaheb Patil (Kolhapur)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickPrefill('Ramesh Deshmukh', '+91 98221 54321', 'Satara')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-[11px] text-emerald-200 border border-emerald-700/60 transition-colors"
                    >
                      Ramesh Deshmukh (Satara)
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handleQuickPrefill('KisanBio Green Fuels CBG', '+91 231 268 4000', 'Sangli')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-[11px] text-amber-200 border border-emerald-700/60 transition-colors"
                    >
                      KisanBio CBG (Sangli)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickPrefill('Sahyadri Sugar & Cogeneration', '+91 231 254 9900', 'Kolhapur')}
                      className="px-2.5 py-1 rounded-lg bg-emerald-900/60 hover:bg-emerald-800 text-[11px] text-amber-200 border border-emerald-700/60 transition-colors"
                    >
                      Sahyadri Sugar (Kolhapur)
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="pt-3">
              <button
                type="submit"
                id="auth-modal-signin-submit-btn"
                className={`w-full py-3 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-lg ${
                  role === 'farmer'
                    ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-950/40'
                    : 'bg-emerald-400 hover:bg-emerald-300 text-emerald-950 shadow-emerald-950/40'
                }`}
              >
                <span>{t.signInBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          /* MODE B: NEW USER REGISTRATION (ALL REQUIRED INFO) */
          <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
            {role === 'farmer' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.fullNameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={regFarmerName}
                    onChange={(e) => setRegFarmerName(e.target.value)}
                    placeholder="e.g. Tukaram Shinde"
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.phoneLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={regFarmerPhone}
                    onChange={(e) => setRegFarmerPhone(e.target.value)}
                    placeholder="+91 98220 XXXXX"
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.districtLabel} *
                  </label>
                  <select
                    value={regFarmerDistrict}
                    onChange={(e) => setRegFarmerDistrict(e.target.value)}
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  >
                    <option value="Kolhapur">Kolhapur (कोल्हापूर)</option>
                    <option value="Sangli">Sangli (सांगली)</option>
                    <option value="Satara">Satara (सातारा)</option>
                    <option value="Solapur">Solapur (सोलापूर)</option>
                    <option value="Pune">Pune (पुणे)</option>
                    <option value="Ahmednagar">Ahmednagar (अहमदनगर)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.talukaLabel}
                  </label>
                  <input
                    type="text"
                    value={regFarmerTaluka}
                    onChange={(e) => setRegFarmerTaluka(e.target.value)}
                    placeholder="e.g. Karveer, Shirol, Karad"
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.wasteStreamLabel}
                  </label>
                  <select
                    value={regFarmerWasteType}
                    onChange={(e) => setRegFarmerWasteType(e.target.value as WasteType)}
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none"
                  >
                    <option value="Bagasse">Bagasse (बगॅस)</option>
                    <option value="Field Residue (Trash / Tops / Leaves)">Field Residue / Trash (पाचट)</option>
                    <option value="Press Mud">Press Mud / Filter Cake (मैली)</option>
                    <option value="Molasses / Spent Wash">Molasses (मळी)</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.quantityEstLabel}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={regFarmerQuantity}
                    onChange={(e) => setRegFarmerQuantity(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-amber-400 focus:outline-none font-bold"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.organizationLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={regIndustryName}
                    onChange={(e) => setRegIndustryName(e.target.value)}
                    placeholder="e.g. Mahalakshmi Bio-Energy CBG Ltd"
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.contactPersonLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={regIndustryRep}
                    onChange={(e) => setRegIndustryRep(e.target.value)}
                    placeholder="e.g. Vijay Mane (GM Ops)"
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.facilityPhoneLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={regIndustryPhone}
                    onChange={(e) => setRegIndustryPhone(e.target.value)}
                    placeholder="+91 231 250 XXXX"
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.industryTypeSelectLabel}
                  </label>
                  <select
                    value={regIndustryType}
                    onChange={(e) => setRegIndustryType(e.target.value as IndustryType)}
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none"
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
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.districtLabel}
                  </label>
                  <select
                    value={regIndustryDistrict}
                    onChange={(e) => setRegIndustryDistrict(e.target.value)}
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                  >
                    <option value="Sangli">Sangli (सांगली)</option>
                    <option value="Kolhapur">Kolhapur (कोल्हापूर)</option>
                    <option value="Satara">Satara (सातारा)</option>
                    <option value="Solapur">Solapur (सोलापूर)</option>
                    <option value="Pune">Pune (पुणे)</option>
                    <option value="Ahmednagar">Ahmednagar (अहमदनगर)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.capacityPerDayLabel}
                  </label>
                  <input
                    type="number"
                    min={10}
                    value={regIndustryCapacity}
                    onChange={(e) => setRegIndustryCapacity(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-emerald-200 uppercase tracking-wider mb-1">
                    {t.offeredPriceLabel}
                  </label>
                  <input
                    type="number"
                    min={500}
                    value={regIndustryPrice}
                    onChange={(e) => setRegIndustryPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-emerald-950/70 border border-emerald-700/80 text-white rounded-lg text-xs focus:ring-2 focus:ring-emerald-400 focus:outline-none font-bold"
                  />
                </div>
              </div>
            )}

            <div className="pt-3">
              <button
                type="submit"
                id="auth-modal-register-submit-btn"
                className="w-full py-3 rounded-xl font-extrabold text-xs sm:text-sm uppercase tracking-wider bg-emerald-400 hover:bg-emerald-300 text-emerald-950 shadow-lg shadow-emerald-950/40 transition-all flex items-center justify-center space-x-2"
              >
                <span>{t.registerBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        <div className="mt-4 text-center">
          <p className="text-[10px] text-emerald-300/70">
            {t.termsNotice}
          </p>
        </div>
      </div>
    </div>
  );
};
