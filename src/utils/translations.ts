export type Language = 'en' | 'mr' | 'hi';

export interface TranslationDictionary {
  // Brand & Navigation
  appName: string;
  appSubtitle: string;
  farmerRole: string;
  industryRole: string;
  aggregationHub: string;
  govtSchemes: string;
  switchRole: string;
  logout: string;
  languageLabel: string;
  activeFacilitiesBadge: string;
  liveGisCorridors: string;
  loggedInAs: string;
  navHowItWorks: string;
  navWasteTypes: string;
  navGovSchemes: string;
  navSignIn: string;
  navHome: string;

  // Hero & Landing Page
  heroBadge: string;
  heroTitle1: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroBtnFarmer: string;
  heroBtnIndustry: string;
  heroLiveMatchTitle: string;
  heroLiveMatchSample: string;
  heroLiveMatchLocation: string;
  heroLiveMatchFound: string;
  howItWorksHeading: string;
  howItWorksSub: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  wasteTypesHeading: string;
  wasteTypesSub: string;
  wasteBagasseTitle: string;
  wasteBagasseDesc: string;
  wasteTrashTitle: string;
  wasteTrashDesc: string;
  wastePressMudTitle: string;
  wastePressMudDesc: string;
  wasteMolassesTitle: string;
  wasteMolassesDesc: string;

  // Auth / Login Modal
  authModalTitle: string;
  authModalSubtitle: string;
  existingUserTab: string;
  newUserTab: string;
  signInBtn: string;
  registerBtn: string;
  quickDemoHint: string;
  termsNotice: string;
  userNotFoundAlert: string;
  welcomeBack: string;

  // Login Screen (legacy/shared keys)
  loginTitle: string;
  loginSubtitle: string;
  loginWelcomeBadge: string;
  chooseRoleTitle: string;
  chooseRoleSubtitle: string;
  farmerRoleTitle: string;
  farmerRoleDesc: string;
  farmerRoleFeature1: string;
  farmerRoleFeature2: string;
  industryRoleTitle: string;
  industryRoleDesc: string;
  industryRoleFeature1: string;
  industryRoleFeature2: string;
  quickDemoLoginTitle: string;
  customLoginTitle: string;
  demoFarmer1: string;
  demoFarmer2: string;
  demoIndustry1: string;
  demoIndustry2: string;
  fullNameLabel: string;
  phoneLabel: string;
  districtLabel: string;
  talukaLabel: string;
  wasteStreamLabel: string;
  quantityEstLabel: string;
  organizationLabel: string;
  industryTypeSelectLabel: string;
  capacityPerDayLabel: string;
  enterPortalBtn: string;
  loginTrustBadge: string;

  // Farmer Form
  farmerFormTitle: string;
  farmerFormSubtitle: string;
  farmerNameLabel: string;
  contactNumberLabel: string;
  wasteTypeLabel: string;
  quantityLabel: string;
  unitLabel: string;
  locationLabel: string;
  gpsDetectBtn: string;
  gpsDetecting: string;
  gpsSuccessMsg: string;
  availabilityLabel: string;
  processingLabel: string;
  moistureLabel: string;
  findMatchesBtn: string;
  acresToTonsEstimate: string;
  
  // Units & Options
  tonsUnit: string;
  acresUnit: string;
  readyNow: string;
  thisWeek: string;
  in2Weeks: string;
  wet: string;
  dry: string;
  baledShredded: string;
  loose: string;
  
  // Voice & AI Neural Assistant
  voiceAssistPrompt: string;
  voiceAssistListening: string;
  voiceAssistStop: string;
  aiSuggestionHeader: string;
  aiSuggestionSubtitle: string;
  aiSearchPlaceholder: string;
  aiAlignBtn: string;
  sampleIntentsLabel: string;
  resetQueryBtn: string;
  huggingFaceBadge: string;
  
  // Output screen & Match Cards
  resultsTitle: string;
  resultsSubtitle: string;
  topMatchesHeader: string;
  rankBadge: string;
  bestValueBadge: string;
  distanceLabel: string;
  priceOfferedLabel: string;
  netScoreLabel: string;
  scoreBreakdownLabel: string;
  profitLine: string;
  transportCostLine: string;
  envBenefitLine: string;
  setupCostLine: string;
  carbonCreditHeader: string;
  carbonDisclaimer: string;
  transportOptionsHeader: string;
  selfTransportBtn: string;
  connectTransporterBtn: string;
  rateFacilityBtn: string;
  beyondIdealRadiusWarning: string;
  bgeM3DenseMatch: string;
  biochemicalFit: string;
  offeredRate: string;
  
  // Loose warning
  looseResidueWarningTitle: string;
  looseResidueDesc: string;
  shreddingOption: string;
  mulchingOption: string;
  compostingOption: string;
  
  // Industry Form & Directory
  industryTitle: string;
  industrySubtitle: string;
  directoryTab: string;
  registerTab: string;
  farmerSupplyTab: string;
  filterAll: string;
  searchFacilityPlaceholder: string;
  filterByWasteLabel: string;
  industryFormTitle: string;
  facilityNameLabel: string;
  industryTypeLabel: string;
  subTypeLabel: string;
  wasteAcceptedLabel: string;
  capacityLabel: string;
  minQuantityLabel: string;
  offeredPriceLabel: string;
  contactPersonLabel: string;
  facilityPhoneLabel: string;
  addFacilityBtn: string;
  facilityRegisteredSuccess: string;
  existingFacilities: string;
  nearbyFarmerSupplyTitle: string;
  nearbyFarmerSupplyDesc: string;
  connectWithFarmerBtn: string;
  farmerAvailableTons: string;
  farmerDistance: string;
  callFarmer: string;
  
  // Aggregation Hub
  aggregationTitle: string;
  aggregationSubtitle: string;
  selectWasteToPool: string;
  aggregationFormulaTitle: string;
  aggregationFormulaDesc: string;
  clusterCardTitle: string;
  pooledTons: string;
  farmersCount: string;
  joinPoolBtn: string;
  poolSuccessMsg: string;
  costReductionEst: string;
  
  // Schemes Dashboard
  schemesTitle: string;
  schemesSubtitle: string;
  subtabSchemes: string;
  subtabLoans: string;
  subtabTerms: string;
  subtabCalculator: string;
  subsidyCalculatorTitle: string;
  calcEquipmentLabel: string;
  calcCostLabel: string;
  calcCategoryLabel: string;
  estimatedSubsidyLabel: string;
  farmerShareLabel: string;
  applySchemeBtn: string;
  
  // Transporter & Rating Modals
  transporterTitle: string;
  transporterSubtitle: string;
  callNowBtn: string;
  rateExperience: string;
  submitRating: string;
  ratingStarsLabel: string;
  feedbackPlaceholder: string;

  // GIS Map
  mapTitle: string;
  mapSubtitle: string;
  streetsLayer: string;
  satelliteLayer: string;
  terrainLayer: string;
  nightLayer: string;
  trafficToggle: string;
  radius10Toggle: string;
  radius50Toggle: string;
  truckSimToggle: string;

  // Farmer & Industry Dashboard & Carbon Estimator
  farmerDashboardTab: string;
  industryProfileTab: string;
  farmerStockTab: string;
  industrySourcingTab: string;
  carbonEstimatorTitle: string;
  carbonEstimatorSubtitle: string;
  ratingsReceivedTitle: string;
  transactionsHistoryTitle: string;
  makePaymentBtn: string;
  rateFarmerBtn: string;
  postRequirementBtn: string;
  mandatoryCarbonDisclaimer: string;
  calculateEstimateBtn: string;
  totalAvoidedCo2: string;
  estimatedCarbonRevenue: string;
  selectWasteForCalc: string;
  selectIndustryForCalc: string;
  quantityForCalc: string;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    appName: 'SugarLoop',
    appSubtitle: 'Sugarcane Biomass Circular Bioeconomy, Industrial Matching & BGE-M3 Neural Suggestion Engine',
    farmerRole: 'Farmer Portal',
    industryRole: 'Industry Facilities',
    aggregationHub: 'Community Aggregation',
    govtSchemes: 'Gov Schemes',
    switchRole: 'Switch Role',
    logout: 'Sign Out',
    languageLabel: 'Language',
    activeFacilitiesBadge: 'Active Off-takers',
    liveGisCorridors: 'Live GIS Corridors',
    loggedInAs: 'Signed in as',
    navHowItWorks: 'How It Works',
    navWasteTypes: 'Waste Types',
    navGovSchemes: 'Gov Schemes',
    navSignIn: 'Sign In',
    navHome: 'Home',

    // Hero & Landing Page
    heroBadge: 'Smart Biomass Matching',
    heroTitle1: 'Match your sugarcane waste to the right industry —',
    heroTitleHighlight: 'instantly',
    heroSubtitle: 'SugarLoop connects farmers and sugar mills with nearby industries — cogeneration plants, ethanol distilleries, biogas plants and more — using smart rule-based matching.',
    heroBtnFarmer: "I'm a Farmer",
    heroBtnIndustry: "I'm an Industry",
    heroLiveMatchTitle: 'Live Match',
    heroLiveMatchSample: 'Bagasse — 42 tonnes',
    heroLiveMatchLocation: 'Solapur District, Maharashtra',
    heroLiveMatchFound: '3 matches found · Best: Cogen Plant',
    howItWorksHeading: 'How SugarLoop Works',
    howItWorksSub: 'A 3-step circular bioeconomy platform for Maharashtra\'s sugarcane belt',
    step1Title: '1. Tell Us What You Have',
    step1Desc: 'Farmers enter available residue (bagasse, trash, press mud), quantity, and farm location. Industries state daily processing capacity.',
    step2Title: '2. Smart GIS & DSS Matching',
    step2Desc: 'Automated geospatial algorithms calculate hauling distance, transport economics (₹15/km/ton), biochemical fit, and net farmer profit.',
    step3Title: '3. Direct Off-take & Subsidies',
    step3Desc: 'Connect directly with certified plant managers, unlock 10km community aggregation, and access SATAT ₹46-54/kg CBG subsidies.',
    wasteTypesHeading: 'Sugarcane Residue Valorization Streams',
    wasteTypesSub: 'Unlock maximum economic and environmental value from every sugarcane harvest',
    wasteBagasseTitle: 'Cane Bagasse (बगॅस)',
    wasteBagasseDesc: 'Fibrous residue from juice extraction. High calorific value for Cogeneration Boilers, Bio-CNG, Eco-tableware, and Paper Pulping.',
    wasteTrashTitle: 'Field Residue / Trash (पाचट)',
    wasteTrashDesc: 'Dry leaves & tops left in the field. Ideal for Bio-CNG digestion, mulching, or briquetting instead of hazardous open burning.',
    wastePressMudTitle: 'Press Mud / Filter Cake (मैली)',
    wastePressMudDesc: 'Organic filter residue rich in phosphorus & nitrogen. Prime feedstock for Bio-fertilizer composting and CBG anaerobic digesters.',
    wasteMolassesTitle: 'Molasses / Spent Wash (मळी)',
    wasteMolassesDesc: 'Viscous by-product of sugar crystallization. Vital raw material for 20% Ethanol Blended Petrol (EBP) and Potash extraction.',

    // Auth / Login Modal
    authModalTitle: 'SugarLoop Access',
    authModalSubtitle: 'Login or register to connect with bioenergy plants across Maharashtra',
    existingUserTab: 'Already Registered (Sign In)',
    newUserTab: 'New User (Create Account)',
    signInBtn: 'Sign In & Enter Dashboard',
    registerBtn: 'Register & Open SugarLoop',
    quickDemoHint: 'Quick fill existing profile:',
    termsNotice: 'By continuing, you participate in Maharashtra\'s clean air and circular bioeconomy initiative.',
    userNotFoundAlert: 'Profile not found. Please enter your name & phone or register as a new user.',
    welcomeBack: 'Welcome back',

    // Legacy Login Keys
    loginTitle: 'SugarLoop Decision Gateway',
    loginSubtitle: 'Rule-Based Industrial Matching & Neural Biomass Valorization Platform for the Maharashtra Sugar Belt',
    loginWelcomeBadge: 'Decarbonizing Sugarcane Value Chains',
    chooseRoleTitle: 'Select Your System Role',
    chooseRoleSubtitle: 'Choose your persona to access specialized optimization algorithms and spatial GIS corridors',
    farmerRoleTitle: 'Farmer / Biomass Supplier',
    farmerRoleDesc: 'Have sugarcane trash, bagasse, press mud, or molasses? Calculate instant net profits, find closest buyers, and arrange transport.',
    farmerRoleFeature1: 'AI-Powered Buyer Matching with ₹/ton Profit Calculation',
    farmerRoleFeature2: '10km Farmer Aggregation Hub & Carbon Offset Estimates',
    industryRoleTitle: 'Industry / Sugar Mill / Bioenergy',
    industryRoleDesc: 'Operating a Cogeneration plant, Bio-CNG unit, Pulp Mill, or Distillery? Source steady feedstock from local farmer clusters.',
    industryRoleFeature1: 'Register Processing Capacity & Sourcing Criteria',
    industryRoleFeature2: 'Direct Pipeline to Nearby Farmer Supply & Transport Fleet',
    quickDemoLoginTitle: 'Instant Demo Profiles (1-Click)',
    customLoginTitle: 'Custom Login / Registration',
    demoFarmer1: 'Balasaheb Patil (Kolhapur • 45t Bagasse)',
    demoFarmer2: 'Ramesh Deshmukh (Satara • 28t Field Trash)',
    demoIndustry1: 'KisanBio Green Fuels CBG (Sangli • 120 TPD)',
    demoIndustry2: 'Sahyadri Sugar & Cogen Plant (Kolhapur • 250 TPD)',
    fullNameLabel: 'Full Name / Representative',
    phoneLabel: 'Mobile Number / WhatsApp',
    districtLabel: 'District',
    talukaLabel: 'Taluka',
    wasteStreamLabel: 'Primary Biomass Stream',
    quantityEstLabel: 'Available Quantity (Tons)',
    organizationLabel: 'Company / Facility Name',
    industryTypeSelectLabel: 'Plant Classification',
    capacityPerDayLabel: 'Daily Biomass Demand (Tons/Day)',
    enterPortalBtn: 'Access SugarLoop Portal',
    loginTrustBadge: 'Compliant with SATAT, PM-PRANAM & Maharashtra Biomass Directives',

    // Farmer Form
    farmerFormTitle: 'Sugarcane Biomass Matching Input',
    farmerFormSubtitle: 'Enter your farm location, waste type, and volume to calculate top industrial matching pathways.',
    farmerNameLabel: 'Farmer Name',
    contactNumberLabel: 'Contact Phone Number',
    wasteTypeLabel: 'Waste Type',
    quantityLabel: 'Quantity Available',
    unitLabel: 'Input Unit',
    locationLabel: 'Farm Location / Taluka',
    gpsDetectBtn: 'Auto-detect GPS',
    gpsDetecting: 'Acquiring GPS Coordinates...',
    gpsSuccessMsg: 'GPS Locked to Maharashtra Sugar Belt',
    availabilityLabel: 'Availability Timeline',
    processingLabel: 'Residue Physical Form',
    moistureLabel: 'Moisture Condition',
    findMatchesBtn: 'Run Industrial Matching Algorithm',
    acresToTonsEstimate: 'Estimated tons based on harvested acres',
    
    // Units & options
    tonsUnit: 'Tons (Metric)',
    acresUnit: 'Acres Harvested',
    readyNow: 'Ready Now (Immediate)',
    thisWeek: 'This Week',
    in2Weeks: 'In 2 Weeks',
    wet: 'Wet (Moisture > 45%)',
    dry: 'Dry (Moisture < 20%)',
    baledShredded: 'Baled / Shredded',
    loose: 'Loose / Unprocessed',
    
    // Voice & AI Neural Assistant
    voiceAssistPrompt: 'Tap microphone to speak intent in English, Marathi, or Hindi',
    voiceAssistListening: 'Listening to your voice prompt...',
    voiceAssistStop: 'Processing speech with BAAI/bge-m3...',
    aiSuggestionHeader: 'BAAI/bge-m3 Neural Suggestion Engine',
    aiSuggestionSubtitle: 'Multilingual (English • Marathi • Hindi) • Dense 1024-D Vectors • Cross-lingual Alignment',
    aiSearchPlaceholder: 'Type in English/मराठी/हिंदी (e.g., wet bagasse to cbg plant / press mud composting / trash baling subsidy)...',
    aiAlignBtn: 'Neural Search',
    sampleIntentsLabel: 'Sample Queries:',
    resetQueryBtn: 'Reset',
    huggingFaceBadge: 'HuggingFace Open Model',

    // Output screen
    resultsTitle: 'Optimized Industrial Matching Results',
    resultsSubtitle: 'Ranked by DSS scoring equation combining economic profit, freight radius, and BGE-M3 semantic score.',
    topMatchesHeader: 'Top 3 Recommended Industrial Pathways',
    rankBadge: 'Rank',
    bestValueBadge: 'Top Match #1',
    distanceLabel: 'Distance',
    priceOfferedLabel: 'Offered Price',
    netScoreLabel: 'DSS Match Score',
    scoreBreakdownLabel: 'Score Breakdown',
    profitLine: 'Gross Revenue (Profit)',
    transportCostLine: 'Hauling Freight (₹15/km/ton)',
    envBenefitLine: 'Environmental Score',
    setupCostLine: 'Capex / Processing Barrier',
    carbonCreditHeader: 'Carbon Credit Potential (Avoided Field Burning)',
    carbonDisclaimer: 'Calculated using IPCC Tier-1 emission factors for diverted open-field burning to bioenergy.',
    transportOptionsHeader: 'Logistics Fulfillment',
    selfTransportBtn: 'Arrange Own Transport',
    connectTransporterBtn: 'Connect Local Transporter',
    rateFacilityBtn: 'Rate Experience',
    beyondIdealRadiusWarning: 'Notice: Sourcing distance exceeds 50km radius. Freight costs may diminish net returns.',
    bgeM3DenseMatch: 'BGE-M3 Match',
    biochemicalFit: 'Biochemical Fit',
    offeredRate: 'Factory Purchase Rate',
    
    // Loose warning
    looseResidueWarningTitle: 'In-Situ Field Management Recommended (Loose Residue)',
    looseResidueDesc: 'Loose trash and leaves have low bulk density (<60 kg/m³), causing high hauling costs (₹15/km/ton). Long-distance shipping is economically inefficient without baling.',
    shreddingOption: 'Option 1: Rent a Tractor Shredder (MahaDBT 50-80% subsidy) and bale for CBG/Briquette off-take.',
    mulchingOption: 'Option 2: In-situ trash mulching to retain soil moisture and build organic carbon.',
    compostingOption: 'Option 3: Combine with press mud and bio-culture for on-farm compost creation.',
    
    // Industry Form
    industryTitle: 'Industrial Off-taker & Sugar Mill Portal',
    industrySubtitle: 'Register processing facilities, specify feedstock specs, and connect with nearby farmer supply.',
    directoryTab: 'Active Directory',
    registerTab: 'Register Facility',
    farmerSupplyTab: 'Farmer Supply Queue',
    filterAll: 'All Waste Streams',
    searchFacilityPlaceholder: 'Search by plant name, district, or technology...',
    filterByWasteLabel: 'Filter by Accepted Feedstock:',
    industryFormTitle: 'Register New Industrial Processing Unit',
    facilityNameLabel: 'Facility / Plant Name',
    industryTypeLabel: 'Plant Classification',
    subTypeLabel: 'Scale / Entity Sub-Type',
    wasteAcceptedLabel: 'Accepted Biomass Streams',
    capacityLabel: 'Processing Capacity',
    minQuantityLabel: 'Minimum Quantity Accepted (Tons)',
    offeredPriceLabel: 'Offered Price per Ton (₹)',
    contactPersonLabel: 'Contact Person / Manager',
    facilityPhoneLabel: 'Contact Mobile / Landline',
    addFacilityBtn: 'Register Facility',
    facilityRegisteredSuccess: 'Facility successfully registered and integrated into SugarLoop matching grid!',
    existingFacilities: 'Active Industrial Off-takers in Maharashtra',
    nearbyFarmerSupplyTitle: 'Nearby Farmer Biomass Inventory Available for Sourcing',
    nearbyFarmerSupplyDesc: 'Verified farmer listings in your district ready for procurement.',
    connectWithFarmerBtn: 'Procure Stock',
    farmerAvailableTons: 'Available Tons',
    farmerDistance: 'Distance to Plant',
    callFarmer: 'Call Farmer',
    
    // Aggregation Hub
    aggregationTitle: 'Sugarcane Biomass Community Aggregation Hub',
    aggregationSubtitle: 'Smallholder farmers pool harvest residue within 10km to satisfy factory minimum batches (20-30 tons), unlocking higher off-take rates.',
    selectWasteToPool: 'Select Waste Stream to Pool:',
    aggregationFormulaTitle: 'Aggregation Value Optimization Formula',
    aggregationFormulaDesc: 'Pooling reduces per-ton logistics costs by 35% through shared 16-ton tippers and secures bulk supplier rate premiums (₹200-400/t extra).',
    clusterCardTitle: 'Micro-Cluster Hub',
    pooledTons: 'Total Pooled Biomass',
    farmersCount: 'Participating Farmers',
    joinPoolBtn: 'Join This Aggregation Pool',
    poolSuccessMsg: 'You have joined the aggregation pool! Your harvest is combined with neighboring farms.',
    costReductionEst: 'Logistics Cost Reduction',
    
    // Schemes Dashboard
    schemesTitle: 'Government Schemes, Subsidies & Green Loans',
    schemesSubtitle: 'Explore central & state incentives (SATAT, PM-PRANAM, MahaDBT SMAM, AIF 3% subvention, MNRE Bioenergy) to valorize residues.',
    subtabSchemes: 'Central & State Subsidies',
    subtabLoans: 'AIF & Bank Green Loans',
    subtabTerms: 'Bioeconomy Glossary',
    subtabCalculator: 'Subsidy Estimator',
    subsidyCalculatorTitle: 'Sugarcane Equipment Subsidy Estimator',
    calcEquipmentLabel: 'Select Machinery / Plant Type',
    calcCostLabel: 'Total Project / Equipment Cost (₹)',
    calcCategoryLabel: 'Beneficiary Category',
    estimatedSubsidyLabel: 'Estimated Govt Subsidy (CFA)',
    farmerShareLabel: 'Farmer / Enterprise Net Share',
    applySchemeBtn: 'Official Application Portal',

    // Transporter
    transporterTitle: 'Local Sugarcane Biomass Transporters',
    transporterSubtitle: 'Verified logistics providers with tractor trolleys and tipper trucks across Maharashtra',
    callNowBtn: 'Call Transporter',
    
    // Rate Modal
    rateExperience: 'Rate Match & Logistics Experience',
    submitRating: 'Submit Rating',
    ratingStarsLabel: 'Overall Service Rating',
    feedbackPlaceholder: 'Share comments regarding weighing accuracy, payment timeliness, or transport punctuality...',

    // GIS Map
    mapTitle: 'Geospatial Transport Corridor & Sourcing Map',
    mapSubtitle: 'Interactive GIS simulation showing farm origin, 10km aggregation buffers, 50km freight radius, and active transport routes.',
    streetsLayer: 'Google Streets',
    satelliteLayer: 'Satellite Imagery',
    terrainLayer: 'Topographic Terrain',
    nightLayer: 'Dark Carto',
    trafficToggle: 'Highway Corridors',
    radius10Toggle: '10km Hub Buffer',
    radius50Toggle: '50km Freight Ring',
    truckSimToggle: 'Live Truck Simulation',

    // Farmer & Industry Dashboard & Carbon Estimator
    farmerDashboardTab: 'My Profile & Carbon Credits',
    industryProfileTab: 'Procurement Dashboard',
    farmerStockTab: 'Stock & AI Matches',
    industrySourcingTab: 'Requirements & Sourcing',
    carbonEstimatorTitle: 'Carbon Credit Estimator (Display-Only)',
    carbonEstimatorSubtitle: 'Real-time carbon offset potential from avoided open burning and bioenergy displacement',
    ratingsReceivedTitle: 'Industry Ratings & Reviews',
    transactionsHistoryTitle: 'Past History of Biomass Transactions',
    makePaymentBtn: 'Process Payment to Farmer',
    rateFarmerBtn: 'Rate Farmer Delivery',
    postRequirementBtn: 'Post Waste Requirement',
    mandatoryCarbonDisclaimer: 'Estimated CO2e potential: [X] tonnes (~₹[Y] at current market rate of ₹800-1200/tonne). This is an ESTIMATE ONLY — actual carbon credit issuance requires enrollment through a certified FPO/aggregator and third-party verification. Not paid directly through this platform.',
    calculateEstimateBtn: 'Compute Potential Credits',
    totalAvoidedCo2: 'Total Avoided GHG Emissions',
    estimatedCarbonRevenue: 'Estimated Credit Valuation',
    selectWasteForCalc: 'Select Biomass Waste Stream',
    selectIndustryForCalc: 'Select Destination Industry Type',
    quantityForCalc: 'Biomass Quantity (Tons)'
  },

  mr: {
    appName: 'SugarLoop',
    appSubtitle: 'ऊस उपउत्पादनांसाठी योग्य उद्योग निवड, वाहतूक खर्च विश्लेषण आणि BGE-M3 सिमेंटिक मॅचिंग',
    farmerRole: 'शेतकरी पोर्टल',
    industryRole: 'उद्योग केंद्र / प्रक्रिया युनिट',
    aggregationHub: 'शेतकरी समूह संकलन',
    govtSchemes: 'शासकीय योजना',
    switchRole: 'भूमिका बदला',
    logout: 'बाहेर पडा (Sign Out)',
    languageLabel: 'भाषा निवडा',
    activeFacilitiesBadge: 'सक्रिय खरेदीदार उद्योग',
    liveGisCorridors: 'थेट जीआयएस वाहतूक मार्ग',
    loggedInAs: 'लॉगिन केलेले नाव',
    navHowItWorks: 'कसे कार्य करते',
    navWasteTypes: 'कचऱ्याचे प्रकार',
    navGovSchemes: 'शासकीय योजना',
    navSignIn: 'साइन इन',
    navHome: 'मुख्यपृष्ठ',

    // Hero & Landing Page
    heroBadge: 'स्मार्ट बायोमास मॅचिंग',
    heroTitle1: 'तुमच्या उसाचा बायोमास योग्य उद्योगाशी जोडा —',
    heroTitleHighlight: 'त्वरित',
    heroSubtitle: 'SugarLoop शेतकरी आणि साखर कारखान्यांना जवळच्या उद्योगांशी — सहवीजनिर्मिती, इथेनॉल डिस्टिलरी, बायोगॅस/सीएनजी प्रकल्पांशी — थेट जोडते.',
    heroBtnFarmer: 'मी शेतकरी आहे',
    heroBtnIndustry: 'मी उद्योग / कारखाना आहे',
    heroLiveMatchTitle: 'थेट मॅच (Live)',
    heroLiveMatchSample: 'बगॅस — ४२ टन',
    heroLiveMatchLocation: 'सोलापूर जिल्हा, महाराष्ट्र',
    heroLiveMatchFound: '३ उद्योग सापडले · सर्वोत्तम: कोजनरेशन प्लांट',
    howItWorksHeading: 'SugarLoop कसे कार्य करते',
    howItWorksSub: 'महाराष्ट्र साखर पट्ट्यासाठी ३-टप्प्यांची आधुनिक बायोइकोनॉमी प्रणाली',
    step1Title: '१. बायोमासची माहिती नोंदवा',
    step1Desc: 'शेतकरी उसाचे पाचट, बगॅस किंवा प्रेसमडचे प्रमाण आणि तालुका नोंदवतात. उद्योग दैनंदिन गरज नमूद करतात.',
    step2Title: '२. अचूक जीआयएस व नफा विश्लेषण',
    step2Desc: 'वाहतूक अंतर, प्रति किमी/टन खर्च (₹१५) आणि मिळणारा निव्वळ नफा अल्गोरिदमद्वारे त्वरित तपासला जातो.',
    step3Title: '३. थेट विक्री व शासकीय लाभ',
    step3Desc: 'उद्योग व्यवस्थापकांशी थेट फोनवरून संपर्क, १० किमी शेतकरी गट एकत्रीकरण आणि SATAT ₹४६-५४/किलो सीएनजी अनुदानाचा लाभ.',
    wasteTypesHeading: 'ऊस उपउत्पादनांचे उच्च-मूल्य औद्योगिक मार्ग',
    wasteTypesSub: 'उसाच्या प्रत्येक घटकातून जास्तीत जास्त आर्थिक नफा आणि प्रदूषणमुक्ती',
    wasteBagasseTitle: 'उसाची चिपाडे / बगॅस (Bagasse)',
    wasteBagasseDesc: 'रस काढल्यानंतर उरणारा फायबर. सहवीजनिर्मिती बॉयलर्स, बायो-सीएनजी, पर्यावरणपूरक भांडी व कागद निर्मितीसाठी उपयुक्त.',
    wasteTrashTitle: 'उसाचे पाचट / पाने (Cane Trash)',
    wasteTrashDesc: 'तोडणीनंतर शेतात उरणारी पाने. जाळण्याऐवजी बायो-सीएनजी, ब्रिकेटिंग किंवा मल्चिंगसाठी अत्यंत फायदेशीर.',
    wastePressMudTitle: 'प्रेसमड / मैली (Filter Cake)',
    wastePressMudDesc: 'साखर शुद्धीकरणातून निघणारा सेंद्रिय गाळ. समृद्ध सेंद्रिय खत निर्मिती व बायो-सीएनजी डायजेस्टरसाठी सर्वोत्तम.',
    wasteMolassesTitle: 'मळी / मोलासेस (Molasses)',
    wasteMolassesDesc: 'साखर स्फटिकीकरणानंतरचा द्रव. २०% इथेनॉल मिश्रण (EBP) आणि पोटॅश खत निर्मितीसाठी मुख्य कच्चा माल.',

    // Auth / Login Modal
    authModalTitle: 'SugarLoop प्रवेश व नोंदणी',
    authModalSubtitle: 'महाराष्ट्रातील शेतकरी व बायोएनर्जी उद्योगांशी जोडले जाण्यासाठी लॉगिन करा',
    existingUserTab: 'आधीच नोंदणीकृत (लॉगिन करा)',
    newUserTab: 'नवीन युझर? (नोंदणी करा)',
    signInBtn: 'लॉगिन करा आणि डॅशबोर्ड उघडा',
    registerBtn: 'नोंदणी पूर्ण करा आणि प्रवेश करा',
    quickDemoHint: 'चाचणीसाठी जलद प्रोफाइल:',
    termsNotice: 'पुढे जाऊन आपण महाराष्ट्राच्या स्वच्छ हवा आणि शाश्वत बायोमास उपक्रमात सहभागी होत आहात.',
    userNotFoundAlert: 'प्रोफाइल आढळली नाही. कृपया नाव व मोबाईल तपासा किंवा नवीन नोंदणी करा.',
    welcomeBack: 'स्वागत आहे',

    // Legacy Login Keys
    loginTitle: 'SugarLoop लॉगिन व भूमिका निवड',
    loginSubtitle: 'महाराष्ट्र साखर पट्ट्यासाठी नियम-आधारित उद्योग निवड आणि BGE-M3 न्यूरल बायोमास मूल्यवर्धन प्लॅटफॉर्म',
    loginWelcomeBadge: 'ऊस बायोमास समृद्धी व प्रदूषणमुक्ती अभियान',
    chooseRoleTitle: 'आपली भूमिका निवडा',
    chooseRoleSubtitle: 'आपल्या गरजेनुसार योग्य प्रणाली पर्याय निवडून संबंधित सुविधा मिळवा',
    farmerRoleTitle: 'शेतकरी / बायोमास पुरवठादार',
    farmerRoleDesc: 'तुमच्याकडे उसाचे पाचट, बगॅस, प्रेसमड (मैली) किंवा मळी आहे का? नफा मोजा, जवळचे खरेदीदार शोधा आणि वाहतूक व्यवस्था करा.',
    farmerRoleFeature1: 'नफा व वाहतूक खर्चाचे अचूक विश्लेषण (₹/टन)',
    farmerRoleFeature2: '१० किमी शेतकरी गट संकलन व कार्बन क्रेडिट उत्पन्न',
    industryRoleTitle: 'उद्योग / साखर कारखाना / बायोसीएनजी युनिट',
    industryRoleDesc: 'सहवीजनिर्मिती प्रकल्प, बायो-सीएनजी, कागद कारखाना किंवा डिस्टिलरी चालवताय? स्थानिक शेतकरी गटांकडून नियमित कच्चा माल मिळवा.',
    industryRoleFeature1: 'प्रक्रिया क्षमता व खरेदी दर नोंदणी',
    industryRoleFeature2: 'जवळच्या शेतकऱ्यांचा थेट पुरवठा व वाहतूकदार समन्वय',
    quickDemoLoginTitle: 'झटपट डेमो लॉगिन (१-क्लिक)',
    customLoginTitle: 'स्वतःची माहिती नोंदवून लॉगिन करा',
    demoFarmer1: 'बाळासाहेब पाटील (कोल्हापूर • ४५ टन बगॅस)',
    demoFarmer2: 'रमेश देशमुख (सातारा • २८ टन उसाचे पाचट)',
    demoIndustry1: 'किसानबायो ग्रीन फ्युएल बायोसीएनजी (सांगली • १२० टन/दिवस)',
    demoIndustry2: 'सह्याद्री शुगर अँड कोजन प्लांट (कोल्हापूर • २५० टन/दिवस)',
    fullNameLabel: 'पूर्ण नाव / प्रतिनिधी',
    phoneLabel: 'मोबाईल नंबर / व्हॉट्सॲप',
    districtLabel: 'जिल्हा',
    talukaLabel: 'तालुका',
    wasteStreamLabel: 'मुख्य उपलब्ध बायोमास प्रकार',
    quantityEstLabel: 'अंदाजित प्रमाण (टन)',
    organizationLabel: 'कारखान्याचे / कंपनीचे नाव',
    industryTypeSelectLabel: 'उद्योग प्रकार',
    capacityPerDayLabel: 'दैनंदिन बायोमास गरज (टन/दिवस)',
    enterPortalBtn: 'SugarLoop प्रणालीत प्रवेश करा',
    loginTrustBadge: 'SATAT, PM-PRANAM आणि महाऊर्जा मार्गदर्शक तत्त्वांना अनुसरून',

    // Farmer Form
    farmerFormTitle: 'ऊस कचरा माहिती व उद्योग निवड फॉर्म',
    farmerFormSubtitle: 'आपल्या शेताचे ठिकाण, उपपदार्थाचा प्रकार व प्रमाण भरून सर्वोत्तम उद्योग पर्याय शोधा.',
    farmerNameLabel: 'शेतकऱ्याचे नाव',
    contactNumberLabel: 'संपर्क मोबाईल नंबर',
    wasteTypeLabel: 'बायोमास प्रकार',
    quantityLabel: 'उपलब्ध प्रमाण',
    unitLabel: 'प्रमाण एकक',
    locationLabel: 'शेताचे ठिकाण / तालुका',
    gpsDetectBtn: 'जीपीएस लोकेशन मिळवा',
    gpsDetecting: 'जीपीएस लोकेशन शोधत आहे...',
    gpsSuccessMsg: 'महाराष्ट्र साखर पट्ट्याची लोकेशन निश्चित झाली!',
    availabilityLabel: 'उपलब्धता कालावधी',
    processingLabel: 'कचऱ्याची सद्यस्थिती',
    moistureLabel: 'ओलावा / आद्रता प्रमाण',
    findMatchesBtn: 'योग्य उद्योग पर्याय शोधा (Match)',
    acresToTonsEstimate: 'तोडणी क्षेत्रानुसार अंदाजित टन',
    
    // Units & options
    tonsUnit: 'टन (Metric Tons)',
    acresUnit: 'तोडणी क्षेत्र (एकरात)',
    readyNow: 'आता लगेच उपलब्ध (Ready now)',
    thisWeek: 'या आठवड्यात',
    in2Weeks: 'पुढील २ आठवड्यात',
    wet: 'ओले (ओलावा > ४५%)',
    dry: 'सुके (ओलावा < २०%)',
    baledShredded: 'गठ्ठे बांधलेले / बारीक केलेले (Baled-Shredded)',
    loose: 'मोकळे / शेतात पसरलेले (Loose)',
    
    // Voice & AI Neural Assistant
    voiceAssistPrompt: 'मराठी / इंग्रजी / हिंदीमध्ये बोलण्यासाठी माईक बटण दाबा',
    voiceAssistListening: 'तुमचा आवाज ऐकत आहे...',
    voiceAssistStop: 'आवाज प्रक्रिया होत आहे...',
    aiSuggestionHeader: 'BAAI/bge-m3 न्यूरल सिमेंटिक शोध',
    aiSuggestionSubtitle: 'बहुभाषिक (मराठी • हिंदी • इंग्रजी) • १०२४-डी व्हेक्टर मॅचिंग',
    aiSearchPlaceholder: 'मराठीत विचारा (उदा. ओला बगॅस सीएनजीसाठी देणे / पाचटाचे गठ्ठे / प्रेसमड खत)...',
    aiAlignBtn: 'शोधा (M3)',
    sampleIntentsLabel: 'उदाहरणे:',
    resetQueryBtn: 'रीसेट',
    huggingFaceBadge: 'हगिंगफेस AI मॉडेल',

    // Output screen
    resultsTitle: 'सर्वोत्तम उद्योग शिफारशी',
    resultsSubtitle: 'नफा, अंतर आणि BGE-M3 न्यूरल स्कोरच्या आधारे तयार केलेली क्रमवारी.',
    topMatchesHeader: 'शीर्ष ३ शिफारस केलेले उद्योग',
    rankBadge: 'रँक',
    bestValueBadge: 'सर्वोत्तम पर्याय #१',
    distanceLabel: 'अंतर',
    priceOfferedLabel: 'खरेदी दर',
    netScoreLabel: 'एकूण मॅच स्कोर',
    scoreBreakdownLabel: 'स्कोर तपशील',
    profitLine: 'एकूण नफा (Gross Profit)',
    transportCostLine: 'वाहतूक खर्च (₹१५/किमी/टन)',
    envBenefitLine: 'पर्यावरणीय लाभ',
    setupCostLine: 'प्रक्रिया/गुंतवणूक अडथळा',
    carbonCreditHeader: 'कार्बन क्रेडिट उत्पन्न (प्रदूषणमुक्ती)',
    carbonDisclaimer: 'शेतात कचरा न जाळल्यामुळे वाचलेले कार्बन उत्सर्जन.',
    transportOptionsHeader: 'वाहतूक पर्याय निवडा',
    selfTransportBtn: 'मी स्वतः वाहतूक करेन',
    connectTransporterBtn: 'स्थानिक वाहतूकदार जोडा',
    rateFacilityBtn: 'अनुभव नोंदवा',
    beyondIdealRadiusWarning: 'सूचना: अंतर ५० किमी पेक्षा जास्त आहे. वाहतूक खर्च वाढल्याने नफा कमी होऊ शकतो.',
    bgeM3DenseMatch: 'BGE-M3 मॅच',
    biochemicalFit: 'बायोकेमिकल सुसंगतता',
    offeredRate: 'कारखाना खरेदी दर',
    
    // Loose warning
    looseResidueWarningTitle: 'शेतातच व्यवस्थापनाचा सल्ला (मोकळे पाचट)',
    looseResidueDesc: 'मोकळ्या पाचटाचा आकार मोठा व वजन कमी असल्याने वाहतूक खर्च (₹१५/किमी/टन) जास्त येतो. गठ्ठे न बांधता लांब पाठवणे तोट्याचे ठरते.',
    shreddingOption: 'पर्याय १: ट्रॅक्टर श्रेडर भाड्याने घ्या (महाडीबीटी ५०-८०% अनुदान) आणि गठ्ठे बांधून सीएनजी/ब्रिकेटिंग प्लांटला विका.',
    mulchingOption: 'पर्याय २: शेतातच पाचट पसरवून (मल्चिंग) जमिनीतील ओलावा व सेंद्रिय कर्ब वाढवा.',
    compostingOption: 'पर्याय ३: प्रेसमड व जिवाणू कल्चर वापरून शेतावरच उत्तम सेंद्रिय खत बनवा.',
    
    // Industry Form
    industryTitle: 'उद्योग व साखर कारखाना नियंत्रण कक्ष',
    industrySubtitle: 'सक्रिय खरेदीदार पहा, नवीन प्रक्रिया केंद्र जोडा किंवा शेतकऱ्यांचा पुरवठा तपासा.',
    directoryTab: 'सक्रिय उद्योग सूची',
    registerTab: 'नवीन युनिट नोंदणी',
    farmerSupplyTab: 'शेतकरी पुरवठा रांग',
    filterAll: 'सर्व कचरा प्रकार',
    searchFacilityPlaceholder: 'कारखान्याचे नाव, जिल्हा किंवा तंत्रज्ञान शोधा...',
    filterByWasteLabel: 'कचरा प्रकारानुसार फिल्टर करा:',
    industryFormTitle: 'नवीन उद्योग / प्रक्रिया युनिट नोंदणी',
    facilityNameLabel: 'युनिट / कारखान्याचे नाव',
    industryTypeLabel: 'उद्योग प्रकार (Industry Type)',
    subTypeLabel: 'उप-प्रकार (Sub-type)',
    wasteAcceptedLabel: 'स्वीकार्य बायोमास प्रकार',
    capacityLabel: 'प्रक्रिया क्षमता',
    minQuantityLabel: 'किमान स्वीकार्य प्रमाण (टन)',
    offeredPriceLabel: 'खरेदी दर प्रति टन (₹)',
    contactPersonLabel: 'संपर्क अधिकारी / व्यवस्थापक',
    facilityPhoneLabel: 'मोबाईल / संपर्क क्रमांक',
    addFacilityBtn: 'युनिट नोंदणी करा',
    facilityRegisteredSuccess: 'तुमचे युनिट SugarLoop प्लॅटफॉर्मवर यशस्वीरित्या जोडले गेले आहे!',
    existingFacilities: 'महाराष्ट्रातील कार्यरत बायोमास खरेदीदार उद्योग',
    nearbyFarmerSupplyTitle: 'जवळच्या शेतकऱ्यांकडील थेट उपलब्ध बायोमास पुरवठा',
    nearbyFarmerSupplyDesc: 'तुमच्या जिल्ह्यातील विक्रीसाठी तयार असलेल्या शेतकऱ्यांची यादी.',
    connectWithFarmerBtn: 'माल खरेदी करा',
    farmerAvailableTons: 'उपलब्ध टन',
    farmerDistance: 'कारखान्यापासून अंतर',
    callFarmer: 'कॉल करा',
    
    // Aggregation Hub
    aggregationTitle: 'ऊस बायोमास शेतकरी गट संकलन केंद्र',
    aggregationSubtitle: 'कमी प्रमाण (५-१५ टन) असलेले लहान शेतकरी १० किमी परिसरात एकत्र येऊन कारखान्यांची २०-३० टनची किमान अट पूर्ण करू शकतात.',
    selectWasteToPool: 'एकत्र करण्यासाठी कचरा प्रकार निवडा:',
    aggregationFormulaTitle: 'समूह संकलन नफा सूत्र',
    aggregationFormulaDesc: 'गट केल्याने वाहतूक खर्चात ३५% बचत होते आणि कारखान्यांकडून प्रति टन ₹२०० ते ₹४०० जास्त दर मिळतो.',
    clusterCardTitle: 'स्थानिक शेतकरी गट केंद्र',
    pooledTons: 'एकत्रित बायोमास प्रमाण',
    farmersCount: 'सहभागी शेतकरी संख्या',
    joinPoolBtn: 'या गटात सहभागी व्हा',
    poolSuccessMsg: 'तुम्ही शेतकरी गटात सहभागी झाला आहात! तुमच्या शेतातील माल शेजाऱ्यांसोबत एकत्र पाठवला जाईल.',
    costReductionEst: 'वाहतूक खर्च बचत',
    
    // Schemes Dashboard
    schemesTitle: 'शासकीय योजना, अनुदान व हरित कृषी कर्ज',
    schemesSubtitle: 'ऊस बायोमास प्रक्रिया व मूल्यवर्धनासाठी केंद्र व राज्य सरकारच्या योजना (SATAT, PM-PRANAM, महाडीबीटी, AIF ३% व्याज सवलत).',
    subtabSchemes: 'केंद्र व राज्य सरकारी अनुदान',
    subtabLoans: 'AIF व बँक हरित कर्ज',
    subtabTerms: 'बायोइकोनॉमी शब्दावली',
    subtabCalculator: 'अनुदान कॅल्क्युलेटर',
    subsidyCalculatorTitle: 'कृषी यंत्रसामग्री अनुदान अंदाज',
    calcEquipmentLabel: 'यंत्रसामग्री किंवा प्लांट निवडा',
    calcCostLabel: 'एकूण प्रकल्प / यंत्रसामग्री किंमत (₹)',
    calcCategoryLabel: 'लाभार्थी प्रवर्ग',
    estimatedSubsidyLabel: 'अंदाजित शासकीय अनुदान',
    farmerShareLabel: 'शेतकरी / उद्योजक स्व-हिस्सा',
    applySchemeBtn: 'अधिकृत पोर्टलवर अर्ज करा',

    // Transporter
    transporterTitle: 'स्थानिक ऊस बायोमास वाहतूकदार',
    transporterSubtitle: 'ट्रॅक्टर ट्रॉली व टिपर ट्रक असलेले महाराष्ट्रातील खात्रीशीर स्थानिक वाहतूकदार',
    callNowBtn: 'कॉल करा',
    
    // Rate Modal
    rateExperience: 'रेटिंग व अनुभव नोंदवा',
    submitRating: 'रेटिंग सबमिट करा',
    ratingStarsLabel: 'सेवा गुणवत्ता रेटिंग',
    feedbackPlaceholder: 'काटा अचूकता, वेळेवर पैसे मिळणे आणि वाहतूक वेळेबाबत आपला अभिप्राय द्या...',

    // GIS Map
    mapTitle: 'भौगोलिक वाहतूक मार्ग व खरेदी नकाशा (GIS)',
    mapSubtitle: 'शेताचे ठिकाण, १० किमी संकलन बफर, ५० किमी वाहतूक रिंग आणि थेट ट्रक हालचालींचा नकाशा.',
    streetsLayer: 'गुगल रस्ता नकाशा',
    satelliteLayer: 'उपग्रह चित्र (Satellite)',
    terrainLayer: 'जमीन रचना (Terrain)',
    nightLayer: 'डार्क मोड (Night)',
    trafficToggle: 'हायवे कॉरिडोर्स',
    radius10Toggle: '१० किमी संकलन बफर',
    radius50Toggle: '५० किमी वाहतूक रिंग',
    truckSimToggle: 'थेट ट्रक हालचाली',

    // Farmer & Industry Dashboard & Carbon Estimator
    farmerDashboardTab: 'माझे प्रोफाईल व कार्बन क्रेडिट',
    industryProfileTab: 'खरेदी डॅशबोर्ड व प्रोफाईल',
    farmerStockTab: 'बायोमास साठा व मॅचिंग',
    industrySourcingTab: 'मागणी व शेतकरी खरेदी',
    carbonEstimatorTitle: 'कार्बन क्रेडिट अंदाज (केवळ माहितीसाठी)',
    carbonEstimatorSubtitle: 'पाचट न जाळल्यामुळे किंवा कोजनरेशन/बायोगॅस वापरामुळे मिळणारे अंदाजित कार्बन क्रेडिट',
    ratingsReceivedTitle: 'उद्योगांकडून मिळालेले रेटिंग व अभिप्राय',
    transactionsHistoryTitle: 'मागील बायोमास व्यवहार इतिहास',
    makePaymentBtn: 'शेतकऱ्याला पेमेंट करा',
    rateFarmerBtn: 'शेतकऱ्याला रेटिंग द्या',
    postRequirementBtn: 'बायोमास मागणी नोंदवा',
    mandatoryCarbonDisclaimer: 'अंदाजित CO2e क्षमता: [X] टन (~₹[Y] सध्याच्या ₹८००-१२००/टन बाजारभावानुसार). हा केवळ अंदाज आहे — प्रत्यक्ष कार्बन क्रेडिट मिळवण्यासाठी प्रमाणित FPO/ॲग्रीगेटरमार्फत नोंदणी आणि त्रयस्थ पडताळणी आवश्यक आहे. हे या प्लॅटफॉर्मवरून थेट दिले जात नाही.',
    calculateEstimateBtn: 'कार्बन क्रेडिट क्षमता मोजा',
    totalAvoidedCo2: 'एकूण टाळलेले हरितगृह वायू उत्सर्जन',
    estimatedCarbonRevenue: 'अंदाजित कार्बन क्रेडिट मूल्य',
    selectWasteForCalc: 'बायोमास अवशेष प्रकार निवडा',
    selectIndustryForCalc: 'उद्योगाचा प्रकार निवडा',
    quantityForCalc: 'बायोमास प्रमाण (टन)'
  },

  hi: {
    appName: 'SugarLoop',
    appSubtitle: 'गन्ने के अवशेषों के लिए सर्वश्रेष्ठ औद्योगिक उपयोग, परिवहन लागत व BGE-M3 सेमांटिक मूल्यांकन',
    farmerRole: 'किसान पोर्टल',
    industryRole: 'उद्योग / प्रसंस्करण इकाइयाँ',
    aggregationHub: 'किसान समूह एकत्रीकरण',
    govtSchemes: 'सरकारी योजनाएं',
    switchRole: 'भूमिका बदलें',
    logout: 'लॉग आउट',
    languageLabel: 'भाषा चुनें',
    activeFacilitiesBadge: 'सक्रिय खरीदार इकाइयाँ',
    liveGisCorridors: 'लाइव जीआईएस परिवहन कॉरिडोर',
    loggedInAs: 'लॉगिन उपयोगकर्ता',
    navHowItWorks: 'यह कैसे काम करता है',
    navWasteTypes: 'कचरे के प्रकार',
    navGovSchemes: 'सरकारी योजनाएं',
    navSignIn: 'साइन इन',
    navHome: 'होम',

    // Hero & Landing Page
    heroBadge: 'स्मार्ट बायोमास मैचिंग',
    heroTitle1: 'अपने गन्ने के बायोमास को सही उद्योग से जोड़ें —',
    heroTitleHighlight: 'तुरंत',
    heroSubtitle: 'SugarLoop किसानों और चीनी मिलों को नजदीकी उद्योगों — सह-उत्पादन बिजली संयंत्र, इथेनॉल डिस्टिलरी, बायो-सीएनजी आदि से सीधे जोड़ता है।',
    heroBtnFarmer: 'मैं एक किसान हूँ',
    heroBtnIndustry: 'मैं एक उद्योग हूँ',
    heroLiveMatchTitle: 'लाइव मैच (Live)',
    heroLiveMatchSample: 'बगास — 42 टन',
    heroLiveMatchLocation: 'सोलापुर जिला, महाराष्ट्र',
    heroLiveMatchFound: '3 उद्योग मिले · सर्वश्रेष्ठ: कोजेन प्लांट',
    howItWorksHeading: 'SugarLoop कैसे काम करता है',
    howItWorksSub: 'महाराष्ट्र के गन्ना क्षेत्र के लिए 3-चरणीय आधुनिक जैव-अर्थव्यवस्था प्रणाली',
    step1Title: '1. अपने बायोमास का विवरण दें',
    step1Desc: 'किसान अपने पास उपलब्ध अवशेष (बगास, सूखी पत्तियां, प्रेस मड) और तालुका दर्ज करते हैं। उद्योग अपनी दैनिक मांग बताते हैं।',
    step2Title: '2. स्मार्ट जीआईएस व लाभ विश्लेषण',
    step2Desc: 'सटीक दूरी (₹15/किमी/टन), जैव-रासायनिक अनुकूलता और किसान का शुद्ध लाभ तुरंत विश्लेषित होता है।',
    step3Title: '3. सीधी बिक्री व सरकारी लाभ',
    step3Desc: 'उद्योग प्रबंधकों से सीधा संपर्क, 10 किमी किसान समूह एकत्रीकरण और SATAT योजना के तहत ₹46-54/किग्रा सीएनजी सब्सिडी का लाभ।',
    wasteTypesHeading: 'गन्ना अवशेष मूल्यवर्धन के औद्योगिक मार्ग',
    wasteTypesSub: 'गन्ने की फसल के हर हिस्से से अधिकतम आय और शून्य प्रदूषण',
    wasteBagasseTitle: 'गन्ने की खोई / बगास (Bagasse)',
    wasteBagasseDesc: 'रस निकालने के बाद बचा रेशेदार भाग। सह-उत्पादन बिजली बॉयलरों, बायो-सीएनजी, पर्यावरण-अनुकूल बर्तनों व कागज निर्माण हेतु।',
    wasteTrashTitle: 'गन्ने की सूखी पत्तियां / भूसा (Cane Trash)',
    wasteTrashDesc: 'कटाई के बाद खेत में बची पत्तियां। जलाने के बजाय बायो-सीएनजी, ब्रिकेट्स या मल्चिंग के लिए अत्यंत लाभकारी।',
    wastePressMudTitle: 'प्रेस मड / मैली (Filter Cake)',
    wastePressMudDesc: 'चीनी शोधन से प्राप्त कार्बनिक कीचड़। समृद्ध जैविक खाद निर्माण और बायो-सीएनजी उत्पादन हेतु सर्वोत्तम कच्चा माल।',
    wasteMolassesTitle: 'शीरा / मोलासेस (Molasses)',
    wasteMolassesDesc: 'चीनी रवे बनने के बाद बचा तरल। 20% इथेनॉल सम्मिश्रण (EBP) और पोटाश उर्वरक निष्कर्षण के लिए प्रमुख स्त्रोत।',

    // Auth / Login Modal
    authModalTitle: 'SugarLoop प्रवेश एवं पंजीकरण',
    authModalSubtitle: 'महाराष्ट्र के किसानों और बायोएनर्जी संयंत्रों से जुड़ने के लिए लॉगिन करें',
    existingUserTab: 'पहले से पंजीकृत (लॉग इन करें)',
    newUserTab: 'नए उपयोगकर्ता? (खाता बनाएं)',
    signInBtn: 'लॉगिन करें और डैशबोर्ड खोलें',
    registerBtn: 'पंजीकरण पूरा करें और प्रवेश करें',
    quickDemoHint: 'परीक्षण के लिए त्वरित प्रोफाइल:',
    termsNotice: 'आगे बढ़कर आप महाराष्ट्र की स्वच्छ हवा और चक्रीय जैव-अर्थव्यवस्था पहल में शामिल हो रहे हैं।',
    userNotFoundAlert: 'प्रोफाइल नहीं मिली। कृपया नाम और मोबाइल जांचें या नया पंजीकरण करें।',
    welcomeBack: 'वापसी पर स्वागत है',

    // Legacy Login Keys
    loginTitle: 'SugarLoop लॉगिन व भूमिका चयन',
    loginSubtitle: 'महाराष्ट्र गन्ना बेल्ट के लिए नियम-आधारित औद्योगिक मिलान और BGE-M3 न्यूरल बायोमास मूल्यवर्धन प्रणाली',
    loginWelcomeBadge: 'गन्ना बायोमास समृद्धि एवं स्वच्छ ऊर्जा पहल',
    chooseRoleTitle: 'अपनी प्रणाली भूमिका चुनें',
    chooseRoleSubtitle: 'अपनी आवश्यकता के अनुसार उपयुक्त विकल्प चुनें और अनुकूलित सुविधाओं का लाभ लें',
    farmerRoleTitle: 'किसान / बायोमास आपूर्तिकर्ता',
    farmerRoleDesc: 'क्या आपके पास गन्ने की सूखी पत्तियां (पाचट), बगास, प्रेस मड या शीरा (मोलासेस) है? तुरंत लाभ गणना करें, खरीदार खोजें और परिवहन बुक करें।',
    farmerRoleFeature1: 'लाभ व परिवहन लागत का सटीक विश्लेषण (₹/टन)',
    farmerRoleFeature2: '10 किमी किसान समूह एकत्रीकरण व कार्बन क्रेडिट आय',
    industryRoleTitle: 'उद्योग / चीनी मिल / बायो-सीएनजी इकाई',
    industryRoleDesc: 'सह-उत्पादन बिजली संयंत्र, बायो-सीएनजी, पेपर मिल या डिस्टिलरी संचालित कर रहे हैं? स्थानीय किसान समूहों से निरंतर कच्चा माल प्राप्त करें।',
    industryRoleFeature1: 'प्रसंस्करण क्षमता एवं खरीद मूल्य पंजीकरण',
    industryRoleFeature2: 'निकटवर्ती किसानों से सीधी आपूर्ति व ट्रांसपोर्टर समन्वय',
    quickDemoLoginTitle: 'त्वरित डेमो लॉगिन (1-क्लिक)',
    customLoginTitle: 'अपनी जानकारी भरकर लॉगिन करें',
    demoFarmer1: 'बालासाहेब पाटिल (कोल्हापुर • 45 टन बगास)',
    demoFarmer2: 'रमेश देशमुख (सतारा • 28 टन गन्ने का भूसा/पाचट)',
    demoIndustry1: 'किसानबायो ग्रीन फ्यूल्स बायो-सीएनजी (सांगली • 120 टन/दिन)',
    demoIndustry2: 'सह्याद्री शुगर एवं कोजेन प्लांट (कोल्हापुर • 250 टन/दिन)',
    fullNameLabel: 'पूरा नाम / प्रतिनिधि',
    phoneLabel: 'मोबाइल नंबर / व्हाट्सएप',
    districtLabel: 'जिला',
    talukaLabel: 'तालुका',
    wasteStreamLabel: 'प्रमुख उपलब्ध बायोमास प्रकार',
    quantityEstLabel: 'अनुमानित मात्रा (टन)',
    organizationLabel: 'कंपनी / इकाई का नाम',
    industryTypeSelectLabel: 'उद्योग प्रकार',
    capacityPerDayLabel: 'दैनिक बायोमास मांग (टन/दिन)',
    enterPortalBtn: 'SugarLoop पोर्टल में प्रवेश करें',
    loginTrustBadge: 'SATAT, PM-PRANAM और MNRE दिशानिर्देशों के अनुरूप',

    // Farmer Form
    farmerFormTitle: 'गन्ना बायोमास विवरण एवं मैचिंग फॉर्म',
    farmerFormSubtitle: 'अपने खेत का स्थान, अवशेष का प्रकार और मात्रा दर्ज करके सर्वोत्तम औद्योगिक विकल्प खोजें।',
    farmerNameLabel: 'किसान का नाम',
    contactNumberLabel: 'संपर्क मोबाइल नंबर',
    wasteTypeLabel: 'अवशेष का प्रकार',
    quantityLabel: 'उपलब्ध मात्रा',
    unitLabel: 'मात्रा इकाई',
    locationLabel: 'खेत का स्थान / तालुका',
    gpsDetectBtn: 'जीपीएस लोकेशन प्राप्त करें',
    gpsDetecting: 'जीपीएस लोकेशन खोजी जा रही है...',
    gpsSuccessMsg: 'जीपीएस लोकेशन सफलतापूर्वक दर्ज हुई!',
    availabilityLabel: 'उपलब्धता समय',
    processingLabel: 'प्रसंस्करण स्थिति',
    moistureLabel: 'नमी की स्थिति',
    findMatchesBtn: 'सर्वोत्तम उद्योग खोजें (Match)',
    acresToTonsEstimate: 'एकड़ के आधार पर अनुमानित टन भार',
    
    // Units & options
    tonsUnit: 'टन (Tons)',
    acresUnit: 'कटाई रकबा (Acres)',
    readyNow: 'अभी तैयार (Ready now)',
    thisWeek: 'इस सप्ताह (This week)',
    in2Weeks: '2 सप्ताह में (In 2 weeks)',
    wet: 'गीला (नमी > 45%)',
    dry: 'सूखा (नमी < 20%)',
    baledShredded: 'गांठ बंधी / कटी हुई (Baled-Shredded)',
    loose: 'खुली / बिखरी हुई (Loose)',
    
    // Voice & AI Neural Assistant
    voiceAssistPrompt: 'हिंदी / मराठी / अंग्रेजी में बोलने के लिए माइक बटन दबाएं',
    voiceAssistListening: 'आपकी आवाज सुनी जा रही है...',
    voiceAssistStop: 'आवाज संसाधित की जा रही है...',
    aiSuggestionHeader: 'BAAI/bge-m3 न्यूरल सिमेंटिक इंजन',
    aiSuggestionSubtitle: 'बहुभाषी (मराठी • हिंदी • अंग्रेजी) • 1024-डी वेक्टर • सटीक उद्योग मिलान',
    aiSearchPlaceholder: 'हिंदी में पूछें (उदा. गीला बगास बायो-सीएनजी को देना / गन्ने की मैली से खाद / ब्रिकेटिंग प्लांट)...',
    aiAlignBtn: 'खोजें (M3)',
    sampleIntentsLabel: 'नमूना खोज वाक्य:',
    resetQueryBtn: 'रीसेट करें',
    huggingFaceBadge: 'हगिंगफेस मॉडल',

    // Output screen
    resultsTitle: 'अनुकूलित औद्योगिक सिफारिशें',
    resultsSubtitle: 'लाभ, परिवहन दूरी और BGE-M3 न्यूरल स्कोर के आधार पर क्रमित सूची।',
    topMatchesHeader: 'शीर्ष 3 अनुशंसित औद्योगिक विकल्प',
    rankBadge: 'रैंक',
    bestValueBadge: 'सर्वोत्तम विकल्प #1',
    distanceLabel: 'दूरी',
    priceOfferedLabel: 'प्रस्तावित मूल्य',
    netScoreLabel: 'कुल मैच स्कोर',
    scoreBreakdownLabel: 'स्कोर विवरण',
    profitLine: 'सकल आय (Profit)',
    transportCostLine: 'परिवहन लागत (₹15/किमी/टन)',
    envBenefitLine: 'पर्यावरणीय लाभ',
    setupCostLine: 'निवेश/सेटअप लागत',
    carbonCreditHeader: 'कार्बन क्रेडिट अनुमान (बचाया गया उत्सर्जन)',
    carbonDisclaimer: 'खेत में जलाने से रोककर जैव-ऊर्जा में उपयोग करने पर मिलने वाले कार्बन क्रेडिट।',
    transportOptionsHeader: 'परिवहन विकल्प चुनें',
    selfTransportBtn: 'मैं स्वयं परिवहन करूंगा',
    connectTransporterBtn: 'ट्रांसपोर्टर से संपर्क कराएं',
    rateFacilityBtn: 'अनुभव रेटिंग दें',
    beyondIdealRadiusWarning: 'सूचना: दूरी 50 किमी से अधिक है। परिवहन व्यय बढ़ने से शुद्ध लाभ कम हो सकता है।',
    bgeM3DenseMatch: 'BGE-M3 मैच',
    biochemicalFit: 'बायोकेमिकल अनुकूलता',
    offeredRate: 'फैक्ट्री खरीद दर',
    
    // Loose warning
    looseResidueWarningTitle: 'खेत में ही प्रबंधन की सलाह (खुली पत्तियां)',
    looseResidueDesc: 'खुली पत्तियों का आयतन अधिक और घनत्व कम होने से ढुलाई लागत (₹15/किमी/टन) बहुत बढ़ जाती है। गांठ बनाए बिना दूर भेजना अलाभकारी है।',
    shreddingOption: 'विकल्प 1: ट्रैक्टर श्रेडर किराए पर लें (महाडीबीटी 50-80% अनुदान) और गांठ बनाकर ब्रिकेटिंग/सीएनजी प्लांट को बेचें।',
    mulchingOption: 'विकल्प 2: खेत में ही मल्चिंग करके मिट्टी का जैविक कार्बन और नमी बढ़ाएं।',
    compostingOption: 'विकल्प 3: प्रेस मड व जैविक कल्चर मिलाकर खेत पर उत्तम खाद तैयार करें।',
    
    // Industry Form
    industryTitle: 'उद्योग एवं चीनी मिल नियंत्रण केंद्र',
    industrySubtitle: 'पंजीकृत इकाइयां देखें, नया बायोमास संयंत्र पंजीकृत करें या किसानों से उपलब्ध आपूर्ति जांचें।',
    directoryTab: 'सक्रिय इकाइयां',
    registerTab: 'नई इकाई पंजीकरण',
    farmerSupplyTab: 'किसान आपूर्ति पाइपलाइन',
    filterAll: 'सभी अवशेष प्रकार',
    searchFacilityPlaceholder: 'इकाई का नाम, जिला या तकनीक खोजें...',
    filterByWasteLabel: 'अवशेष प्रकार से फिल्टर करें:',
    industryFormTitle: 'नई उद्योग / बायोमास इकाई पंजीकृत करें',
    facilityNameLabel: 'इकाई का नाम',
    industryTypeLabel: 'उद्योग प्रकार (Industry Type)',
    subTypeLabel: 'उप-प्रकार (Sub-type)',
    wasteAcceptedLabel: 'स्वीकार्य अवशेष प्रकार',
    capacityLabel: 'प्रसंस्करण क्षमता',
    minQuantityLabel: 'न्यूनतम स्वीकार्य मात्रा (टन)',
    offeredPriceLabel: 'खरीद मूल्य प्रति टन (₹)',
    contactPersonLabel: 'संपर्क अधिकारी / प्रबंधक',
    facilityPhoneLabel: 'मोबाइल / संपर्क नंबर',
    addFacilityBtn: 'इकाई पंजीकृत करें',
    facilityRegisteredSuccess: 'आपकी इकाई SugarLoop पोर्टल पर सफलतापूर्वक पंजीकृत हो गई है!',
    existingFacilities: 'सक्रिय बायोमास खरीदार उद्योग',
    nearbyFarmerSupplyTitle: 'निकटवर्ती किसानों के पास उपलब्ध सीधी बायोमास आपूर्ति',
    nearbyFarmerSupplyDesc: 'आपकी इकाई के आसपास गन्ने के अवशेष बेचने के इच्छुक किसान।',
    connectWithFarmerBtn: 'किसान से संपर्क करें',
    farmerAvailableTons: 'उपलब्ध मात्रा',
    farmerDistance: 'इकाई से दूरी',
    callFarmer: 'कॉल करें',
    
    // Aggregation Hub
    aggregationTitle: 'गन्ना बायोमास किसान समूह एकत्रीकरण केंद्र',
    aggregationSubtitle: 'कम मात्रा (5-15 टन) वाले छोटे किसान 10 किमी दायरे में मिलकर कारखानों की 20-30 टन की न्यूनतम मात्रा पूरी कर सकते हैं।',
    selectWasteToPool: 'एकत्रित करने के लिए अवशेष चुनें:',
    aggregationFormulaTitle: 'समूह एकत्रीकरण लाभ सूत्र',
    aggregationFormulaDesc: 'समूह बनाने से परिवहन लागत में 35% कमी आती है और कारखानों से ₹200 से ₹400 प्रति टन अधिक मूल्य मिलता है।',
    clusterCardTitle: 'स्थानीय किसान समूह केंद्र',
    pooledTons: 'कुल एकत्रित बायोमास',
    farmersCount: 'शामिल किसान संख्या',
    joinPoolBtn: 'इस समूह में शामिल हों',
    poolSuccessMsg: 'आप किसान समूह में शामिल हो गए हैं! आपकी फसल के अवशेष पड़ोसियों के साथ मिलकर भेजे जाएंगे।',
    costReductionEst: 'परिवहन व्यय बचत',
    
    // Schemes Dashboard
    schemesTitle: 'सरकारी योजनाएं, अनुदान व हरित ऋण',
    schemesSubtitle: 'गन्ने के अवशेषों से ऊर्जा व मूल्य संवर्धन हेतु केंद्र व राज्य सरकार की योजनाएं (SATAT, PM-PRANAM, महाडीबीटी, AIF 3% ब्याज छूट)।',
    subtabSchemes: 'केंद्र व राज्य सरकारी अनुदान',
    subtabLoans: 'AIF व बैंक हरित कृषि ऋण',
    subtabTerms: 'बायोइकोनॉमी शब्दावली',
    subtabCalculator: 'सब्सिडी कैलकुलेटर',
    subsidyCalculatorTitle: 'कृषि यंत्र व प्लांट सब्सिडी अनुमान',
    calcEquipmentLabel: 'मशीनरी या प्लांट का प्रकार चुनें',
    calcCostLabel: 'कुल उपकरण/प्लांट लागत (₹)',
    calcCategoryLabel: 'लाभार्थी श्रेणी',
    estimatedSubsidyLabel: 'अनुमानित सरकारी अनुदान (सब्सिडी)',
    farmerShareLabel: 'किसान / उद्यमी का अपना हिस्सा',
    applySchemeBtn: 'आधिकारिक आवेदन पोर्टल',

    // Transporter
    transporterTitle: 'स्थानीय गन्ना बायोमास ट्रांसपोर्टर',
    transporterSubtitle: 'ट्रैक्टर ट्रॉली और टिपर ट्रकों के साथ सत्यापित स्थानीय ट्रांसपोर्टर',
    callNowBtn: 'कॉल करें',
    
    // Rate Modal
    rateExperience: 'रेटिंग व अनुभव साझा करें',
    submitRating: 'रेटिंग सबमिट करें',
    ratingStarsLabel: 'सेवा गुणवत्ता रेटिंग',
    feedbackPlaceholder: 'तौल की शुद्धता, समय पर भुगतान और परिवहन की समयबद्धता पर अपनी राय दें...',

    // GIS Map
    mapTitle: 'भौगोलिक परिवहन कॉरिडोर एवं सोर्सिंग मानचित्र (GIS)',
    mapSubtitle: 'खेत का स्थान, 10 किमी एकत्रीकरण दायरा, 50 किमी ढुलाई दायरा और लाइव ट्रक रूट का नक्शा।',
    streetsLayer: 'गूगल सड़क नक्शा',
    satelliteLayer: 'उपग्रह चित्र (Satellite)',
    terrainLayer: 'धरातल बनावट (Terrain)',
    nightLayer: 'डार्क मोड (Night)',
    trafficToggle: 'राजमार्ग कॉरिडोर',
    radius10Toggle: '10 किमी समूह दायरा',
    radius50Toggle: '50 किमी ढुलाई रिंग',
    truckSimToggle: 'लाइव ट्रक आवागमन',

    // Farmer & Industry Dashboard & Carbon Estimator
    farmerDashboardTab: 'मेरी प्रोफाइल व कार्बन क्रेडिट',
    industryProfileTab: 'खरीद डैशबोर्ड व प्रोफाइल',
    farmerStockTab: 'बायोमास स्टॉक व मैचिंग',
    industrySourcingTab: 'मांग व किसान खरीद',
    carbonEstimatorTitle: 'कार्बन क्रेडिट अनुमान (केवल जानकारी हेतु)',
    carbonEstimatorSubtitle: 'अवशेष न जलाने अथवा स्वच्छ ऊर्जा में उपयोग पर मिलने वाला अनुमानित कार्बन क्रेडिट',
    ratingsReceivedTitle: 'उद्योगों द्वारा दी गई रेटिंग व समीक्षा',
    transactionsHistoryTitle: 'पिछले बायोमास खरीद-बिक्री लेनदेन का इतिहास',
    makePaymentBtn: 'किसान को भुगतान करें',
    rateFarmerBtn: 'किसान को रेटिंग दें',
    postRequirementBtn: 'बायोमास मांग दर्ज करें',
    mandatoryCarbonDisclaimer: 'अनुमानित CO2e क्षमता: [X] टन (~₹[Y] वर्तमान ₹800-1200/टन बाजार दर पर). यह केवल एक अनुमान है — वास्तविक कार्बन क्रेडिट जारी करने के लिए प्रमाणित एफपीओ/एग्रीगेटर के माध्यम से नामांकन और तीसरे पक्ष के सत्यापन की आवश्यकता होती है। इस प्लेटफॉर्म के माध्यम से सीधे भुगतान नहीं किया जाता है।',
    calculateEstimateBtn: 'कार्बन क्रेडिट क्षमता की गणना करें',
    totalAvoidedCo2: 'कुल बचाया गया ग्रीनहाउस गैस उत्सर्जन',
    estimatedCarbonRevenue: 'अनुमानित कार्बन क्रेडिट मूल्यांकन',
    selectWasteForCalc: 'बायोमास अवशेष प्रकार चुनें',
    selectIndustryForCalc: 'गंतव्य उद्योग प्रकार चुनें',
    quantityForCalc: 'बायोमास मात्रा (टन)'
  }
};
