// ============================================================
// MOCK DATA — BeyondCare Prototype
// All data is fictional and for demonstration purposes only
// ============================================================

export type Home = {
  id: string;
  name: string;
  district: string;
  story: string;
  careApproach: string;
  yearEstablished: number;
  verified: boolean;
  deinstitutionalizationActive: boolean;
  aggregateStats: {
    childCount: number;
    reunifiedThisYear: number;
    yearsOperating: number;
    totalSupporters: number;
  };
  needCategories: string[];
  latitude: number;
  longitude: number;
  coverColor: string; // pastel bg gradient for card
  children: Child[];
  updates: Update[];
  bankName: string;
  bankAccountName: string;
};

export type Child = {
  id: string;
  homeId: string;
  codeName: string;
  ageRange: string;
  interestTags: string[];
  needCategory: string;
  avatarSeed: number; // for generating unique illustrated avatar
  status: 'active' | 'inactive';
};

export type Update = {
  id: string;
  homeId: string;
  body: string;
  date: string;
  moderationStatus: 'approved';
  mediaDescription?: string; // describes what media would show (no actual photos)
};

export type Patron = {
  id: string;
  name: string;
  email: string;
  phone: string;
  verificationTier: 'browsing' | 'deeper_engagement';
  supportedHomes: string[];
};

export type Giving = {
  id: string;
  homeId: string;
  homeName: string;
  childRef: string | null;
  type: 'monthly' | 'one_time';
  amount: number;
  currency: 'LKR';
  status: 'active' | 'completed' | 'cancelled';
  referenceCode: string;
  nextDate: string | null;
};

export type Receipt = {
  id: string;
  givingId: string;
  homeId: string;
  homeName: string;
  amountClaimed: number;
  currency: 'LKR';
  transferDate: string;
  status: 'pending' | 'confirmed' | 'rejected';
  receiptImageUrl?: string;
  uploadedAt?: string;
  verifiedAt?: string | null;
  adminNotes?: string;
  processedAt?: string;
  patronId?: string;
};

export const HOMES: Home[] = [
  {
    id: 'home-001',
    name: 'Sevana Children\'s Home',
    district: 'Colombo',
    story: 'Sevana has been a place of warmth and hope for children in the Colombo district since 2003. We believe every child deserves stability, love, and a chance to grow — and we actively work toward family reunification wherever possible.',
    careApproach: 'Holistic care with a focus on education, emotional wellbeing, and family reintegration. We run monthly family counselling sessions and vocational support for parents.',
    yearEstablished: 2003,
    verified: true,
    deinstitutionalizationActive: true,
    aggregateStats: {
      childCount: 18,
      reunifiedThisYear: 4,
      yearsOperating: 22,
      totalSupporters: 142,
    },
    needCategories: ['Educational support', 'Medical care', 'Nutritional meals'],
    latitude: 6.9271,
    longitude: 79.8612,
    coverColor: 'from-blue-100 to-lavender-100',
    bankName: 'Commercial Bank of Ceylon',
    bankAccountName: 'Sevana Children\'s Home Fund',
    children: [
      { id: 'c-001-1', homeId: 'home-001', codeName: 'Asel', ageRange: '6–8', interestTags: ['🎨 Drawing', '📚 Reading'], needCategory: 'Educational support', avatarSeed: 1, status: 'active' },
      { id: 'c-001-2', homeId: 'home-001', codeName: 'Nimal', ageRange: '10–12', interestTags: ['⚽ Football', '🎵 Music'], needCategory: 'Nutritional meals', avatarSeed: 2, status: 'active' },
      { id: 'c-001-3', homeId: 'home-001', codeName: 'Priya', ageRange: '8–10', interestTags: ['🌱 Gardening', '📚 Reading'], needCategory: 'Medical care', avatarSeed: 3, status: 'active' },
      { id: 'c-001-4', homeId: 'home-001', codeName: 'Kavya', ageRange: '4–6', interestTags: ['🎨 Drawing', '🎭 Drama'], needCategory: 'Educational support', avatarSeed: 4, status: 'active' },
      { id: 'c-001-5', homeId: 'home-001', codeName: 'Rohan', ageRange: '12–14', interestTags: ['💻 Technology', '⚽ Football'], needCategory: 'Educational support', avatarSeed: 5, status: 'active' },
      { id: 'c-001-6', homeId: 'home-001', codeName: 'Sena', ageRange: '6–8', interestTags: ['🌊 Swimming', '🎨 Drawing'], needCategory: 'Nutritional meals', avatarSeed: 6, status: 'active' },
    ],
    updates: [
      {
        id: 'u-001-1',
        homeId: 'home-001',
        body: 'This month we celebrated the end of term with a small arts exhibition. The children displayed their paintings and handmade crafts in our common room. It was a beautiful afternoon — full of colour and laughter. We are so proud of every one of them.',
        date: '2026-07-08',
        moderationStatus: 'approved',
        mediaDescription: 'Children\'s artwork displayed on a brightly decorated wall',
      },
      {
        id: 'u-001-2',
        homeId: 'home-001',
        body: 'We are thrilled to share that two of our children were successfully reunified with their families this quarter. Our family counselling programme and vocational support for parents made this possible. These reunifications remind us why we do this work.',
        date: '2026-06-25',
        moderationStatus: 'approved',
      },
      {
        id: 'u-001-3',
        homeId: 'home-001',
        body: 'Our older children (12–16) had a special IT workshop this week, courtesy of a volunteer from a local tech company. They learnt basic coding and were absolutely fascinated. Two of them have asked to pursue computer science when they complete school. Thank you to all supporters who make these opportunities possible.',
        date: '2026-06-10',
        moderationStatus: 'approved',
      },
    ],
  },
  {
    id: 'home-002',
    name: 'Metta House',
    district: 'Kandy',
    story: 'Nestled in the hills of Kandy, Metta House has cared for children since 1998. Our name means "loving kindness" in Pali, and it reflects everything we do — from our daily routines to our long-term vision of every child returning to a stable family.',
    careApproach: 'Child-centred care with strong community ties. We partner with local schools, health clinics, and the provincial probation office for family tracing and reunification support.',
    yearEstablished: 1998,
    verified: true,
    deinstitutionalizationActive: true,
    aggregateStats: {
      childCount: 24,
      reunifiedThisYear: 6,
      yearsOperating: 28,
      totalSupporters: 209,
    },
    needCategories: ['School fees', 'Medical care', 'Vocational training'],
    latitude: 7.2906,
    longitude: 80.6337,
    coverColor: 'from-mint-100 to-blue-100',
    bankName: 'People\'s Bank',
    bankAccountName: 'Metta House Children\'s Fund',
    children: [
      { id: 'c-002-1', homeId: 'home-002', codeName: 'Thilini', ageRange: '8–10', interestTags: ['🎵 Music', '🌸 Nature'], needCategory: 'School fees', avatarSeed: 7, status: 'active' },
      { id: 'c-002-2', homeId: 'home-002', codeName: 'Kasun', ageRange: '14–16', interestTags: ['📚 Reading', '⚽ Football'], needCategory: 'Vocational training', avatarSeed: 8, status: 'active' },
      { id: 'c-002-3', homeId: 'home-002', codeName: 'Nimali', ageRange: '10–12', interestTags: ['🎨 Drawing', '🌺 Crafts'], needCategory: 'Medical care', avatarSeed: 9, status: 'active' },
      { id: 'c-002-4', homeId: 'home-002', codeName: 'Chamath', ageRange: '6–8', interestTags: ['🚗 Toy cars', '🎭 Drama'], needCategory: 'School fees', avatarSeed: 10, status: 'active' },
      { id: 'c-002-5', homeId: 'home-002', codeName: 'Dilini', ageRange: '12–14', interestTags: ['💃 Dancing', '📚 Reading'], needCategory: 'School fees', avatarSeed: 11, status: 'active' },
    ],
    updates: [
      {
        id: 'u-002-1',
        homeId: 'home-002',
        body: 'The school term has started well. All 24 of our children are enrolled and attending regularly. We are especially proud of one of our older students, who earned the highest mark in class for mathematics.',
        date: '2026-07-05',
        moderationStatus: 'approved',
      },
      {
        id: 'u-002-2',
        homeId: 'home-002',
        body: 'This week\'s Saturday volunteering session was wonderful. A group of university students from Peradeniya came to teach the children origami, basic science experiments, and English conversation. The children adored it.',
        date: '2026-06-18',
        moderationStatus: 'approved',
      },
    ],
  },
  {
    id: 'home-003',
    name: 'Suwa Shakthi Home',
    district: 'Galle',
    story: 'Suwa Shakthi — meaning "health strength" — serves children in the Southern Province who face health vulnerabilities alongside social challenges. Our team includes a resident nurse and partnerships with three local hospitals.',
    careApproach: 'Medical-first holistic care. Every child receives regular health screenings, nutritional support, and psychological counselling alongside education.',
    yearEstablished: 2010,
    verified: true,
    deinstitutionalizationActive: false,
    aggregateStats: {
      childCount: 12,
      reunifiedThisYear: 1,
      yearsOperating: 16,
      totalSupporters: 87,
    },
    needCategories: ['Medical care', 'Nutritional meals', 'Psychological support'],
    latitude: 6.0367,
    longitude: 80.2170,
    coverColor: 'from-peach-100 to-mint-100',
    bankName: 'Seylan Bank',
    bankAccountName: 'Suwa Shakthi Home Account',
    children: [
      { id: 'c-003-1', homeId: 'home-003', codeName: 'Amali', ageRange: '4–6', interestTags: ['🌺 Flowers', '🎨 Drawing'], needCategory: 'Medical care', avatarSeed: 12, status: 'active' },
      { id: 'c-003-2', homeId: 'home-003', codeName: 'Dulaj', ageRange: '10–12', interestTags: ['🏏 Cricket', '📚 Reading'], needCategory: 'Nutritional meals', avatarSeed: 13, status: 'active' },
      { id: 'c-003-3', homeId: 'home-003', codeName: 'Isuri', ageRange: '8–10', interestTags: ['🌊 Swimming', '🎵 Music'], needCategory: 'Psychological support', avatarSeed: 14, status: 'active' },
      { id: 'c-003-4', homeId: 'home-003', codeName: 'Kavinda', ageRange: '6–8', interestTags: ['🚀 Space', '🎨 Drawing'], needCategory: 'Medical care', avatarSeed: 15, status: 'active' },
    ],
    updates: [
      {
        id: 'u-003-1',
        homeId: 'home-003',
        body: 'Thanks to your generous support, we completed our medical clinic upgrade last month. All children now have access to fortnightly check-ups, and we\'ve onboarded a visiting paediatrician from Karapitiya Hospital. Your giving makes this level of care possible.',
        date: '2026-07-01',
        moderationStatus: 'approved',
      },
    ],
  },
  {
    id: 'home-004',
    name: 'Parakum Children\'s Village',
    district: 'Anuradhapura',
    story: 'Parakum Children\'s Village takes its name from the great reservoir of ancient Sri Lanka — a symbol of providing for all. We serve children from the Northern Central Province, many of whom come from families displaced by past conflict.',
    careApproach: 'Trauma-informed care with cultural sensitivity. We maintain strong connections with children\'s communities and actively support family visits and reunification.',
    yearEstablished: 2007,
    verified: true,
    deinstitutionalizationActive: true,
    aggregateStats: {
      childCount: 31,
      reunifiedThisYear: 8,
      yearsOperating: 19,
      totalSupporters: 178,
    },
    needCategories: ['Educational support', 'Trauma counselling', 'School fees', 'Nutritional meals'],
    latitude: 8.3114,
    longitude: 80.4037,
    coverColor: 'from-lavender-100 to-peach-100',
    bankName: 'Bank of Ceylon',
    bankAccountName: 'Parakum Children\'s Village Trust',
    children: [
      { id: 'c-004-1', homeId: 'home-004', codeName: 'Nethmi', ageRange: '8–10', interestTags: ['🎵 Music', '📚 Reading'], needCategory: 'Educational support', avatarSeed: 16, status: 'active' },
      { id: 'c-004-2', homeId: 'home-004', codeName: 'Vimukthi', ageRange: '12–14', interestTags: ['🏏 Cricket', '💻 Technology'], needCategory: 'School fees', avatarSeed: 17, status: 'active' },
      { id: 'c-004-3', homeId: 'home-004', codeName: 'Sandali', ageRange: '6–8', interestTags: ['🌸 Nature', '🎨 Drawing'], needCategory: 'Trauma counselling', avatarSeed: 18, status: 'active' },
      { id: 'c-004-4', homeId: 'home-004', codeName: 'Ruwantha', ageRange: '10–12', interestTags: ['⚽ Football', '🎭 Drama'], needCategory: 'Nutritional meals', avatarSeed: 19, status: 'active' },
      { id: 'c-004-5', homeId: 'home-004', codeName: 'Hiruni', ageRange: '4–6', interestTags: ['🌺 Flowers', '🎵 Music'], needCategory: 'Educational support', avatarSeed: 20, status: 'active' },
      { id: 'c-004-6', homeId: 'home-004', codeName: 'Ashen', ageRange: '14–16', interestTags: ['📚 Reading', '💻 Technology'], needCategory: 'School fees', avatarSeed: 21, status: 'active' },
    ],
    updates: [
      {
        id: 'u-004-1',
        homeId: 'home-004',
        body: 'Eight children were successfully reunified with their families this year — our highest number since 2019. Our family counselling team, supported by your donations, worked for months preparing both the children and their families. We are overjoyed.',
        date: '2026-07-10',
        moderationStatus: 'approved',
      },
    ],
  },
  {
    id: 'home-005',
    name: 'Diyasaru Home',
    district: 'Matara',
    story: 'Diyasaru — meaning "water lily" in Sinhala — is a small, family-style home in the deep south. We keep our numbers deliberately small (never more than 15 children) to maintain a genuine family environment.',
    careApproach: 'Small-group, family-style care. Two house-parents live on-site. Every child has a personal development plan reviewed monthly.',
    yearEstablished: 2014,
    verified: true,
    deinstitutionalizationActive: true,
    aggregateStats: {
      childCount: 11,
      reunifiedThisYear: 3,
      yearsOperating: 12,
      totalSupporters: 63,
    },
    needCategories: ['Nutritional meals', 'Educational support', 'Medical care'],
    latitude: 5.9549,
    longitude: 80.5550,
    coverColor: 'from-blue-50 to-mint-100',
    bankName: 'Hatton National Bank',
    bankAccountName: 'Diyasaru Children\'s Home',
    children: [
      { id: 'c-005-1', homeId: 'home-005', codeName: 'Dinu', ageRange: '6–8', interestTags: ['🌊 Swimming', '🎨 Drawing'], needCategory: 'Nutritional meals', avatarSeed: 22, status: 'active' },
      { id: 'c-005-2', homeId: 'home-005', codeName: 'Sasani', ageRange: '10–12', interestTags: ['📚 Reading', '🌸 Nature'], needCategory: 'Educational support', avatarSeed: 23, status: 'active' },
      { id: 'c-005-3', homeId: 'home-005', codeName: 'Theja', ageRange: '8–10', interestTags: ['🏏 Cricket', '⚽ Football'], needCategory: 'Medical care', avatarSeed: 24, status: 'active' },
    ],
    updates: [
      {
        id: 'u-005-1',
        homeId: 'home-005',
        body: 'We planted a vegetable garden this month! All 11 children are involved in growing spinach, tomatoes, and herbs. It\'s become a wonderful daily routine — the older children teach the younger ones how to water and care for the plants. We\'ll be cooking our first meal from the garden next week.',
        date: '2026-07-06',
        moderationStatus: 'approved',
        mediaDescription: 'Children tending to a colourful vegetable garden',
      },
    ],
  },
  {
    id: 'home-006',
    name: 'Udaya Care Centre',
    district: 'Jaffna',
    story: 'Udaya Care Centre serves children in the Northern Province, operating in both Tamil and Sinhala. We are one of the few homes in Jaffna that offers bilingual support, reflecting the community\'s linguistic diversity.',
    careApproach: 'Bilingual, culturally inclusive care. We honour Tamil and Sinhala traditions equally and maintain close ties with local religious and community leaders.',
    yearEstablished: 2011,
    verified: true,
    deinstitutionalizationActive: false,
    aggregateStats: {
      childCount: 19,
      reunifiedThisYear: 2,
      yearsOperating: 15,
      totalSupporters: 104,
    },
    needCategories: ['School fees', 'Medical care', 'Cultural activities'],
    latitude: 9.6615,
    longitude: 80.0255,
    coverColor: 'from-peach-50 to-lavender-100',
    bankName: 'National Savings Bank',
    bankAccountName: 'Udaya Care Centre Fund',
    children: [
      { id: 'c-006-1', homeId: 'home-006', codeName: 'Vithiya', ageRange: '10–12', interestTags: ['🎵 Music', '🌺 Crafts'], needCategory: 'School fees', avatarSeed: 25, status: 'active' },
      { id: 'c-006-2', homeId: 'home-006', codeName: 'Arjun', ageRange: '12–14', interestTags: ['📚 Reading', '🏏 Cricket'], needCategory: 'Medical care', avatarSeed: 26, status: 'active' },
      { id: 'c-006-3', homeId: 'home-006', codeName: 'Kavitha', ageRange: '8–10', interestTags: ['💃 Dancing', '🎨 Drawing'], needCategory: 'Cultural activities', avatarSeed: 27, status: 'active' },
      { id: 'c-006-4', homeId: 'home-006', codeName: 'Pradeep', ageRange: '6–8', interestTags: ['🚗 Toy cars', '⚽ Football'], needCategory: 'School fees', avatarSeed: 28, status: 'active' },
    ],
    updates: [
      {
        id: 'u-006-1',
        homeId: 'home-006',
        body: 'We held our annual Pongal and Avurudu double celebration this year, honouring both Tamil and Sinhala new year traditions. The children cooked together, danced, and shared stories. These moments of cultural unity are something we treasure deeply.',
        date: '2026-04-20',
        moderationStatus: 'approved',
      },
    ],
  },
];

// Mock patron data
export const MOCK_PATRON: Patron = {
  id: 'user-demo-01',
  name: 'Amara Perera',
  email: 'amara@example.com',
  phone: '+94 70 000 0000',
  verificationTier: 'deeper_engagement',
  supportedHomes: ['home-001', 'home-002'],
};

// Mock giving records
export const MOCK_GIVINGS: Giving[] = [
  {
    id: 'g-001',
    homeId: 'home-001',
    homeName: 'Sevana Children\'s Home',
    childRef: 'Protected support reference BC-001',
    type: 'monthly',
    amount: 2500,
    currency: 'LKR',
    status: 'active',
    referenceCode: 'BC-SEV001-AMP01',
    nextDate: '2026-08-01',
  },
  {
    id: 'g-002',
    homeId: 'home-002',
    homeName: 'Metta House',
    childRef: 'Home general support',
    type: 'one_time',
    amount: 5000,
    currency: 'LKR',
    status: 'completed',
    referenceCode: 'BC-MET002-AMP01',
    nextDate: null,
  },
];

// Mock receipt submissions
export const MOCK_RECEIPTS: Receipt[] = [
  {
    id: 'r-001',
    givingId: 'g-001',
    homeId: 'home-001',
    homeName: 'Sevana Children\'s Home',
    amountClaimed: 2500,
    currency: 'LKR',
    transferDate: '2026-07-01',
    status: 'confirmed',
    adminNotes: 'Confirmed with the home manager on 3 July 2026.',
    processedAt: '2026-07-03',
  },
  {
    id: 'r-002',
    givingId: 'g-002',
    homeId: 'home-002',
    homeName: 'Metta House',
    amountClaimed: 5000,
    currency: 'LKR',
    transferDate: '2026-06-15',
    status: 'confirmed',
    adminNotes: 'Confirmed with the home manager on 17 June 2026.',
    processedAt: '2026-06-17',
  },
];

// Districts of Sri Lanka
export const SRI_LANKA_DISTRICTS = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo',
  'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara',
  'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar',
  'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya',
  'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya',
];

// Need categories
export const NEED_CATEGORIES = [
  'Educational support',
  'Medical care',
  'Nutritional meals',
  'School fees',
  'Trauma counselling',
  'Vocational training',
  'Cultural activities',
  'Psychological support',
];

// Impact stats for landing page
export const PLATFORM_STATS = {
  verifiedHomes: 6,
  childrenSupported: 115,
  confirmedDonations: 847,
  familiesStrengthened: 24,
  totalSupporters: 783,
};
