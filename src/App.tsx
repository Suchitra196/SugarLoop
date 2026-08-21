import React, { useState } from 'react';
import {
  FarmerEntry,
  IndustryFacility,
  UserProfile,
  TransactionRecord,
  FarmerRatingReview,
  IndustryRequirement
} from './types';
import {
  INITIAL_FARMERS,
  INITIAL_INDUSTRIES,
  INITIAL_TRANSACTIONS,
  INITIAL_FARMER_RATINGS,
  INITIAL_INDUSTRY_REQUIREMENTS
} from './data/initialData';
import { Language, TRANSLATIONS } from './utils/translations';
import { LandingPage } from './components/LandingPage';
import { Navbar, NavActiveTab } from './components/Navbar';
import { FarmerModule } from './components/FarmerModule';
import { FarmerDashboard } from './components/FarmerDashboard';
import { IndustryModule } from './components/IndustryModule';
import { IndustryDashboard } from './components/IndustryDashboard';
import { AggregationHub } from './components/AggregationHub';
import { SchemesDashboard } from './components/SchemesDashboard';
import { Leaf } from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<NavActiveTab>('farmer');
  const [currentLang, setCurrentLang] = useState<Language>('en');

  // Shared application state
  const [allIndustries, setAllIndustries] = useState<IndustryFacility[]>(INITIAL_INDUSTRIES);
  const [allFarmers, setAllFarmers] = useState<FarmerEntry[]>(INITIAL_FARMERS);
  const [allRequirements, setAllRequirements] = useState<IndustryRequirement[]>(INITIAL_INDUSTRY_REQUIREMENTS);
  const [allTransactions, setAllTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [allFarmerRatings, setAllFarmerRatings] = useState<FarmerRatingReview[]>(INITIAL_FARMER_RATINGS);

  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    if (user.role === 'industry') {
      setActiveTab('industry');
    } else {
      setActiveTab('farmer');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const handleAddIndustry = (newFacility: IndustryFacility) => {
    setAllIndustries((prev) => [newFacility, ...prev]);
  };

  const handleAddFarmer = (newFarmer: FarmerEntry) => {
    setAllFarmers((prev) => [newFarmer, ...prev]);
  };

  const handleAddRequirement = (newReq: IndustryRequirement) => {
    setAllRequirements((prev) => [newReq, ...prev]);
  };

  const handleProcessPayment = (newTx: TransactionRecord) => {
    setAllTransactions((prev) => [newTx, ...prev]);
  };

  const handleSubmitFarmerRating = (newRating: FarmerRatingReview) => {
    setAllFarmerRatings((prev) => [newRating, ...prev]);
  };

  const t = TRANSLATIONS[currentLang];

  // If not logged in, render the Homepage with Hero, Live Match, and Sign In / Register dialog
  if (!isLoggedIn) {
    return (
      <LandingPage
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        onLogin={handleLogin}
      />
    );
  }

  const isFarmer = currentUser?.role === 'farmer';

  return (
    <div className="min-h-screen bg-[#fdfdfb] text-slate-800 flex flex-col font-sans antialiased selection:bg-emerald-200 selection:text-emerald-950">
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentLang={currentLang}
        setCurrentLang={setCurrentLang}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main App Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* FARMER VIEWS */}
        {isFarmer && (
          <>
            {activeTab === 'farmer' && (
              <FarmerModule
                currentLang={currentLang}
                allIndustries={allIndustries}
                allFarmers={allFarmers}
                onAddFarmerEntry={handleAddFarmer}
              />
            )}

            {activeTab === 'profile' && currentUser && (
              <FarmerDashboard
                currentLang={currentLang}
                currentUser={currentUser}
                transactions={allTransactions}
                ratings={allFarmerRatings}
              />
            )}

            {activeTab === 'aggregation' && (
              <AggregationHub
                currentLang={currentLang}
                allFarmers={allFarmers}
              />
            )}

            {activeTab === 'schemes' && (
              <SchemesDashboard currentLang={currentLang} />
            )}
          </>
        )}

        {/* INDUSTRY VIEWS */}
        {!isFarmer && (
          <>
            {activeTab === 'industry' && (
              <IndustryModule
                currentLang={currentLang}
                currentUser={currentUser}
                allIndustries={allIndustries}
                allFarmers={allFarmers}
                allRequirements={allRequirements}
                allTransactions={allTransactions}
                allFarmerRatings={allFarmerRatings}
                onAddIndustry={handleAddIndustry}
                onAddRequirement={handleAddRequirement}
                onProcessPayment={handleProcessPayment}
                onSubmitFarmerRating={handleSubmitFarmerRating}
              />
            )}

            {activeTab === 'industry-profile' && currentUser && (
              <IndustryDashboard
                currentLang={currentLang}
                currentUser={currentUser}
                requirements={allRequirements}
                transactions={allTransactions}
                ratingsGiven={allFarmerRatings}
              />
            )}

            {activeTab === 'schemes' && (
              <SchemesDashboard currentLang={currentLang} />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-200 border-t border-emerald-900 py-6 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-md bg-emerald-400 text-emerald-950 flex items-center justify-center font-bold">
              <Leaf className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-bold text-white text-xs sm:text-sm">
                SugarLoop — Sugarcane Biomass Decision Support System
              </span>
              <p className="text-[10px] text-emerald-300">
                BAAI/bge-m3 Semantic Retrieval • GIS Transport Corridors • Circular Bioeconomy • Maharashtra Sugar Belt
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-[10px] text-emerald-300/80">
            <span>Haversine Matrix (50km)</span>
            <span>•</span>
            <span>₹15/km/ton Base Freight</span>
            <span>•</span>
            <span>SATAT / PM-PRANAM Standard</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
