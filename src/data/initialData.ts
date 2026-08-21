import {
  FarmerEntry,
  IndustryFacility,
  LocationPoint,
  TransporterContact,
  GovernmentScheme,
  WasteType,
  IndustryType,
  TransactionRecord,
  FarmerRatingReview,
  IndustryRequirement
} from '../types';

export const MAHARASHTRA_LOCATIONS: LocationPoint[] = [
  { name: 'Shirol Village', taluka: 'Shirol', district: 'Kolhapur', lat: 16.7167, lng: 74.5958 },
  { name: 'Kagal Industrial Area', taluka: 'Kagal', district: 'Kolhapur', lat: 16.5772, lng: 74.3164 },
  { name: 'Hatkanangale Agro Cluster', taluka: 'Hatkanangale', district: 'Kolhapur', lat: 16.7456, lng: 74.4452 },
  { name: 'Karveer Sugar Belt', taluka: 'Karveer', district: 'Kolhapur', lat: 16.6944, lng: 74.2217 },
  { name: 'Walwa Farms', taluka: 'Walwa', district: 'Sangli', lat: 17.0617, lng: 74.2678 },
  { name: 'Miraj Agri Zone', taluka: 'Miraj', district: 'Sangli', lat: 16.8222, lng: 74.6467 },
  { name: 'Shirala Agro Region', taluka: 'Shirala', district: 'Sangli', lat: 16.9833, lng: 74.1333 },
  { name: 'Baramati Cane Zone', taluka: 'Baramati', district: 'Pune', lat: 18.1517, lng: 74.5772 },
  { name: 'Daund Sugar Basin', taluka: 'Daund', district: 'Pune', lat: 18.4639, lng: 74.5806 },
  { name: 'Indapur Bio-Cluster', taluka: 'Indapur', district: 'Pune', lat: 18.1158, lng: 75.0278 },
  { name: 'Karad Valley', taluka: 'Karad', district: 'Satara', lat: 17.2889, lng: 74.1833 },
  { name: 'Phaltan Agro Park', taluka: 'Phaltan', district: 'Satara', lat: 17.9861, lng: 74.4333 },
  { name: 'Pandharpur Belt', taluka: 'Pandharpur', district: 'Solapur', lat: 17.6778, lng: 75.3278 },
  { name: 'Malshiras Cane Area', taluka: 'Malshiras', district: 'Solapur', lat: 17.7500, lng: 74.9000 },
];

export const INITIAL_FARMERS: FarmerEntry[] = [
  {
    id: 'farmer-1',
    farmerName: 'Ramesh Patil',
    contactNumber: '+91 98220 14589',
    wasteType: 'Bagasse',
    quantityUnit: 'Tons',
    rawQuantity: 45,
    quantityTons: 45,
    location: MAHARASHTRA_LOCATIONS[0], // Shirol
    availability: 'Ready now',
    bagasseMoisture: 'Dry',
    dateAdded: '2026-08-18',
  },
  {
    id: 'farmer-2',
    farmerName: 'Anand Shinde',
    contactNumber: '+91 94231 88412',
    wasteType: 'Field Residue (Trash / Tops / Leaves)',
    quantityUnit: 'Acres Harvested',
    rawQuantity: 8,
    quantityTons: 80, // 8 acres * 10 tons/acre = 80 tons
    acres: 8,
    location: MAHARASHTRA_LOCATIONS[2], // Hatkanangale (close to Shirol)
    availability: 'Ready now',
    fieldResidueProcessing: 'Baled-Shredded',
    dateAdded: '2026-08-19',
  },
  {
    id: 'farmer-3',
    farmerName: 'Sanjay Deshmukh',
    contactNumber: '+91 98901 23411',
    wasteType: 'Press Mud',
    quantityUnit: 'Tons',
    rawQuantity: 28,
    quantityTons: 28,
    location: MAHARASHTRA_LOCATIONS[4], // Walwa
    availability: 'This week',
    dateAdded: '2026-08-17',
  },
  {
    id: 'farmer-4',
    farmerName: 'Vikas Jadhav',
    contactNumber: '+91 97632 99810',
    wasteType: 'Molasses / Spent Wash',
    quantityUnit: 'Tons',
    rawQuantity: 35,
    quantityTons: 35,
    location: MAHARASHTRA_LOCATIONS[7], // Baramati
    availability: 'Ready now',
    dateAdded: '2026-08-20',
  },
  {
    id: 'farmer-5',
    farmerName: 'Balu Chavan',
    contactNumber: '+91 91584 77123',
    wasteType: 'Bagasse',
    quantityUnit: 'Tons',
    rawQuantity: 15,
    quantityTons: 15,
    location: MAHARASHTRA_LOCATIONS[0], // Shirol (Within 10km of Hatkanangale/Shirol for aggregation demo)
    availability: 'Ready now',
    bagasseMoisture: 'Dry',
    dateAdded: '2026-08-20',
  },
  {
    id: 'farmer-6',
    farmerName: 'Dattatray Gaikwad',
    contactNumber: '+91 98812 66324',
    wasteType: 'Bagasse',
    quantityUnit: 'Tons',
    rawQuantity: 20,
    quantityTons: 20,
    location: MAHARASHTRA_LOCATIONS[2], // Hatkanangale
    availability: 'Ready now',
    bagasseMoisture: 'Dry',
    dateAdded: '2026-08-19',
  },
  {
    id: 'farmer-7',
    farmerName: 'Sunil Jagtap',
    contactNumber: '+91 94220 55198',
    wasteType: 'Field Residue (Trash / Tops / Leaves)',
    quantityUnit: 'Acres Harvested',
    rawQuantity: 4,
    quantityTons: 40,
    acres: 4,
    location: MAHARASHTRA_LOCATIONS[8], // Daund
    availability: 'This week',
    fieldResidueProcessing: 'Loose',
    dateAdded: '2026-08-19',
  },
  {
    id: 'farmer-8',
    farmerName: 'Kiran More',
    contactNumber: '+91 98234 11092',
    wasteType: 'Press Mud',
    quantityUnit: 'Tons',
    rawQuantity: 50,
    quantityTons: 50,
    location: MAHARASHTRA_LOCATIONS[10], // Karad
    availability: 'In 2 weeks',
    dateAdded: '2026-08-16',
  },
  {
    id: 'farmer-9',
    farmerName: 'Mahadev Kadam',
    contactNumber: '+91 97654 33210',
    wasteType: 'Field Residue (Trash / Tops / Leaves)',
    quantityUnit: 'Tons',
    rawQuantity: 65,
    quantityTons: 65,
    location: MAHARASHTRA_LOCATIONS[1], // Kagal
    availability: 'Ready now',
    fieldResidueProcessing: 'Baled-Shredded',
    dateAdded: '2026-08-20',
  }
];

export const INITIAL_INDUSTRIES: IndustryFacility[] = [
  {
    id: 'ind-1',
    facilityName: 'Kolhapur Green Cogen Energy Ltd.',
    industryType: 'Cogeneration Plant',
    subTypeLabel: 'Small-Medium Scale',
    location: MAHARASHTRA_LOCATIONS[1], // Kagal (near Kolhapur)
    wasteTypesAccepted: ['Bagasse'],
    capacity: 250,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 2450,
    minimumQuantityAccepted: 20,
    contactPerson: 'Suresh Sawant (Plant Mgr)',
    phone: '+91 231 268 9012',
    ratingAverage: 4.8,
    ratingCount: 34
  },
  {
    id: 'ind-2',
    facilityName: 'Sahyadri BioCNG Clean Energy Infra',
    industryType: 'Biogas-BioCNG Plant',
    subTypeLabel: 'Startup',
    location: MAHARASHTRA_LOCATIONS[2], // Hatkanangale
    wasteTypesAccepted: ['Bagasse', 'Press Mud', 'Molasses / Spent Wash', 'Field Residue (Trash / Tops / Leaves)'],
    capacity: 120,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 2300,
    minimumQuantityAccepted: 15,
    contactPerson: 'Dr. Nikhil Kulkarni',
    phone: '+91 94220 77612',
    ratingAverage: 4.9,
    ratingCount: 52
  },
  {
    id: 'ind-3',
    facilityName: 'Panchganga Pulp & Paper Mills',
    industryType: 'Paper-Pulp Mill',
    subTypeLabel: 'Small-Medium Scale',
    location: MAHARASHTRA_LOCATIONS[0], // Shirol
    wasteTypesAccepted: ['Bagasse'],
    capacity: 180,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 2150,
    minimumQuantityAccepted: 30,
    contactPerson: 'Mahesh Ghatge',
    phone: '+91 2322 254100',
    ratingAverage: 4.6,
    ratingCount: 28
  },
  {
    id: 'ind-4',
    facilityName: 'Baramati Eco-Board & Particleboard Ltd.',
    industryType: 'Particleboard Manufacturer',
    subTypeLabel: 'Small-Medium Scale',
    location: MAHARASHTRA_LOCATIONS[7], // Baramati
    wasteTypesAccepted: ['Bagasse'],
    capacity: 90,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 2200,
    minimumQuantityAccepted: 25,
    contactPerson: 'Rajendra Pawar',
    phone: '+91 2112 245600',
    ratingAverage: 4.5,
    ratingCount: 19
  },
  {
    id: 'ind-5',
    facilityName: 'Kranti Bio-Fertilizers & Compost Unit',
    industryType: 'Composting-Bio-fertilizer Unit',
    subTypeLabel: 'Micro Processor',
    location: MAHARASHTRA_LOCATIONS[4], // Walwa (Sangli)
    wasteTypesAccepted: ['Press Mud'],
    capacity: 75,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 1650,
    minimumQuantityAccepted: 10,
    contactPerson: 'Vishwasrao Patil',
    phone: '+91 2342 267118',
    ratingAverage: 4.7,
    ratingCount: 41
  },
  {
    id: 'ind-6',
    facilityName: 'Deccan Agro Briquettes & Pellets',
    industryType: 'Briquette-Pellet Manufacturer',
    subTypeLabel: 'Startup',
    location: MAHARASHTRA_LOCATIONS[5], // Miraj
    wasteTypesAccepted: ['Field Residue (Trash / Tops / Leaves)'],
    capacity: 60,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 1900,
    minimumQuantityAccepted: 15,
    contactPerson: 'Pravin Joshi',
    phone: '+91 98908 44102',
    ratingAverage: 4.6,
    ratingCount: 22
  },
  {
    id: 'ind-7',
    facilityName: 'Shree Someshwar Green Bio-Ethanol Distillery',
    industryType: 'Ethanol Distillery',
    subTypeLabel: 'Small-Medium Scale',
    location: MAHARASHTRA_LOCATIONS[8], // Daund / Baramati border
    wasteTypesAccepted: ['Molasses / Spent Wash'],
    capacity: 200,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 2700,
    minimumQuantityAccepted: 20,
    contactPerson: 'Arun Jagtap',
    phone: '+91 2117 262300',
    ratingAverage: 4.8,
    ratingCount: 39
  },
  {
    id: 'ind-8',
    facilityName: 'Vanguard Eco-Packaging & Tableware',
    industryType: 'Packaging-Tableware Manufacturer',
    subTypeLabel: 'Startup',
    location: MAHARASHTRA_LOCATIONS[3], // Karveer / Kolhapur
    wasteTypesAccepted: ['Bagasse'],
    capacity: 50,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 2350,
    minimumQuantityAccepted: 10,
    contactPerson: 'Sneha Chougule',
    phone: '+91 98224 88910',
    ratingAverage: 4.7,
    ratingCount: 16
  },
  {
    id: 'ind-9',
    facilityName: 'Krishna Valley BioCNG & CBG Hub',
    industryType: 'Biogas-BioCNG Plant',
    subTypeLabel: 'Small-Medium Scale',
    location: MAHARASHTRA_LOCATIONS[10], // Karad
    wasteTypesAccepted: ['Bagasse', 'Press Mud', 'Molasses / Spent Wash', 'Field Residue (Trash / Tops / Leaves)'],
    capacity: 150,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 2250,
    minimumQuantityAccepted: 20,
    contactPerson: 'Pradeep Thorat',
    phone: '+91 2164 223450',
    ratingAverage: 4.8,
    ratingCount: 29
  },
  {
    id: 'ind-10',
    facilityName: 'Solapur Agro Pelletizers & Bio-Coal',
    industryType: 'Briquette-Pellet Manufacturer',
    subTypeLabel: 'Micro Processor',
    location: MAHARASHTRA_LOCATIONS[12], // Pandharpur
    wasteTypesAccepted: ['Field Residue (Trash / Tops / Leaves)'],
    capacity: 40,
    capacityUnit: 'tons/day',
    priceOfferedPerTon: 1850,
    minimumQuantityAccepted: 12,
    contactPerson: 'Ganesh Raut',
    phone: '+91 94233 11890',
    ratingAverage: 4.4,
    ratingCount: 15
  }
];

export const TRANSPORTER_CONTACTS: TransporterContact[] = [
  {
    id: 'trans-1',
    name: 'Balaji Agro Logistics & Trolley Service',
    location: 'Kolhapur & Shirol Talukas',
    phone: '+91 98221 44550',
    vehicleType: 'Tractor Trolley with High Mesh (Bales / Loose / Bagasse)',
    capacityTons: 8,
    ratePerKmTon: 15,
    availableNow: true,
  },
  {
    id: 'trans-2',
    name: 'Sahyadri Sugarcane Biomass Movers',
    location: 'Sangli, Miraj & Walwa',
    phone: '+91 94230 66780',
    vehicleType: '10-Wheeler Tipper Truck (Press Mud / Bagasse / Pellets)',
    capacityTons: 20,
    ratePerKmTon: 14.5,
    availableNow: true,
  },
  {
    id: 'trans-3',
    name: 'Pune-Baramati Cane Haulers Union',
    location: 'Baramati, Daund & Indapur',
    phone: '+91 98810 99234',
    vehicleType: '16-Wheeler Multi-Axle Heavy Carrier',
    capacityTons: 35,
    ratePerKmTon: 13.5,
    availableNow: true,
  },
  {
    id: 'trans-4',
    name: 'Shree Ganesh Field Residue Transport',
    location: 'Karad & Satara Belt',
    phone: '+91 97631 22345',
    vehicleType: 'Medium Commercial Vehicle (Eicher 6-Wheeler)',
    capacityTons: 12,
    ratePerKmTon: 15,
    availableNow: true,
  }
];

export const GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  {
    id: 'satat-scheme',
    title: 'SATAT (Sustainable Alternative Towards Affordable Transportation)',
    shortTag: 'Central Bio-CNG Subsidy',
    agency: 'Ministry of Petroleum & Natural Gas (MoPNG) / Oil Marketing Companies',
    financialAssistance: 'Capital subsidy ₹50 Lakhs to ₹4 Crores per plant + OMC Off-take guarantee @ ₹46-54/kg CBG',
    targetWaste: 'Press Mud, Spent Wash / Molasses, Bagasse, Sugarcane Trash',
    eligibleBeneficiaries: 'Farmers, Entrepreneurs, Sugar Cooperatives, Startups',
    description: 'Promotes setting up of Compressed Bio-Gas (CBG) production plants from agricultural residue and municipal organic wastes. Guarantees long-term purchase agreements by IOCL, BPCL, HPCL.',
    keyBenefits: [
      'Assured commercial off-take at index-linked prices',
      'Additional Central Financial Assistance (CFA) under MNRE Bioenergy Scheme',
      'Priority Sector Lending (PSL) status for bank loans up to ₹30 Cr',
      'Organic Fermented Bio-Manure (FOM) co-product sales support'
    ],
    linkText: 'SATAT Portal Details'
  },
  {
    id: 'pm-pranam',
    title: 'PM-PRANAM (Promotion of Alternate Nutrients for Agriculture Management)',
    shortTag: 'Bio-Fertilizer & Compost Promotion',
    agency: 'Ministry of Chemicals and Fertilizers & Dept of Agriculture',
    financialAssistance: '50% grant of fertilizer subsidy savings diverted to organic waste utilization units & FPOs',
    targetWaste: 'Press Mud, Spent Wash Compost, Bagasse Ash',
    eligibleBeneficiaries: 'Gram Panchayats, Farmer Producer Organizations (FPOs), Bio-fertilizer Units',
    description: 'Incentivizes states and farmers to adopt balanced fertilizer application by promoting organic manures, city compost, and sugar mill press-mud enriched bio-fertilizers.',
    keyBenefits: [
      'Direct Market Development Assistance (MDA) of ₹1,500/tonne for organic manure',
      'Boosts soil organic carbon (SOC) for sustainable sugarcane ratoon crops',
      'Direct institutional procurement by state agricultural marketing federations'
    ],
    linkText: 'PM-PRANAM Guidelines'
  },
  {
    id: 'agri-infra-fund',
    title: 'Agriculture Infrastructure Fund (AIF)',
    shortTag: '3% Interest Subvention Loan',
    agency: 'Ministry of Agriculture & Farmers Welfare / NABARD',
    financialAssistance: 'Loans up to ₹2 Crores with 3% annual interest subvention + CGTMSE credit guarantee fee coverage',
    targetWaste: 'Field Residue Balers, Biomass Storage, Shredders, Briquette Units',
    eligibleBeneficiaries: 'Primary Agricultural Credit Societies (PACS), FPOs, Agri-entrepreneurs, Individual Farmers',
    description: 'Medium-long term debt financing facility for investment in viable projects for post-harvest management infrastructure and community farming assets.',
    keyBenefits: [
      'Repayment period up to 7 years with up to 2 years moratorium',
      'Covers automatic cane trash balers, rake machines, shredders, and storage sheds',
      'Can be converged with other state subsidies (MahaDBT)'
    ],
    linkText: 'AIF Portal & Application'
  },
  {
    id: 'mahadbt-baler',
    title: 'Maharashtra State Sub-Mission on Agricultural Mechanization (SMAM)',
    shortTag: 'Up to 50% Baler & Shredder Subsidy',
    agency: 'Maharashtra State Agriculture Department (MahaDBT)',
    financialAssistance: '40% to 50% direct subsidy on sugarcane trash balers, slashers, and stubble shavers',
    targetWaste: 'Field Residue (Trash / Tops / Leaves)',
    eligibleBeneficiaries: 'Individual sugarcane farmers, Custom Hiring Centres (CHC), Women farmers, SC/ST farmers',
    description: 'Discourages open field burning of cane leaves by subsidizing field-level baling, in-situ trash mulching, and mechanical chopper-shredders.',
    keyBenefits: [
      'Direct benefit transfer (DBT) into farmer bank accounts',
      'Custom Hiring Centre subsidy up to 80% (max ₹10 Lakhs to ₹24 Lakhs)',
      'Prevents loss of soil moisture, micro-organisms, and avoids carbon pollution penalties'
    ],
    linkText: 'MahaDBT Farmer Portal'
  },
  {
    id: 'mnre-bioenergy',
    title: 'National Bioenergy Programme (CFA for Briquetting & Biomass)',
    shortTag: 'Central Financial Assistance',
    agency: 'Ministry of New and Renewable Energy (MNRE)',
    financialAssistance: '₹9 Lakh per MTPH (Metric Ton Per Hour) for briquette/pellet manufacturing units (max ₹45 Lakh)',
    targetWaste: 'Sugarcane Bagasse, Field Trash / Leaves, Agricultural Stalks',
    eligibleBeneficiaries: 'Bio-coal Manufacturers, Industrial Processors, MSMEs',
    description: 'Promotes utilization of surplus agricultural biomass into standardized densified solid biofuel pellets and briquettes to co-fire with thermal power plants and sugar co-gen boilers.',
    keyBenefits: [
      'Mandatory 5-7% biomass co-firing mandate for coal thermal power plants',
      'CFA ₹40 Lakh to ₹4 Cr for non-bagasse biomass power and cogen units',
      'Tax holidays and accelerated depreciation benefits under Green Energy norms'
    ],
    linkText: 'MNRE Bioenergy Programme'
  },
  {
    id: 'sugar-dev-fund',
    title: 'Sugar Development Fund (SDF) Cogeneration & Ethanol Soft Loans',
    shortTag: 'Concessional Soft Loans',
    agency: 'Department of Food and Public Distribution, Govt of India',
    financialAssistance: 'Concessional loans at 2% below bank rate for bagasse cogen & distillery zero-liquid-discharge',
    targetWaste: 'Bagasse, Molasses, Spent Wash',
    eligibleBeneficiaries: 'Sugar Mills, Distillery Joint Ventures, Cooperative Sugar Factories',
    description: 'Financial assistance to sugar undertakings for bagasse-based cogeneration power plants, ethanol production, and environmental pollution control (spent wash concentration/incineration boilers).',
    keyBenefits: [
      'Enhances mill energy efficiency and revenue per ton of cane crushed',
      'Promotes 20% ethanol blending target (E20) by Indian Oil Marketing Companies',
      '10-year flexible repayment terms'
    ],
    linkText: 'SDF Guidelines'
  }
];

export const SUSTAINABILITY_TERMS = [
  {
    term: 'Bagasse Cogeneration',
    definition: 'Burning dry fibrous cane residue inside high-pressure boilers (67-110 bar) to produce both factory steam and surplus green electricity exported to the power grid, displacing coal-based thermal power.',
    factor: '0.9 tCO2e avoided per tonne'
  },
  {
    term: 'Compressed Bio-Gas (CBG / BioCNG)',
    definition: 'Purified methane (90%+ CH4) produced by anaerobic digestion of press mud, spent wash, or bagasse, compressed to 200 bar for use as automotive fuel or natural gas replacement.',
    factor: '0.5 tCO2e avoided per tonne'
  },
  {
    term: 'Press Mud Composting & Bio-fertilizer',
    definition: 'Biological decomposition of filter press mud (rich in organic carbon, nitrogen, and phosphorus) with microbes and spent wash into mineral-rich bio-compost that restores depleted soils.',
    factor: 'Enhances Soil Organic Carbon (SOC)'
  },
  {
    term: 'Avoided Open-Field Burning',
    definition: 'Sugarcane trash burning releases particulate matter (PM2.5), CO, and greenhouse gases. Baling or mulching field residue prevents air pollution and qualifies for voluntary carbon offset credits.',
    factor: '~0.77 tCO2e per wet tonne conserved'
  },
  {
    term: 'In-Situ Mulching vs Baling',
    definition: 'Loose cane residue is too bulky and light for long transport. Chopping and spreading it across the field (mulching) suppresses weeds and retains soil moisture, whereas mechanical baling densifies it for industrial transport.',
    factor: 'In-situ zero transport footprint'
  },
  {
    term: 'Ethanol Blending (E20)',
    definition: 'Distillation of B-heavy molasses, C-molasses, or sugarcane syrup into fuel-grade anhydrous bio-ethanol blended at 20% with motor petrol, cutting crude oil imports.',
    factor: 'Displaces gasoline lifecycle emissions'
  }
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-101',
    farmerId: 'farmer-1',
    farmerName: 'Balasaheb Patil',
    industryId: 'ind-1',
    industryName: 'Kolhapur Green Cogen Energy Ltd.',
    industryType: 'Cogeneration Plant',
    wasteType: 'Bagasse',
    quantityTons: 45,
    pricePerTon: 2450,
    grossPayout: 110250,
    transportCost: 8100,
    netRevenue: 102150,
    date: '2026-08-14',
    status: 'Completed',
    paymentMethod: 'Direct Bank Transfer (NEFT/RTGS)',
    carbonCreditsEarned: {
      eligible: true,
      totalTCO2e: 40.5,
      estimatedMinInr: 32400,
      estimatedMaxInr: 48600,
      reason: 'Credited for fossil fuel / grid electricity displacement via efficient cogeneration.',
      disclaimer: 'Estimated CO2e potential: 40.5 tonnes (~₹32,400-48,600 at current market rate of ₹800-1200/tonne). This is an ESTIMATE ONLY — actual carbon credit issuance requires enrollment through a certified FPO/aggregator and third-party verification. Not paid directly through this platform.'
    },
    industryRatingGiven: {
      rating: 5,
      feedback: 'Excellent dry bagasse with moisture <18%. Timely weighbridge arrival with certified tare weight slip.',
      date: '2026-08-15'
    }
  },
  {
    id: 'tx-102',
    farmerId: 'farmer-1',
    farmerName: 'Balasaheb Patil',
    industryId: 'ind-2',
    industryName: 'Sahyadri BioCNG Clean Energy Infra',
    industryType: 'Biogas-BioCNG Plant',
    wasteType: 'Field Residue (Trash / Tops / Leaves)',
    quantityTons: 32,
    pricePerTon: 2300,
    grossPayout: 73600,
    transportCost: 6720,
    netRevenue: 66880,
    date: '2026-08-05',
    status: 'Completed',
    paymentMethod: 'Direct Bank Transfer (NEFT/RTGS)',
    carbonCreditsEarned: {
      eligible: true,
      totalTCO2e: 24.71,
      estimatedMinInr: 19768,
      estimatedMaxInr: 29652,
      reason: 'Credited for avoided open-field burning.',
      disclaimer: 'Estimated CO2e potential: 24.71 tonnes (~₹19,768-29,652 at current market rate of ₹800-1200/tonne). This is an ESTIMATE ONLY — actual carbon credit issuance requires enrollment through a certified FPO/aggregator and third-party verification. Not paid directly through this platform.'
    },
    industryRatingGiven: {
      rating: 5,
      feedback: 'Tightly compacted 25kg bales, negligible soil dirt content. Highly suitable for anaerobic digester shredder.',
      date: '2026-08-06'
    }
  },
  {
    id: 'tx-103',
    farmerId: 'farmer-1',
    farmerName: 'Balasaheb Patil',
    industryId: 'ind-2',
    industryName: 'Sahyadri BioCNG Clean Energy Infra',
    industryType: 'Biogas-BioCNG Plant',
    wasteType: 'Press Mud',
    quantityTons: 28,
    pricePerTon: 2100,
    grossPayout: 58800,
    transportCost: 5880,
    netRevenue: 52920,
    date: '2026-07-22',
    status: 'Completed',
    paymentMethod: 'Sugar Mill Cane Slip Settlement',
    carbonCreditsEarned: {
      eligible: true,
      totalTCO2e: 14.0,
      estimatedMinInr: 11200,
      estimatedMaxInr: 16800,
      reason: 'Credited for avoided methane emissions and fossil fuel displacement via CBG.',
      disclaimer: 'Estimated CO2e potential: 14.0 tonnes (~₹11,200-16,800 at current market rate of ₹800-1200/tonne). This is an ESTIMATE ONLY — actual carbon credit issuance requires enrollment through a certified FPO/aggregator and third-party verification. Not paid directly through this platform.'
    },
    industryRatingGiven: {
      rating: 4.8,
      feedback: 'Fresh filter cake with optimal microbial active profile. Prompt delivery schedule.',
      date: '2026-07-23'
    }
  },
  {
    id: 'tx-104',
    farmerId: 'farmer-1',
    farmerName: 'Balasaheb Patil',
    industryId: 'ind-3',
    industryName: 'Panchganga Pulp & Paper Mills',
    industryType: 'Paper-Pulp Mill',
    wasteType: 'Bagasse',
    quantityTons: 25,
    pricePerTon: 2150,
    grossPayout: 53750,
    transportCost: 3750,
    netRevenue: 50000,
    date: '2026-07-02',
    status: 'Completed',
    paymentMethod: 'Direct Bank Transfer (NEFT/RTGS)',
    carbonCreditsEarned: null, // Paper-Pulp gets NO carbon credit as per rule
    industryRatingGiven: {
      rating: 4.9,
      feedback: 'Clean unpithy bagasse fibers, delivered smoothly without demurrage.',
      date: '2026-07-03'
    }
  }
];

export const INITIAL_FARMER_RATINGS: FarmerRatingReview[] = [
  {
    id: 'fr-1',
    farmerId: 'farmer-1',
    farmerName: 'Balasaheb Patil',
    industryId: 'ind-1',
    industryName: 'Kolhapur Green Cogen Energy Ltd.',
    industryType: 'Cogeneration Plant',
    rating: 5,
    timelinessScore: 5,
    moistureAccuracyScore: 5,
    feedback: 'Consistently provides dry bagasse meeting factory moisture criteria (<20%). Highly dependable supplier in the Shirol-Kagal corridor.',
    transactionTons: 45,
    wasteType: 'Bagasse',
    date: '2026-08-15',
    verifiedTransaction: true
  },
  {
    id: 'fr-2',
    farmerId: 'farmer-1',
    farmerName: 'Balasaheb Patil',
    industryId: 'ind-2',
    industryName: 'Sahyadri BioCNG Clean Energy Infra',
    industryType: 'Biogas-BioCNG Plant',
    rating: 5,
    timelinessScore: 5,
    moistureAccuracyScore: 4.8,
    feedback: 'High quality baled sugarcane trash. Density and bundling was perfect for our primary biomass hopper with zero machine jamming.',
    transactionTons: 32,
    wasteType: 'Field Residue (Trash / Tops / Leaves)',
    date: '2026-08-06',
    verifiedTransaction: true
  },
  {
    id: 'fr-3',
    farmerId: 'farmer-1',
    farmerName: 'Balasaheb Patil',
    industryId: 'ind-2',
    industryName: 'Sahyadri BioCNG Clean Energy Infra',
    industryType: 'Biogas-BioCNG Plant',
    rating: 4.8,
    timelinessScore: 4.7,
    moistureAccuracyScore: 5,
    feedback: 'Well-handled press mud delivery. Accurately weighed at computerized weighbridge with fast tractor turnaround.',
    transactionTons: 28,
    wasteType: 'Press Mud',
    date: '2026-07-23',
    verifiedTransaction: true
  },
  {
    id: 'fr-4',
    farmerId: 'farmer-1',
    farmerName: 'Balasaheb Patil',
    industryId: 'ind-3',
    industryName: 'Panchganga Pulp & Paper Mills',
    industryType: 'Paper-Pulp Mill',
    rating: 4.9,
    timelinessScore: 5,
    moistureAccuracyScore: 4.8,
    feedback: 'Supplied high cellulose cane bagasse with prompt dispatch. Smooth documentation and immediate gate entry.',
    transactionTons: 25,
    wasteType: 'Bagasse',
    date: '2026-07-03',
    verifiedTransaction: true
  }
];

export const INITIAL_INDUSTRY_REQUIREMENTS: IndustryRequirement[] = [
  {
    id: 'req-1',
    industryId: 'ind-2',
    industryName: 'Sahyadri BioCNG Clean Energy Infra',
    industryType: 'Biogas-BioCNG Plant',
    wasteTypesRequired: ['Field Residue (Trash / Tops / Leaves)', 'Press Mud', 'Bagasse'],
    dailyRequiredTons: 120,
    offeredPricePerTon: 2300,
    minimumBatchTons: 15,
    preferredTaluka: 'Hatkanangale & Shirol',
    status: 'Active',
    datePosted: '2026-08-19'
  },
  {
    id: 'req-2',
    industryId: 'ind-1',
    industryName: 'Kolhapur Green Cogen Energy Ltd.',
    industryType: 'Cogeneration Plant',
    wasteTypesRequired: ['Bagasse'],
    dailyRequiredTons: 250,
    offeredPricePerTon: 2450,
    minimumBatchTons: 20,
    preferredTaluka: 'Kagal & Karveer',
    status: 'Active',
    datePosted: '2026-08-20'
  },
  {
    id: 'req-3',
    industryId: 'ind-6',
    industryName: 'Deccan Agro Briquettes & Pellets',
    industryType: 'Briquette-Pellet Manufacturer',
    wasteTypesRequired: ['Field Residue (Trash / Tops / Leaves)'],
    dailyRequiredTons: 60,
    offeredPricePerTon: 1900,
    minimumBatchTons: 15,
    preferredTaluka: 'Miraj & Walwa',
    status: 'Active',
    datePosted: '2026-08-18'
  },
  {
    id: 'req-4',
    industryId: 'ind-5',
    industryName: 'Kranti Bio-Fertilizers & Compost Unit',
    industryType: 'Composting-Bio-fertilizer Unit',
    wasteTypesRequired: ['Press Mud'],
    dailyRequiredTons: 75,
    offeredPricePerTon: 1650,
    minimumBatchTons: 10,
    preferredTaluka: 'Walwa & Shirala',
    status: 'Active',
    datePosted: '2026-08-17'
  }
];

