export const GYM_INFO = {
  name: 'The Aim Fitness',
  marathiName: 'थे एम फिटनेस',
  rating: '4.1',
  reviewCount: 71,
  address:
    'Shree Siddhi Heights, B/103, near On The Way Hotel, Gokul Twp, Virar West, Vasai-Virar, Maharashtra 401303',
  shortAddress: 'Shree Siddhi Heights, B/103, Gokul Twp, Virar West',
  plusCode: 'CRX3+22 Vasai-Virar, Maharashtra',
  phoneDisplay: '097690 00802',
  phoneHref: 'tel:+919769000802',
  hoursSummary: 'Open Daily · 6:00 AM – 10:30 PM',
  closingTime: 'Closes 10:30 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=The+Aim+Fitness+Shree+Siddhi+Heights+B103+Gokul+Twp+Virar+West+Maharashtra+401303',
  heroImage: '/src/assets/images/hero_athletic_motion_1796622547882.jpg',
};

export interface Coach {
  id: string;
  firstName: string;
  lastName: string;
  name: string;
  role: string;
  specialty: string;
  note: string;
  schedule: string;
  image: string;
}

export const COACHES: Coach[] = [
  {
    id: 'kunal',
    firstName: 'Kunal',
    lastName: 'Sir',
    name: 'Kunal Sir',
    role: 'Head Strength Coach',
    specialty: 'Barbell mechanics, hypertrophy & progressive form correction',
    note: 'Highlighted by Vaishnavi Admane and Chirag Shetty for attentive, knowledgeable coaching.',
    schedule: 'Mon – Sat · 6:00 AM – 11:00 AM, 5:00 PM – 9:30 PM',
    image: '/src/assets/images/coach_kunal_1796620445780.jpg',
  },
  {
    id: 'anissh',
    firstName: 'Anissh',
    lastName: 'Sir',
    name: 'Anissh Sir',
    role: 'Master Trainer',
    specialty: 'Body recomposition, tailored splits & free diet plans',
    note: 'Praised across Virar West for adapting guidance to both first-time and experienced lifters.',
    schedule: 'Mon – Sat · 7:00 AM – 12:00 PM, 4:30 PM – 9:00 PM',
    image: '/src/assets/images/coach_anissh_1796620441654.jpg',
  },
  {
    id: 'aditya',
    firstName: 'Aditya',
    lastName: 'Coach',
    name: 'Aditya',
    role: 'Floor & Conditioning Coach',
    specialty: 'Beginner onboarding, machine setup & daily floor spotting',
    note: 'Recognized by Local Guide Chirag Shetty for welcoming, always-ready floor support.',
    schedule: 'Daily · 6:00 AM – 1:00 PM, 5:30 PM – 10:00 PM',
    image: '/src/assets/images/coach_aditya_1796620443563.jpg',
  },
];

export interface FacilityZone {
  id: string;
  name: string;
  summary: string;
  details: string;
  image: string;
}

export const FACILITIES: FacilityZone[] = [
  {
    id: 'strength-bay',
    name: 'Strength Studio',
    summary: 'Calibrated racks, Olympic barbells, and heavy dumbbells in a spotless floor.',
    details: 'Power racks · Olympic barbells · Bumper plates · Hex dumbbells up to 45 kg',
    image: '/src/assets/images/facility_terracotta_strength_1796622547137.jpg',
  },
  {
    id: 'conditioning-lane',
    name: 'Machines & Conditioning',
    summary: 'Plate-loaded stations, dual cables, rowers, and open blue conditioning turf.',
    details: 'Dual cable crossover · Plate-loaded leg press · Concept rowers · Sprint turf',
    image: '/src/assets/images/facility_cobalt_conditioning_1796622548217.jpg',
  },
];

export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface PopularTimeSlot {
  label: string;
  level: number;
}

export const POPULAR_TIMES: Record<DayKey, { note: string; slots: PopularTimeSlot[] }> = {
  Mon: {
    note: 'Quietest 12p – 4p · Peak energy 6p – 8:30p',
    slots: [
      { label: '6a', level: 68 },
      { label: '9a', level: 42 },
      { label: '12p', level: 22 },
      { label: '3p', level: 30 },
      { label: '6p', level: 88 },
      { label: '9p', level: 50 },
    ],
  },
  Tue: {
    note: 'Open racks midday · Brisk morning & evening flow',
    slots: [
      { label: '6a', level: 62 },
      { label: '9a', level: 38 },
      { label: '12p', level: 20 },
      { label: '3p', level: 28 },
      { label: '6p', level: 82 },
      { label: '9p', level: 46 },
    ],
  },
  Wed: {
    note: 'Balanced midweek sessions · Ideal for PT evaluations',
    slots: [
      { label: '6a', level: 60 },
      { label: '9a', level: 36 },
      { label: '12p', level: 20 },
      { label: '3p', level: 32 },
      { label: '6p', level: 78 },
      { label: '9p', level: 44 },
    ],
  },
  Thu: {
    note: 'Calm afternoon window · High evening momentum',
    slots: [
      { label: '6a', level: 62 },
      { label: '9a', level: 40 },
      { label: '12p', level: 24 },
      { label: '3p', level: 30 },
      { label: '6p', level: 80 },
      { label: '9p', level: 46 },
    ],
  },
  Fri: {
    note: 'Active morning crowd · Relaxed floor after 8:30p',
    slots: [
      { label: '6a', level: 58 },
      { label: '9a', level: 35 },
      { label: '12p', level: 22 },
      { label: '3p', level: 28 },
      { label: '6p', level: 72 },
      { label: '9p', level: 36 },
    ],
  },
  Sat: {
    note: 'Popular mornings · Unhurried afternoon & evening',
    slots: [
      { label: '6a', level: 74 },
      { label: '9a', level: 64 },
      { label: '12p', level: 32 },
      { label: '3p', level: 24 },
      { label: '6p', level: 54 },
      { label: '9p', level: 30 },
    ],
  },
  Sun: {
    note: 'Open-floor pace all day until 10:30 PM',
    slots: [
      { label: '6a', level: 44 },
      { label: '9a', level: 52 },
      { label: '12p', level: 26 },
      { label: '3p', level: 18 },
      { label: '6p', level: 36 },
      { label: '9p', level: 22 },
    ],
  },
};

export type BillingCycle = 'monthly' | 'quarterly' | 'annual';

export interface MembershipTier {
  id: string;
  index: string;
  name: string;
  summary: string;
  featured?: boolean;
  pricing: Record<BillingCycle, { amount: number; unit: string; note?: string }>;
  inclusions: string[];
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'open-floor',
    index: '01',
    name: 'Open Floor',
    summary: 'Full daily access to all strength racks, machines, and cardio equipment.',
    pricing: {
      monthly: { amount: 1500, unit: '/ month' },
      quarterly: { amount: 3900, unit: '/ quarter', note: 'Save ₹600' },
      annual: { amount: 11900, unit: '/ year', note: 'Save ₹6,100' },
    },
    inclusions: [
      'Daily access from 6:00 AM to 10:30 PM',
      'Free weights, racks & commercial machine circuit',
      'Initial equipment walkthrough with floor staff',
      'Clean lockers & changing facilities',
    ],
  },
  {
    id: 'guided-strength',
    index: '02',
    name: 'Guided Strength',
    summary: 'Structured workout splits, attentive form checks, and a free personalized diet plan.',
    featured: true,
    pricing: {
      monthly: { amount: 2400, unit: '/ month' },
      quarterly: { amount: 6300, unit: '/ quarter', note: 'Save ₹900' },
      annual: { amount: 19500, unit: '/ year', note: 'Save ₹9,300' },
    },
    inclusions: [
      'Everything included in Open Floor access',
      'Free personalized diet plan matched to your schedule',
      'Custom 4-week split by Kunal Sir or Anissh Sir',
      'Bi-weekly progress & lifting form reviews',
    ],
  },
  {
    id: 'personal-coaching',
    index: '03',
    name: 'Personal Coaching',
    summary: 'Dedicated 1-on-1 master trainer sessions built for safe, measurable results.',
    pricing: {
      monthly: { amount: 6500, unit: '/ month' },
      quarterly: { amount: 17500, unit: '/ quarter', note: 'Save ₹2,000' },
      annual: { amount: 58000, unit: '/ year', note: 'Save ₹20,000' },
    },
    inclusions: [
      'Full membership + 12 private 1-on-1 sessions monthly',
      'Direct coaching with Kunal Sir, Anissh Sir, or Aditya',
      'Weekly nutrition adjustments & recovery planning',
      'Priority slot reservation & flexible rescheduling',
    ],
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  timeAgo: string;
  text: string;
  topics: string[];
}

export const REVIEW_TOPICS = [
  { id: 'all', label: 'All (71)' },
  { id: 'knowledgeable-staff', label: 'Knowledgeable staff (14)' },
  { id: 'supportive-trainers', label: 'Supportive trainers (4)' },
  { id: 'free-diet-plans', label: 'Free diet plans (2)' },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'vaishnavi',
    author: 'Vaishnavi Admane',
    meta: '3 reviews · 4 photos',
    timeAgo: 'Edited a year ago',
    text: "Great gym atmosphere & all the equipment you need for a solid workout. Specially the fitness coach Kunal sir, Anissh sir is true expert, knowledgeable, attentive & always ready to help you improve. Whether you're new to fitness or experienced they tailor their guidance to fit your goals.",
    topics: ['knowledgeable-staff', 'supportive-trainers'],
  },
  {
    id: 'hemanya',
    author: 'Hemanya Singh',
    meta: '2 reviews',
    timeAgo: '2 years ago',
    text: "Best gym experience ever. The coaches here are outstanding, knowledgeable, encouraging, and always willing to go the extra mile to ensure you're using the right form and staying motivated. They personalize workouts to fit your goals and support members with free diet plans.",
    topics: ['knowledgeable-staff', 'supportive-trainers', 'free-diet-plans'],
  },
  {
    id: 'chirag',
    author: 'Chirag Shetty',
    meta: 'Local Guide · 23 reviews · 3 photos',
    timeAgo: 'A year ago',
    text: "Great Gym! Clean, well-equipped, and welcoming. The staff is friendly and always ready to help — shoutout to Aditya and Kunal sir! There's a good variety of machines and free weights for every muscle group.",
    topics: ['knowledgeable-staff', 'supportive-trainers'],
  },
];

export const TIME_SLOTS = [
  '06:00 AM',
  '07:30 AM',
  '09:00 AM',
  '10:30 AM',
  '12:30 PM',
  '03:00 PM',
  '05:30 PM',
  '07:00 PM',
  '08:30 PM',
  '09:30 PM',
];
