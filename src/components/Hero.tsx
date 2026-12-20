import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CornerUpRight,
  Globe,
  Headphones,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  FacebookIcon,
  GopuramHorizonSilhouette,
  GopuramMiniIcon,
  InstagramIcon,
  LinkedInIcon,
} from './Icons';

type BusinessScenarioId = 'boutique' | 'salon' | 'restaurant' | 'clinic';
type PhoneTab = 'directions' | 'call' | 'website';

interface MonthlyPoint {
  month: string;
  leads: number;
  height: number;
}

interface BusinessScenario {
  id: BusinessScenarioId;
  label: string;
  businessName: string;
  neighborhood: string;
  image: string;
  imageAlt: string;
  fallbackGradient: string;
  rating: string;
  reviews: number;
  hours: string;
  leadsDelta: string;
  trafficDelta: string;
  rankKeyword: string;
  distanceEta: string;
  callStat: string;
  websiteCta: string;
  monthly: MonthlyPoint[];
}

const BUSINESS_SCENARIOS: BusinessScenario[] = [
  {
    id: 'boutique',
    label: 'Retail Shop',
    businessName: 'Aura Boutique Store',
    neighborhood: 'Retail Storefront Demo',
    image: '/src/assets/images/hero_boutique_chennai_1797146992867.jpg',
    imageAlt: 'Modern upscale boutique storefront glowing at dusk',
    fallbackGradient: 'from-amber-950 via-navy-900 to-navy-950',
    rating: '4.8',
    reviews: 148,
    hours: 'Open · Closes 9 PM',
    leadsDelta: '+238%',
    trafficDelta: '+195%',
    rankKeyword: '"boutique near me"',
    distanceEta: '6 min · 1.8 km away',
    callStat: '48 direct calls this month',
    websiteCta: 'Shop New Arrivals · 1-Tap WhatsApp',
    monthly: [
      { month: 'M1', leads: 34, height: 28 },
      { month: 'M2', leads: 52, height: 42 },
      { month: 'M3', leads: 68, height: 52 },
      { month: 'M4', leads: 96, height: 68 },
      { month: 'M5', leads: 124, height: 84 },
      { month: 'M6', leads: 158, height: 100 },
    ],
  },
  {
    id: 'salon',
    label: 'Salon & Spa',
    businessName: 'Glow Studio Salon',
    neighborhood: 'Salon & Spa Demo',
    image: '/src/assets/images/hero_salon_chennai_1797146987122.jpg',
    imageAlt: 'Modern hair and beauty salon interior with oak mirrors',
    fallbackGradient: 'from-rose-950 via-fuchsia-950 to-navy-950',
    rating: '4.9',
    reviews: 214,
    hours: 'Open · Closes 8:30 PM',
    leadsDelta: '+264%',
    trafficDelta: '+224%',
    rankKeyword: '"best salon near me"',
    distanceEta: '5 min · 1.4 km away',
    callStat: '72 booking enquiries/mo',
    websiteCta: 'View Service Menu · Book Chair',
    monthly: [
      { month: 'M1', leads: 42, height: 30 },
      { month: 'M2', leads: 64, height: 45 },
      { month: 'M3', leads: 88, height: 58 },
      { month: 'M4', leads: 118, height: 74 },
      { month: 'M5', leads: 146, height: 88 },
      { month: 'M6', leads: 184, height: 100 },
    ],
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    businessName: 'Avaana South Kitchen',
    neighborhood: 'Restaurant Demo',
    image: '/src/assets/images/hero_restaurant_chennai_1797146989999.jpg',
    imageAlt: 'Contemporary South Indian restaurant facade at twilight',
    fallbackGradient: 'from-orange-950 via-amber-950 to-navy-950',
    rating: '4.8',
    reviews: 340,
    hours: 'Open · Closes 11 PM',
    leadsDelta: '+312%',
    trafficDelta: '+278%',
    rankKeyword: '"family dining near me"',
    distanceEta: '8 min · 2.3 km away',
    callStat: '115 table & order taps/mo',
    websiteCta: 'Explore Digital Menu · Reserve',
    monthly: [
      { month: 'M1', leads: 58, height: 32 },
      { month: 'M2', leads: 86, height: 48 },
      { month: 'M3', leads: 114, height: 60 },
      { month: 'M4', leads: 152, height: 76 },
      { month: 'M5', leads: 194, height: 90 },
      { month: 'M6', leads: 242, height: 100 },
    ],
  },
  {
    id: 'clinic',
    label: 'Dental Clinic',
    businessName: 'HealWell Dental Care',
    neighborhood: 'Dental Clinic Demo',
    image: '/src/assets/images/hero_clinic_chennai_1797146989151.jpg',
    imageAlt: 'Bright modern dental and wellness clinic reception',
    fallbackGradient: 'from-sky-950 via-teal-950 to-navy-950',
    rating: '4.9',
    reviews: 186,
    hours: 'Open · Closes 8 PM',
    leadsDelta: '+194%',
    trafficDelta: '+188%',
    rankKeyword: '"dental clinic near me"',
    distanceEta: '4 min · 1.1 km away',
    callStat: '64 patient appointments/mo',
    websiteCta: 'Meet Specialists · Book Visit',
    monthly: [
      { month: 'M1', leads: 28, height: 28 },
      { month: 'M2', leads: 44, height: 44 },
      { month: 'M3', leads: 62, height: 58 },
      { month: 'M4', leads: 84, height: 74 },
      { month: 'M5', leads: 106, height: 88 },
      { month: 'M6', leads: 132, height: 100 },
    ],
  },
];

function YouTubeMiniIcon({ className = 'w-3 h-3' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

export function Hero() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [activeId, setActiveId] = useState<BusinessScenarioId>('boutique');
  const [autoCycle, setAutoCycle] = useState(true);
  const [activeBarIndex, setActiveBarIndex] = useState<number>(5);
  const [phoneTab, setPhoneTab] = useState<PhoneTab>('directions');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const activeScenario =
    BUSINESS_SCENARIOS.find((s) => s.id === activeId) ?? BUSINESS_SCENARIOS[0];
  const activePoint = activeScenario.monthly[activeBarIndex] ?? activeScenario.monthly[5];

  useEffect(() => {
    if (!autoCycle) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = BUSINESS_SCENARIOS.findIndex((s) => s.id === prev);
        return BUSINESS_SCENARIOS[(idx + 1) % BUSINESS_SCENARIOS.length].id;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const handleSelectScenario = (id: BusinessScenarioId) => {
    setAutoCycle(false);
    setActiveId(id);
    setActiveBarIndex(5);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateY: x * 6,
      rotateX: -y * 4.5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <section
      id="top"
      className="relative hero-atmosphere pt-28 sm:pt-36 lg:pt-40 pb-8 lg:pb-12 overflow-hidden"
    >
      {/* Subtle Dot-Grid Texture */}
      <div className="absolute inset-0 dot-grid-bg opacity-30 pointer-events-none" />

      {/* Ambient Deep Cyan & Emerald Aurora Glows */}
      <div className="aurora-orb absolute -top-24 -left-24 w-80 sm:w-96 h-80 sm:h-96 rounded-full bg-neon-cyan/18 blur-[110px] pointer-events-none" />
      <div
        className="aurora-orb absolute top-12 -right-20 w-[340px] sm:w-[480px] h-[340px] sm:h-[480px] rounded-full bg-neon-green/22 blur-[130px] pointer-events-none"
        style={{ animationDelay: '2.5s' }}
      />
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[560px] h-48 rounded-full bg-neon-cyan/12 blur-[120px] pointer-events-none" />

      {/* Glowing Chennai Temple Gopuram Silhouette on Right Horizon */}
      <GopuramHorizonSilhouette className="absolute top-28 right-4 lg:right-10 w-64 h-64 lg:w-80 lg:h-80 opacity-40 pointer-events-none hidden sm:block drop-shadow-[0_0_24px_rgba(34,255,136,0.4)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-7 items-center">
          {/* ==================== HERO LEFT COLUMN ==================== */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            {/* Glowing Pill Kicker */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/90 dark:bg-navy-900/85 border border-sky-200 dark:border-neon-cyan/45 shadow-sm dark:shadow-[0_0_24px_rgba(0,212,255,0.22)] max-w-full">
              <Rocket className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-600 dark:text-neon-cyan shrink-0" />
              <span className="text-[11.5px] sm:text-sm font-semibold text-slate-800 dark:text-slate-100 tracking-wide truncate">
                Digital Growth Partner for Tiruvallur Local Businesses
              </span>
            </div>

            {/* High-Impact Headline */}
            <h1 className="text-[2.35rem] sm:text-5xl xl:text-[3.75rem] font-extrabold leading-[1.06] tracking-tight text-slate-900 dark:text-white [text-wrap:balance]">
              Get More
              <br />
              <span className="relative inline-block text-neon-gradient pb-1.5 sm:pb-2">
                Local Customers
                <svg
                  className="absolute right-0 -bottom-0.5 w-[64%] h-4 overflow-visible"
                  viewBox="0 0 220 18"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="brush-path"
                    d="M4 11C62 4 148 3 216 9"
                    stroke="#10B981"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  <path
                    className="brush-path-2"
                    d="M36 16C98 11 164 10 206 14"
                    stroke="#22FF88"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    opacity="0.85"
                  />
                </svg>
              </span>
              <br />
              for Your Business
            </h1>

            {/* Subcopy */}
            <p className="text-[15px] sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl font-body">
              Fast websites, Google Maps, SEO, and social media for shops, salons, restaurants, and
              clinics in Tiruvallur — built to bring you more calls, bookings, and walk-ins.
            </p>

            {/* Dual CTA Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3.5 min-h-[54px] rounded-full btn-neon-shimmer"
              >
                <Rocket className="w-4 h-4 shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block text-[15px] sm:text-base font-extrabold whitespace-nowrap">
                    Get a Free Consultation
                  </span>
                  <span className="block text-[11px] font-bold opacity-80">
                    100% No Obligation
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 min-h-[52px] rounded-full text-[15px] sm:text-base font-semibold btn-outline-cyan whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5 text-slate-900 fill-slate-900 dark:text-white dark:fill-white" />
                <span>Explore Our Services</span>
              </a>
            </div>

            {/* Trust Line */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-neon-green shrink-0 dark:drop-shadow-[0_0_8px_rgba(34,255,136,0.65)]" />
                <span>Built for Tiruvallur Businesses</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-neon-green shrink-0 dark:drop-shadow-[0_0_8px_rgba(34,255,136,0.65)]" />
                <span>Clear Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-neon-green shrink-0 dark:drop-shadow-[0_0_8px_rgba(34,255,136,0.65)]" />
                <span>Direct WhatsApp Support</span>
              </div>
            </div>
          </div>

          {/* ==================== HERO RIGHT COLUMN: INTERACTIVE LIVE PREVIEW ==================== */}
          <div className="lg:col-span-6 relative showcase-stage mt-2 lg:mt-0">
            {/* Ambient Luminous Backdrop Behind Devices */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-neon-cyan/20 via-neon-green/25 to-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

            {/* Giant Glowing Upward Growth Arrow Rising Behind Laptop */}
            <svg
              className="hidden sm:block absolute top-4 right-24 lg:right-28 w-44 h-44 pointer-events-none z-0 drop-shadow-[0_0_24px_rgba(34,255,136,0.75)]"
              viewBox="0 0 180 180"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="heroArrowGrad"
                  x1="20"
                  y1="160"
                  x2="155"
                  y2="20"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.1" />
                  <stop offset="55%" stopColor="#22FF88" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#B8FFDA" />
                </linearGradient>
              </defs>
              <path
                d="M28 156 C 72 128, 108 86, 138 38"
                stroke="url(#heroArrowGrad)"
                strokeWidth="16"
                strokeLinecap="round"
              />
              <path
                d="M104 38 L152 24 L152 74"
                stroke="url(#heroArrowGrad)"
                strokeWidth="14"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Interactive Business Type Photo Switcher Bar */}
            <div className="relative z-30 mb-4">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-neon-green" />
                  <span>Interactive sample — see what we can build for you:</span>
                </span>
                <span className="hidden sm:inline font-hand text-xl text-emerald-700 dark:text-neon-green leading-none">
                  Grow Locally... Grow Bigger!
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Preview local business examples"
                className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
              >
                {BUSINESS_SCENARIOS.map((scenario) => {
                  const isActive = scenario.id === activeScenario.id;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectScenario(scenario.id)}
                      className={`group flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-xl border text-left transition-all shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-emerald-50 border-emerald-500 text-slate-900 shadow-sm dark:bg-neon-green/15 dark:border-neon-green/70 dark:text-white dark:shadow-[0_0_20px_rgba(34,255,136,0.22)]'
                          : 'bg-white/90 border-slate-200 text-slate-700 hover:border-sky-400 hover:text-slate-900 dark:bg-navy-900/80 dark:border-white/12 dark:text-slate-300 dark:hover:border-neon-cyan/45 dark:hover:text-white'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg overflow-hidden shrink-0 bg-gradient-to-br ${scenario.fallbackGradient} border border-slate-200/80 dark:border-white/15`}
                      >
                        {!imgErrors[scenario.id] && (
                          <img
                            src={scenario.image}
                            alt=""
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setImgErrors((prev) => ({ ...prev, [scenario.id]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        )}
                      </span>
                      <span className="text-xs font-bold whitespace-nowrap">
                        {scenario.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive 3D Tilt Stage */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="showcase-3d relative sm:pt-4 sm:pb-10 sm:pr-24 lg:pr-20"
              style={{
                transform: `rotateY(${tilt.rotateY}deg) rotateX(${tilt.rotateX}deg)`,
              }}
            >
              {/* Luminous Ring Floor Glow Under Laptop */}
              <div className="hidden sm:block absolute -bottom-2 left-6 right-24 h-12 rounded-full bg-gradient-to-r from-neon-cyan/50 via-blue-500/40 to-neon-green/50 blur-2xl opacity-75 pointer-events-none" />

              {/* Tilted 3D Laptop Assembly */}
              <div className="relative z-10">
                {/* Pop-out Local Leads Card (Desktop/Tablet) */}
                <div className="hidden sm:block absolute -top-5 -left-4 z-30 w-44 rounded-2xl p-3.5 bg-gradient-to-br from-navy-800/95 to-navy-950/95 border border-neon-cyan/55 shadow-[0_18px_40px_rgba(0,0,0,0.65),0_0_24px_rgba(0,212,255,0.22)] animate-float-slow backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-200">Local Leads</span>
                    <TrendingUp className="w-3.5 h-3.5 text-neon-green" />
                  </div>
                  <div className="text-2xl font-extrabold text-white mt-0.5 tabular-nums tracking-tight">
                    {activeScenario.leadsDelta}
                  </div>
                  <svg
                    className="w-full h-10 mt-1"
                    viewBox="0 0 140 40"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 34 L28 24 L50 28 L82 14 L104 18 L136 5"
                      stroke="#22FF88"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 34 L28 24 L50 28 L82 14 L104 18 L136 5 L136 40 L4 40 Z"
                      fill="url(#sparkLeadHero)"
                      opacity="0.32"
                    />
                    <defs>
                      <linearGradient
                        id="sparkLeadHero"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="40"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#22FF88" />
                        <stop offset="1" stopColor="#22FF88" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Laptop Screen Frame */}
                <div className="rounded-2xl sm:rounded-[22px] p-2.5 sm:p-3.5 bg-gradient-to-b from-slate-700/90 via-slate-800/95 to-navy-950 border border-white/20 shadow-[0_28px_70px_rgba(0,0,0,0.8)]">
                  <div className="rounded-xl sm:rounded-2xl bg-[#071631] border border-white/10 p-3 sm:p-4 overflow-hidden">
                    {/* Laptop Top Bar */}
                    <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/10">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500/90" />
                        <span className="w-2 h-2 rounded-full bg-amber-400/90" />
                        <span className="w-2 h-2 rounded-full bg-neon-green/90" />
                      </div>
                      <span className="text-[10.5px] font-medium text-slate-300 truncate">
                        Sample Preview · {activeScenario.neighborhood}
                      </span>
                      <span className="text-[10px] font-bold text-neon-green shrink-0">
                        Demo
                      </span>
                    </div>

                    {/* Screen KPI Grid */}
                    <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                      {/* Mobile-only Local Leads card inside grid */}
                      <div className="sm:hidden rounded-xl p-3 bg-navy-900/95 border border-neon-cyan/40">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-300">
                            Local Leads
                          </span>
                          <TrendingUp className="w-3 h-3 text-neon-green" />
                        </div>
                        <div className="text-xl font-extrabold text-neon-green mt-1 tabular-nums">
                          {activeScenario.leadsDelta}
                        </div>
                        <svg
                          className="w-full h-8 mt-1"
                          viewBox="0 0 120 30"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2 26 L26 18 L48 22 L76 11 L96 14 L118 3"
                            stroke="#22FF88"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      {/* Desktop spacer behind pop-out card */}
                      <div className="hidden sm:block" />

                      {/* Interactive Growth Trends Bar Chart */}
                      <div className="rounded-xl p-3 bg-navy-900/95 border border-neon-cyan/25 relative overflow-hidden">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="text-[11px] sm:text-xs font-semibold text-slate-200 truncate">
                            Growth Trends
                          </span>
                          <span className="text-[10px] font-bold text-neon-green tabular-nums shrink-0">
                            {activePoint.month}: {activePoint.leads} leads
                          </span>
                        </div>
                        <div className="relative h-20 sm:h-24 flex items-end gap-1.5 pt-3">
                          {activeScenario.monthly.map((pt, idx) => {
                            const isBarActive = idx === activeBarIndex;
                            return (
                              <button
                                key={pt.month}
                                type="button"
                                onMouseEnter={() => setActiveBarIndex(idx)}
                                onClick={() => setActiveBarIndex(idx)}
                                aria-label={`${pt.month}: ${pt.leads} local leads`}
                                className="flex-1 h-full flex flex-col justify-end items-center group cursor-pointer focus:outline-none"
                              >
                                <span
                                  className={`w-full rounded-t-sm transition-all duration-300 ${
                                    isBarActive
                                      ? 'bg-gradient-to-t from-neon-cyan to-neon-green shadow-[0_0_12px_rgba(34,255,136,0.75)]'
                                      : 'bg-gradient-to-t from-blue-600/55 to-neon-cyan/75 group-hover:to-neon-green/80'
                                  }`}
                                  style={{ height: `${pt.height}%` }}
                                />
                              </button>
                            );
                          })}
                        </div>
                        <div className="flex justify-between text-[9px] text-slate-400 mt-1 tabular-nums">
                          {activeScenario.monthly.map((pt, idx) => (
                            <span
                              key={pt.month}
                              className={
                                idx === activeBarIndex ? 'text-neon-green font-bold' : ''
                              }
                            >
                              {pt.month}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Bottom-Left: Google Maps #1 Ranked */}
                      <div className="rounded-xl p-3 bg-navy-900/95 border border-white/12 flex items-center gap-2.5 sm:gap-3">
                        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-rose-500/15 border border-rose-500/35 flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-rose-500 fill-rose-500/25" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-[11px] sm:text-xs font-bold text-white truncate">
                            Google Maps
                          </div>
                          <div className="text-[9.5px] text-slate-400 truncate">
                            {activeScenario.rankKeyword}
                          </div>
                          <span className="mt-1 inline-block px-2 py-0.5 rounded-full bg-neon-green text-navy-950 text-[10px] font-extrabold shadow-[0_0_12px_rgba(34,255,136,0.4)] whitespace-nowrap">
                            #1 Ranked
                          </span>
                        </div>
                      </div>

                      {/* Bottom-Right: Website Traffic */}
                      <div className="rounded-xl p-3 bg-navy-900/95 border border-neon-green/30">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] sm:text-xs font-semibold text-slate-300 truncate">
                            Website Traffic
                          </span>
                          <TrendingUp className="w-3 h-3 text-neon-green shrink-0" />
                        </div>
                        <div className="text-lg sm:text-xl font-extrabold text-white mt-0.5 tabular-nums">
                          {activeScenario.trafficDelta}
                        </div>
                        <svg
                          className="w-full h-8 mt-0.5"
                          viewBox="0 0 120 28"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M2 24 L26 20 L48 22 L72 12 L94 15 L118 4"
                            stroke="#22FF88"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M2 24 L26 20 L48 22 L72 12 L94 15 L118 4 L118 28 L2 28 Z"
                            fill="url(#trafficFill)"
                            opacity="0.28"
                          />
                          <defs>
                            <linearGradient
                              id="trafficFill"
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="28"
                              gradientUnits="userSpaceOnUse"
                            >
                              <stop stopColor="#00D4FF" />
                              <stop offset="1" stopColor="#00D4FF" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metallic Laptop Base Deck (Desktop/Tablet) */}
                <div className="hidden sm:block relative mx-auto w-[96%] h-5 -mt-1 rounded-b-2xl bg-gradient-to-b from-slate-300 via-slate-400 to-slate-600 shadow-[0_14px_30px_rgba(0,0,0,0.75)] border-t border-white/60">
                  <div className="w-20 h-1.5 mx-auto rounded-b-full bg-slate-700/70" />
                </div>
              </div>

              {/* Glossy Smartphone Mockup with Real Generated Photography & Interactive Actions */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-1 sm:right-0 w-full sm:w-52 lg:w-56 rounded-2xl sm:rounded-[26px] p-2 bg-gradient-to-b from-slate-700 to-slate-900 border border-slate-500/70 shadow-[0_24px_55px_rgba(0,0,0,0.85),0_0_30px_rgba(34,255,136,0.2)] sm:animate-float-med z-20">
                <div className="bg-white rounded-xl sm:rounded-[20px] overflow-hidden text-slate-900">
                  <div className="grid grid-cols-12 sm:block">
                    {/* Real Generated Business Photo Header */}
                    <div
                      className={`col-span-5 sm:col-span-12 relative min-h-[126px] sm:h-28 overflow-hidden bg-gradient-to-br ${activeScenario.fallbackGradient}`}
                    >
                      {!imgErrors[activeScenario.id] && (
                        <img
                          key={activeScenario.image}
                          src={activeScenario.image}
                          alt={activeScenario.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [activeScenario.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-500"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                      <div className="absolute bottom-2 left-2.5 right-10 text-white">
                        <div className="text-[11px] font-bold leading-tight truncate">
                          {activeScenario.businessName}
                        </div>
                        <div className="text-[9.5px] text-slate-200 truncate">
                          {activeScenario.neighborhood}
                        </div>
                      </div>
                      <span className="absolute bottom-2 right-2 w-7 h-7 rounded-full bg-white flex items-center justify-center shadow-md text-xs font-extrabold text-blue-600 border border-slate-100">
                        G
                      </span>
                    </div>

                    {/* Interactive Profile Body */}
                    <div className="col-span-7 sm:col-span-12 p-3 sm:p-2.5 space-y-2">
                      <div className="flex items-center justify-between gap-1 text-xs tabular-nums">
                        <div className="flex items-center gap-1">
                          <span className="font-extrabold text-slate-900 text-sm">
                            {activeScenario.rating}
                          </span>
                          <span className="text-amber-400 text-xs">★★★★★</span>
                          <span className="text-[10px] text-slate-500">
                            ({activeScenario.reviews})
                          </span>
                        </div>
                      </div>
                      <div className="text-[11px] sm:text-[10px] font-semibold text-emerald-600">
                        {activeScenario.hours}
                      </div>

                      {/* Interactive Phone Action Buttons */}
                      <div className="grid grid-cols-3 gap-1.5 pt-0.5 text-center">
                        <button
                          type="button"
                          onClick={() => setPhoneTab('call')}
                          className={`py-1.5 rounded-lg text-[9.5px] font-bold flex flex-col items-center gap-0.5 transition-colors cursor-pointer ${
                            phoneTab === 'call'
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                          }`}
                        >
                          <Phone className="w-3 h-3" />
                          <span>Call</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhoneTab('directions')}
                          className={`py-1.5 rounded-lg text-[9.5px] font-bold flex flex-col items-center gap-0.5 transition-colors cursor-pointer ${
                            phoneTab === 'directions'
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                          }`}
                        >
                          <CornerUpRight className="w-3 h-3" />
                          <span>Directions</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPhoneTab('website')}
                          className={`py-1.5 rounded-lg text-[9.5px] font-bold flex flex-col items-center gap-0.5 transition-colors cursor-pointer ${
                            phoneTab === 'website'
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                          }`}
                        >
                          <Globe className="w-3 h-3" />
                          <span>Website</span>
                        </button>
                      </div>

                      {/* Interactive Live Mini-Pane */}
                      <div className="h-14 rounded-xl border relative overflow-hidden flex items-center justify-center px-2.5 text-center transition-all bg-slate-50 border-slate-200">
                        {phoneTab === 'directions' && (
                          <>
                            <div
                              className="absolute inset-0 bg-emerald-50 opacity-75"
                              style={{
                                backgroundImage:
                                  'linear-gradient(90deg, #94a3b8 1px, transparent 1px), linear-gradient(#94a3b8 1px, transparent 1px)',
                                backgroundSize: '14px 14px',
                              }}
                            />
                            <div className="absolute inset-x-0 top-1/2 h-1.5 bg-amber-300/75 -rotate-12" />
                            <div className="relative z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 shadow text-[10px] font-bold text-slate-800">
                              <Navigation className="w-3 h-3 text-blue-600 fill-blue-600/20" />
                              <span>{activeScenario.distanceEta}</span>
                            </div>
                          </>
                        )}
                        {phoneTab === 'call' && (
                          <div className="flex items-center gap-2 text-left">
                            <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                              <PhoneCall className="w-3.5 h-3.5" />
                            </span>
                            <div>
                              <div className="text-[10px] font-extrabold text-slate-900">
                                1-Tap Local Call
                              </div>
                              <div className="text-[9.5px] font-semibold text-emerald-700">
                                {activeScenario.callStat}
                              </div>
                            </div>
                          </div>
                        )}
                        {phoneTab === 'website' && (
                          <div className="w-full">
                            <div className="text-[9.5px] font-bold text-slate-500 mb-1">
                              Fast Mobile Website
                            </div>
                            <div className="py-1 px-2 rounded-lg bg-navy-900 text-neon-green text-[9.5px] font-bold truncate">
                              {activeScenario.websiteCta}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==================== HERO BOTTOM 5-ITEM FEATURE STRIP ==================== */}
        <div className="mt-8 sm:mt-14 lg:mt-16 rounded-2xl bg-white/88 dark:bg-navy-900/70 backdrop-blur-xl border border-slate-200/90 dark:border-white/12 px-4 py-2 sm:px-5 sm:py-4 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.1)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
          <div className="grid grid-cols-1 divide-y divide-slate-200/80 dark:divide-white/10 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-4 sm:divide-y-0 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-slate-200 dark:lg:divide-white/10">
            <div className="flex items-center gap-3.5 sm:gap-3 py-3 first:pt-2 sm:py-0 sm:first:pt-0 lg:px-4 lg:first:pl-1 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <span className="min-w-0 text-[13.5px] sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                Modern Websites &amp; Business Growth
              </span>
            </div>

            <div className="flex items-center gap-3.5 sm:gap-3 py-3 sm:py-0 lg:px-4 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 text-emerald-600 dark:text-neon-green flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="min-w-0 text-[13.5px] sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                Google Maps Ranking &amp; SEO
              </span>
            </div>

            <div className="flex items-center gap-3.5 sm:gap-3 py-3 sm:py-0 lg:px-4 min-w-0">
              <div className="grid grid-cols-2 gap-1 w-10 h-10 shrink-0">
                <span className="rounded-md bg-blue-600 text-white flex items-center justify-center">
                  <FacebookIcon className="w-2.5 h-2.5" />
                </span>
                <span className="rounded-md bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center">
                  <InstagramIcon className="w-2.5 h-2.5" />
                </span>
                <span className="rounded-md bg-red-600 text-white flex items-center justify-center">
                  <YouTubeMiniIcon className="w-2.5 h-2.5" />
                </span>
                <span className="rounded-md bg-sky-600 text-white flex items-center justify-center">
                  <LinkedInIcon className="w-2.5 h-2.5" />
                </span>
              </div>
              <span className="min-w-0 text-[13.5px] sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                Social Media Marketing
              </span>
            </div>

            <div className="flex items-center gap-3.5 sm:gap-3 py-3 sm:py-0 lg:px-4 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-500/15 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <span className="min-w-0 text-[13.5px] sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                Analytics &amp; Performance Tracking
              </span>
            </div>

            <div className="sm:col-span-2 sm:justify-center lg:col-span-1 lg:justify-start flex items-center gap-3.5 sm:gap-3 py-3 last:pb-2 sm:py-0 sm:last:pb-0 lg:px-4 lg:last:pr-1 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-cyan-100 dark:bg-cyan-500/15 text-cyan-700 dark:text-neon-cyan flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <span className="min-w-0 text-[13.5px] sm:text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                Ongoing Support
              </span>
            </div>
          </div>
        </div>

        {/* ==================== HERO BOTTOM HONEST TRUST BAR ==================== */}
        <div className="mt-4 sm:mt-5 px-4 sm:px-6 py-4 rounded-2xl bg-white/92 dark:bg-navy-950/80 border border-slate-200/90 dark:border-white/10 shadow-sm dark:shadow-none">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x divide-slate-200 dark:divide-white/10 items-center">
            <div className="flex items-center gap-3 lg:pr-5">
              <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                  1–2 Weeks
                </div>
                <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Fast Mobile-First Launch
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 lg:px-5">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-neon-green/15 text-emerald-600 dark:text-neon-green flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                  100% Honest
                </div>
                <div className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Clear Pricing &amp; Direct Support
                </div>
              </div>
            </div>

            <div className="col-span-2 lg:col-span-1 flex items-center gap-3 lg:px-5">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-100 flex items-center justify-center shrink-0">
                <GopuramMiniIcon className="w-5 h-5" />
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                Tiruvallur&apos;s Local Digital Growth Partner
              </div>
            </div>

            <div className="col-span-2 lg:col-span-1 flex items-center justify-center lg:justify-end lg:pl-5 pt-1 lg:pt-0">
              <div className="relative inline-block">
                <span className="font-hand text-2xl sm:text-[1.65rem] text-emerald-700 dark:text-lime-300 tracking-wide">
                  Let&apos;s Grow Your Business Together!
                </span>
                <svg
                  className="w-full h-2.5 -mt-1"
                  viewBox="0 0 240 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 7C78 2 162 2 236 6"
                    stroke="#10B981"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
