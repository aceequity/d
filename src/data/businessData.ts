export interface PoolService {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  headline: string;
  quote: string;
  serviceTag: string;
  rating: number;
}

export interface ServiceAreaCity {
  name: string;
  region: string;
  focusNote: string;
}

export const BUSINESS_INFO = {
  name: 'Pelican Bay Pools',
  foundedYear: 2008,
  rocNumber: 'ROC# 268548',
  phoneDisplay: '(623) 825-7004',
  phoneHref: 'tel:+16238257004',
  email: 'info@pelicanbaypools.com',
  emailHref: 'mailto:info@pelicanbaypools.com',
  addressLine1: '20280 N 59th Avenue, Suite 115-733',
  addressLine2: 'Glendale, AZ 85308',
  fullAddress: '20280 N 59th Avenue, Suite 115-733, Glendale, AZ 85308',
  unifiedClaim:
    'Serving the Greater Phoenix Valley Since 2008 — Over 25+ Years of Industry Expertise',
  copyrightYear: 2026,
  ratings: {
    googleScore: '4.3',
    googleCount: 32,
    topRatedLocalScore: '4.8',
    bbbRating: 'A+',
  },
} as const;

export const SITE_IMAGES = {
  heroPool: '/src/assets/images/hero_arizona_pool_1797054492454.jpg',
  equipmentPad: '/src/assets/images/equipment_variable_pump_1797054492986.jpg',
  smartAutomation: '/src/assets/images/smart_pool_automation_1797054497574.jpg',
  crystalWater: '/src/assets/images/pool_care_crystal_water_1797054495389.jpg',
  heatedPool: '/src/assets/images/pool_heater_comfort_1797054494066.jpg',
} as const;

/**
 * Strictly scoped to the 6 core services Pelican Bay Pools performs in-house.
 * Structural resurfacing and remodeling are intentionally excluded (referred out to trusted specialists).
 */
export const CORE_SERVICES: PoolService[] = [
  {
    id: 'weekly-maintenance',
    number: '01',
    title: 'Weekly Pool Maintenance & Chemical Balancing',
    shortTitle: 'Weekly Maintenance',
    summary:
      'Consistent weekly water testing, balanced pH and sanitizer levels, skimming, brushing, and filter checks so your pool stays clear, healthy, and comfortable without harsh chlorine odor.',
    highlights: [
      'Precision pH, alkalinity & sanitizer balancing for chlorine and salt pools',
      'Algae prevention & green-pool recovery chemistry',
      'Filter cleaning, sand changes & circulation inspections',
    ],
    image: SITE_IMAGES.crystalWater,
    imageAlt:
      'Crystal-clear turquoise residential swimming pool water over sunlit travertine steps maintained by Pelican Bay Pools',
    featured: true,
  },
  {
    id: 'equipment-repair',
    number: '02',
    title: 'Pool Equipment Repair & Diagnostics',
    shortTitle: 'Equipment Repair',
    summary:
      'Accurate root-cause troubleshooting and residential repair for pool pumps, motors, filters, multiport valves, timers, underwater LED lighting, salt cells, and in-floor cleaning systems.',
    highlights: [
      'Pump motor rebuilds, mechanical seals & plumbing leak fixes',
      'Pool lighting, timer repairs & electrical troubleshooting',
      'Pop-up / in-floor cleaning systems & salt system repair',
    ],
    image: SITE_IMAGES.equipmentPad,
    imageAlt:
      'Neatly plumbed residential Arizona pool equipment pad featuring a variable-speed pump, cartridge filter, and pressure manifold',
    featured: true,
  },
  {
    id: 'heater-service',
    number: '03',
    title: 'Pool Heater Maintenance & Repair',
    shortTitle: 'Heater Service',
    summary:
      'Keep your pool and attached spa comfortable through cool desert mornings and winter evenings with thorough gas and electric heater diagnostics, maintenance, repair, and replacement.',
    highlights: [
      'Gas & electric pool and spa heater diagnostics and repairs',
      'Annual heat exchanger, ignition & safety valve maintenance',
      'New heater installations integrated with your automation panel',
    ],
    image: SITE_IMAGES.heatedPool,
    imageAlt:
      'Heated Glendale backyard swimming pool and raised stone spa with gentle morning mist rising off warm turquoise water',
  },
  {
    id: 'smart-automation',
    number: '04',
    title: 'Smart Pool Automation Installation',
    shortTitle: 'Smart Automation',
    summary:
      'Control pump schedules, spa heat, spillovers, and underwater LED lighting right from your phone or wall panel. We diagnose existing automation controllers and install streamlined modern systems.',
    highlights: [
      'Automated control system installation & valve actuator setup',
      'Smartphone scheduling for pumps, heaters, lights & water features',
      'Automation panel troubleshooting & sensor calibration',
    ],
    image: SITE_IMAGES.smartAutomation,
    imageAlt:
      'Illuminated twilight Arizona swimming pool and spillover spa controlled by smart pool automation',
  },
  {
    id: 'variable-speed-pumps',
    number: '05',
    title: 'Energy-Star Variable Speed Pump & Equipment Upgrades',
    shortTitle: 'Variable Speed Pumps',
    summary:
      'Upgrade aging single-speed motors to quiet, ENERGY STAR® certified variable-speed pumps, modern LED pool lights, high-efficiency filters, and salt chlorine generators that lower monthly Arizona utility bills.',
    highlights: [
      'ENERGY STAR® variable-speed pump sizing & turnkey installation',
      'Salt chlorine generator & cartridge filter upgrades',
      'Cleaner circulation with lower electrical draw year-round',
    ],
  },
  {
    id: 'acid-wash-draining',
    number: '06',
    title: 'Acid Washing & Pool Draining',
    shortTitle: 'Acid Wash & Draining',
    summary:
      'Arizona hard water and extreme summer heat concentrate calcium and dissolved solids fast. We safely drain, acid wash, sanitize surfaces, and restart balanced fresh water when your pool needs a reset.',
    highlights: [
      'Safe desert-weather pool draining & surface washdowns',
      'Targeted acid washing for stubborn algae & mineral staining',
      'Complete startup water chemistry after refill',
    ],
  },
];

/**
 * Verified authentic customer reviews from Pelican Bay Pools (timestamps omitted for timeless social proof).
 */
export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'james-r',
    author: 'James R.',
    location: 'Glendale, AZ',
    headline: 'Timely And Very Professional',
    quote:
      'We have had Pelican Bay Pools service for some time now. They have provided excellent service each and every time. They are timely and very professional.',
    serviceTag: 'Ongoing Pool Service',
    rating: 5,
  },
  {
    id: 'rich-t',
    author: 'Rich T.',
    location: 'Glendale, AZ',
    headline: 'Very Pleased With Their Service',
    quote:
      'Pelican acid washed my pool and performed lighting and pool pump repairs. I was very pleased with their service and would recommend and use Pelican again. My pool also needed the scale removed from the tile and they referred a contractor who did an outstanding job.',
    serviceTag: 'Acid Wash, Lighting & Pump Repair',
    rating: 5,
  },
  {
    id: 'maria-o',
    author: 'Maria O.',
    location: 'Greater Phoenix Valley',
    headline: 'Responsive From Office To Field',
    quote: 'Great customer service from the office to the field!',
    serviceTag: 'Verified Customer',
    rating: 5,
  },
  {
    id: 'vera-s',
    author: 'Vera S.',
    location: 'Greater Phoenix Valley',
    headline: 'Trusted Technical Expertise',
    quote: 'Very pleased with expertise and work done.',
    serviceTag: 'Verified Customer',
    rating: 5,
  },
  {
    id: 'mary-ross-s',
    author: 'Mary Ross S.',
    location: 'Greater Phoenix Valley',
    headline: 'Dependable Every Visit',
    quote: 'Very professional!',
    serviceTag: 'Verified Customer',
    rating: 5,
  },
];

export const SERVICE_AREAS: ServiceAreaCity[] = [
  {
    name: 'Glendale',
    region: 'Headquarters',
    focusNote: 'Home base near 59th Ave & Loop 101 — fastest dispatch for diagnostics and weekly routes.',
  },
  {
    name: 'Peoria',
    region: 'Northwest Valley',
    focusNote: 'Weekly chemical service, variable-speed pump upgrades, and equipment repair across Peoria.',
  },
  {
    name: 'Phoenix',
    region: 'Central & North Valley',
    focusNote: 'Full residential pump, filter, heater, and smart automation coverage across Phoenix.',
  },
  {
    name: 'Surprise',
    region: 'West Valley',
    focusNote: 'Hard-water draining, acid washing, salt system care, and equipment diagnostics.',
  },
  {
    name: 'Sun City',
    region: 'Northwest Valley',
    focusNote: 'Reliable, punctual pool maintenance and quiet energy-efficient motor replacements.',
  },
  {
    name: 'Scottsdale',
    region: 'East Valley',
    focusNote: 'Heater service, LED lighting repairs, and automated spa/pool control systems.',
  },
  {
    name: 'Anthem',
    region: 'North Valley',
    focusNote: 'Year-round heater tuning, variable-speed pumps, and clear water maintenance.',
  },
  {
    name: 'Cave Creek',
    region: 'North Valley',
    focusNote: 'Desert debris management, filtration repair, and automation troubleshooting.',
  },
  {
    name: 'Goodyear',
    region: 'Southwest Valley',
    focusNote: 'Complete pool equipment repairs, green-pool turnarounds, and seasonal drains.',
  },
  {
    name: 'Litchfield Park',
    region: 'West Valley',
    focusNote: 'Dedicated residential maintenance and turnkey equipment installations.',
  },
];
