export type ServiceOption =
  | 'Website'
  | 'SEO'
  | 'Social Media'
  | 'Google Business Profile'
  | 'Complete Growth Package'
  | 'Branding';

export type DemoProjectId = 'salon' | 'restaurant' | 'clinic';

export type SectionId =
  | 'top'
  | 'services'
  | 'process'
  | 'work'
  | 'about'
  | 'faq'
  | 'contact';

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  storyCaption: string;
  description: string;
  highlights: string[];
  optionValue: ServiceOption;
  accent: 'cyan' | 'green' | 'pink' | 'amber' | 'featured' | 'purple';
  featured?: boolean;
  iconKey: 'laptop' | 'search-map' | 'hashtag' | 'pin' | 'rocket' | 'pen';
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  storyCaption: string;
  description: string;
  accent: 'green' | 'cyan';
  image: string;
  imageAlt: string;
}

export interface ConceptProject {
  id: DemoProjectId;
  shortName: string;
  category: string;
  dropdownSubtitle: string;
  title: string;
  location: string;
  previewBadge: string;
  previewMetric: string;
  previewTags: string[];
  previewAction: string;
  goal: string;
  built: string;
  theme: 'rose' | 'amber' | 'sky';
  modalHeaderMeta: string;
  modalHeaderTitle: string;
  modalHeaderSub: string;
  modalSectionTitle: string;
  modalItems?: { name: string; price: string }[];
  modalTreatments?: string[];
  modalCtaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '919800000000';

export function buildWhatsAppUrl(text?: string): string {
  if (!text) return `https://wa.me/${WHATSAPP_NUMBER}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-web',
    title: 'Website Development',
    shortDesc: 'Fast, mobile-first sites for calls & bookings',
    storyCaption: 'Built for 1-tap calls',
    description:
      'A fast, mobile-friendly website designed to get you more calls, bookings, and WhatsApp enquiries.',
    highlights: [
      'Mobile-first fast loading pages',
      'Direct Call & 1-tap WhatsApp buttons',
      'Clean service/price display & contact form',
    ],
    optionValue: 'Website',
    accent: 'cyan',
    iconKey: 'laptop',
    image: '/src/assets/images/service_web_dev_1797149793298.jpg',
    imageAlt: 'Laptop and smartphone showing a fast responsive business website with call button',
  },
  {
    id: 'srv-seo',
    title: 'Local SEO',
    shortDesc: 'Rank higher for "near me" Google searches',
    storyCaption: 'Found on nearby searches',
    description:
      'Show up on Google when nearby customers search "near me" for what you sell.',
    highlights: [
      'Tiruvallur & nearby keyword optimization',
      'On-page speed & search-friendly structure',
      'Monthly visibility & ranking check-ins',
    ],
    optionValue: 'SEO',
    accent: 'green',
    iconKey: 'search-map',
    image: '/src/assets/images/service_local_seo_1797149794637.jpg',
    imageAlt: 'Local customer searching nearby shops on a smartphone along an evening street',
  },
  {
    id: 'srv-social',
    title: 'Social Media Marketing',
    shortDesc: 'Consistent branded posts for local audiences',
    storyCaption: 'Posts & reels that stick',
    description:
      'Consistent, branded posts that keep your business active and visible to local audiences.',
    highlights: [
      'Custom Instagram & Facebook post designs',
      'Local festival & offer campaign creatives',
      'Consistent weekly posting schedule',
    ],
    optionValue: 'Social Media',
    accent: 'pink',
    iconKey: 'hashtag',
    image: '/src/assets/images/service_social_media_1797149796467.jpg',
    imageAlt: 'Creator filming cafe and boutique content on a smartphone gimbal with studio lighting',
  },
  {
    id: 'srv-gbp',
    title: 'Google Business Profile',
    shortDesc: 'Stand out on Google Maps with 5-star trust',
    storyCaption: 'Pinned on Google Maps',
    description:
      'Get found on Google Maps with accurate details, photos, and a strong review setup.',
    highlights: [
      'Complete Maps setup & category tuning',
      'Storefront photo & business hours polish',
      'Easy WhatsApp review link for customers',
    ],
    optionValue: 'Google Business Profile',
    accent: 'amber',
    iconKey: 'pin',
    image: '/src/assets/images/service_google_maps_1797149797117.jpg',
    imageAlt: 'Glowing location pin hovering above warmly lit local storefronts at dusk',
  },
  {
    id: 'srv-growth',
    title: 'Complete Growth Package',
    shortDesc: 'Website + SEO + Social in one simple plan',
    storyCaption: 'More walk-ins & leads',
    description:
      'Website, SEO, and social media combined into one simple plan to steadily grow your business.',
    highlights: [
      'Custom business website + Google Maps setup',
      'Local SEO + monthly social media posts',
      'Priority founder support on WhatsApp',
    ],
    optionValue: 'Complete Growth Package',
    accent: 'featured',
    featured: true,
    iconKey: 'rocket',
    image: '/src/assets/images/service_growth_package_1797149797552.jpg',
    imageAlt: 'Bustling modern neighborhood storefront welcoming evening shoppers',
  },
  {
    id: 'srv-brand',
    title: 'Branding & Graphic Design',
    shortDesc: 'Clean logo & memorable visual identity',
    storyCaption: 'Identity people remember',
    description:
      'A clean logo and visual identity that make your business look professional and memorable.',
    highlights: [
      'Clean logo & matching color palette',
      'Visiting card, banner & menu templates',
      'Consistent look across print & online',
    ],
    optionValue: 'Branding',
    accent: 'purple',
    iconKey: 'pen',
    image: '/src/assets/images/service_branding_design_1797149797708.jpg',
    imageAlt: 'Logo sketches, color swatches, embossed visiting cards, and branded packaging on a dark desk',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    storyCaption: '15-min friendly chat',
    description:
      'A quick 15-minute call or WhatsApp chat to understand your business and goals.',
    accent: 'green',
    image: '/src/assets/images/process_discover_1797150029201.jpg',
    imageAlt: 'Local business owner chatting over coffee with a digital strategist to discuss goals',
  },
  {
    number: '02',
    title: 'Build',
    storyCaption: 'Crafted & reviewed',
    description:
      'We design and build your website or campaign—you simply review and approve.',
    accent: 'cyan',
    image: '/src/assets/images/process_build_1797150030202.jpg',
    imageAlt: 'Web designer crafting a clean modern website layout on monitor and drawing tablet',
  },
  {
    number: '03',
    title: 'Launch',
    storyCaption: 'Tested on every screen',
    description:
      'We take everything live and test it thoroughly on mobile and desktop.',
    accent: 'green',
    image: '/src/assets/images/process_launch_1797150033557.jpg',
    imageAlt: 'Smartphone and laptop showing a freshly launched responsive local business website live',
  },
  {
    number: '04',
    title: 'Grow',
    storyCaption: 'Steady local momentum',
    description: 'We track performance and support you as your business grows.',
    accent: 'cyan',
    image: '/src/assets/images/process_grow_1797150032965.jpg',
    imageAlt: 'Thriving warmly lit neighborhood shopfront welcoming happy evening customers',
  },
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'salon',
    shortName: 'Glow Studio Demo',
    category: 'Salon',
    dropdownSubtitle: 'In-House Salon Demo',
    title: 'Salon Website Demo',
    location: 'Glow Studio · Mobile Demo',
    previewBadge: 'Built by Us',
    previewMetric: '₹499+',
    previewTags: ['Service Menu', 'WhatsApp'],
    previewAction: '1-Tap Book',
    goal: 'Designed for busy Tiruvallur salons so customers can check prices and book on their phone in seconds.',
    built:
      'Fast mobile-first layout we made in-house with a clean price menu and 1-tap WhatsApp booking.',
    theme: 'rose',
    modalHeaderMeta: 'Sample Salon Layout · Open 10 AM – 8:30 PM',
    modalHeaderTitle: 'Glow Studio — In-House Demo',
    modalHeaderSub: 'Sample Google Maps & Mobile Booking Experience',
    modalSectionTitle: 'Sample Service Menu',
    modalItems: [
      { name: 'Haircut & Styling', price: '₹499' },
      { name: 'Bridal & Party Makeup', price: '₹4,500' },
      { name: 'Hydra Glow Facial', price: '₹1,299' },
    ],
    modalCtaLabel: 'Want a Salon Website Like This? Enquire Now',
  },
  {
    id: 'restaurant',
    shortName: 'Spice Route Demo',
    category: 'Restaurant',
    dropdownSubtitle: 'In-House Restaurant Demo',
    title: 'Restaurant Website Demo',
    location: 'Spice Route · Mobile Demo',
    previewBadge: 'Built by Us',
    previewMetric: 'Fast Menu',
    previewTags: ['Digital Menu', 'Maps'],
    previewAction: 'Order Now',
    goal: 'Designed for local eateries so nearby diners find the menu, location, and ordering button instantly.',
    built:
      'Visual digital menu we crafted in-house with Google Maps directions and direct call/WhatsApp ordering.',
    theme: 'amber',
    modalHeaderMeta: 'Sample Restaurant Layout · Dine-in & Takeaway',
    modalHeaderTitle: 'Spice Route — In-House Demo',
    modalHeaderSub: 'Sample Mobile Menu & Table Booking Experience',
    modalSectionTitle: 'Sample Specials Menu',
    modalItems: [
      { name: 'Chettinad Chicken Biryani', price: '₹280' },
      { name: 'Paneer Butter Masala + 2 Naan', price: '₹240' },
      { name: 'South Indian Filter Coffee', price: '₹60' },
    ],
    modalCtaLabel: 'Build This for Your Restaurant',
  },
  {
    id: 'clinic',
    shortName: 'CarePlus Demo',
    category: 'Dental Clinic',
    dropdownSubtitle: 'In-House Clinic Demo',
    title: 'Dental Clinic Website Demo',
    location: 'CarePlus · Mobile Demo',
    previewBadge: 'Built by Us',
    previewMetric: 'Easy Booking',
    previewTags: ['Doctors', 'Treatments'],
    previewAction: 'Book Visit',
    goal: 'Designed for neighborhood clinics to build trust with first-time patients and simplify bookings.',
    built:
      'Clean clinic profile we built in-house with specialist details, treatment list, and instant enquiry form.',
    theme: 'sky',
    modalHeaderMeta: 'Sample Clinic Layout · Mon–Sat 9:30 AM – 8 PM',
    modalHeaderTitle: 'CarePlus Dental — In-House Demo',
    modalHeaderSub: 'Sample Specialist Profile & Appointment Booking Experience',
    modalSectionTitle: 'Sample Treatments List',
    modalTreatments: [
      'Painless Root Canal',
      'Teeth Whitening',
      'Dental Implants',
      'Braces & Aligners',
    ],
    modalCtaLabel: 'Build This for Your Clinic',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'How long does it take to build a website?',
    answer:
      'Typically 1 to 2 weeks, depending on the number of pages and features you need.',
  },
  {
    question: 'How much do your services cost?',
    answer:
      'Pricing depends on your requirements. We offer straightforward packages built for small and local businesses—message us for a free, no-obligation quote.',
  },
  {
    question: 'Do I need to know anything technical?',
    answer:
      'Not at all. We handle the setup, design, and updates for you, and explain everything in plain language.',
  },
  {
    question: 'Can I start with just one service?',
    answer:
      'Yes. You can start with a Google Business Profile setup or a simple website, and add more services whenever you are ready.',
  },
];

export const SERVICE_SELECT_OPTIONS: ServiceOption[] = [
  'Website',
  'SEO',
  'Social Media',
  'Google Business Profile',
  'Complete Growth Package',
  'Branding',
];
