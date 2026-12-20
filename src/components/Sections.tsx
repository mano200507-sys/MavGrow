import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  Hash,
  Laptop,
  Mail,
  MapPin,
  PenTool,
  Phone,
  Quote,
  Rocket,
  Scissors,
  Search,
  ShieldCheck,
  Stethoscope,
  Utensils,
} from 'lucide-react';
import {
  CONCEPT_PROJECTS,
  DemoProjectId,
  FAQS,
  PROCESS_STEPS,
  SERVICES,
  SERVICE_SELECT_OPTIONS,
  ServiceItem,
  ServiceOption,
  buildWhatsAppUrl,
} from '../data/mavgrowData';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MavGrowLogoMark,
  MavGrowWordmark,
  WhatsAppIcon,
} from './Icons';

function ServiceCardIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  switch (iconKey) {
    case 'laptop':
      return <Laptop className="w-5 h-5" />;
    case 'search-map':
      return <Search className="w-5 h-5" />;
    case 'hashtag':
      return <Hash className="w-5 h-5" />;
    case 'pin':
      return <MapPin className="w-5 h-5" />;
    case 'rocket':
      return <Rocket className="w-5 h-5" />;
    case 'pen':
      return <PenTool className="w-5 h-5" />;
  }
}

function getServiceIconBoxClass(accent: ServiceItem['accent']) {
  switch (accent) {
    case 'cyan':
      return 'bg-neon-cyan/15 border-neon-cyan/30 text-neon-cyan';
    case 'green':
      return 'bg-neon-green/15 border-neon-green/30 text-neon-green';
    case 'pink':
      return 'bg-pink-500/15 border-pink-500/30 text-pink-400';
    case 'amber':
      return 'bg-amber-500/15 border-amber-500/30 text-amber-400';
    case 'featured':
      return 'bg-neon-green/20 border-neon-green/50 text-neon-green';
    case 'purple':
      return 'bg-purple-500/15 border-purple-500/30 text-purple-400';
  }
}

const SERVICE_SHORT_TABS: Record<string, string> = {
  'srv-web': 'Website',
  'srv-seo': 'Local SEO',
  'srv-social': 'Social Media',
  'srv-gbp': 'Google Maps',
  'srv-growth': 'Growth Plan',
  'srv-brand': 'Branding',
};

export function ServicesSection({
  highlightedServiceId,
  onSelectService,
}: {
  highlightedServiceId: string | null;
  onSelectService: (service: ServiceOption) => void;
}) {
  const [activeTabId, setActiveTabId] = useState<string>(SERVICES[0].id);
  const trackRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);

  const scrollCardIntoTrack = (serviceId: string) => {
    const container = trackRef.current;
    const cardEl = document.getElementById(serviceId);
    if (!container || !cardEl) return;
    const maxScroll = Math.max(0, container.scrollWidth - container.clientWidth);
    const centered = cardEl.offsetLeft - (container.clientWidth - cardEl.clientWidth) / 2;
    const targetLeft = Math.min(maxScroll, Math.max(0, centered));
    container.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  const scrollTabIntoView = (serviceId: string) => {
    const tabList = tabListRef.current;
    const tabEl = document.getElementById(`tab-${serviceId}`);
    if (!tabList || !tabEl) return;
    const maxScroll = Math.max(0, tabList.scrollWidth - tabList.clientWidth);
    if (maxScroll <= 0) return;
    const centered = tabEl.offsetLeft - (tabList.clientWidth - tabEl.clientWidth) / 2;
    tabList.scrollTo({ left: Math.min(maxScroll, Math.max(0, centered)), behavior: 'smooth' });
  };

  const selectServiceTab = (serviceId: string) => {
    setActiveTabId(serviceId);
    scrollCardIntoTrack(serviceId);
    scrollTabIntoView(serviceId);
  };

  useEffect(() => {
    if (highlightedServiceId) {
      setActiveTabId(highlightedServiceId);
      scrollCardIntoTrack(highlightedServiceId);
      scrollTabIntoView(highlightedServiceId);
    }
  }, [highlightedServiceId]);

  const activeIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === activeTabId)
  );

  const stepService = (direction: 'left' | 'right') => {
    const nextIndex =
      direction === 'left'
        ? Math.max(0, activeIndex - 1)
        : Math.min(SERVICES.length - 1, activeIndex + 1);
    const nextService = SERVICES[nextIndex];
    if (nextService) {
      selectServiceTab(nextService.id);
    }
  };

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 reveal">
          <div className="text-xs font-bold tracking-widest text-emerald-600 dark:text-neon-green mb-3">
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
            Everything You Need to Be Found, Trusted, and Chosen
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Practical digital services designed specifically for Tiruvallur local businesses.
          </p>
        </div>

        {/* Full-Width Single-Row Visual Storytelling Horizontal Tabs */}
        <div className="mb-6">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Service categories"
            className="flex lg:grid lg:grid-cols-6 items-stretch gap-2.5 overflow-x-auto pb-2 lg:pb-0 no-scrollbar"
          >
            {SERVICES.map((service) => {
              const isActive = activeTabId === service.id;
              return (
                <button
                  key={service.id}
                  id={`tab-${service.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectServiceTab(service.id)}
                  className={`group relative overflow-hidden min-w-[172px] lg:min-w-0 h-[82px] sm:h-[88px] rounded-xl text-left px-3.5 py-2.5 flex flex-col justify-between shrink-0 transition-all duration-200 cursor-pointer border bg-gradient-to-br from-navy-900 to-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-green ${
                    isActive
                      ? 'border-neon-green/85 shadow-[0_0_24px_rgba(34,255,136,0.28)]'
                      : 'border-white/15 hover:border-white/35'
                  }`}
                >
                  {/* Storytelling Background Photo */}
                  <img
                    src={service.image}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${
                      isActive
                        ? 'scale-105 opacity-75'
                        : 'opacity-45 group-hover:opacity-65 group-hover:scale-105'
                    }`}
                  />
                  {/* Measured Contrast Scrim */}
                  <div
                    className={`absolute inset-0 transition-opacity duration-200 ${
                      isActive
                        ? 'bg-gradient-to-t from-[#040c1a]/95 via-[#040c1a]/55 to-[#040c1a]/25'
                        : 'bg-gradient-to-t from-[#040c1a]/95 via-[#040c1a]/70 to-[#040c1a]/40 group-hover:via-[#040c1a]/58'
                    }`}
                  />
                  {/* Top Row: Icon + Active Accent Line */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span
                      className={`w-7 h-7 rounded-lg border backdrop-blur-md flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-neon-green/20 border-neon-green/60 text-neon-green'
                          : 'bg-navy-950/70 border-white/15 text-slate-200 group-hover:text-white'
                      }`}
                    >
                      <ServiceCardIcon iconKey={service.iconKey} />
                    </span>
                    {service.featured && (
                      <span className="text-[10px] font-extrabold tracking-wide text-neon-green drop-shadow">
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Bottom Row: Service Tab Label + Storytelling Micro-Caption */}
                  <div className="relative z-10 min-w-0">
                    <span
                      className={`block text-xs sm:text-[13px] font-bold leading-tight truncate ${
                        isActive ? 'text-neon-green' : 'text-white'
                      }`}
                    >
                      {SERVICE_SHORT_TABS[service.id] ?? service.title}
                    </span>
                    <span className="block text-[10.5px] leading-tight text-slate-300 truncate mt-0.5">
                      {service.storyCaption}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal Services Card Track */}
        <div
          ref={trackRef}
          className="relative flex flex-nowrap gap-5 overflow-x-auto pb-5 pt-1 px-0.5 snap-x snap-mandatory scroll-smooth services-scroll-track"
        >
          {SERVICES.map((service) => {
            const isHighlighted = highlightedServiceId === service.id;
            const isSelected = activeTabId === service.id;
            return (
              <div
                key={service.id}
                id={service.id}
                onClick={() => selectServiceTab(service.id)}
                className={`${
                  service.featured ? 'glass-featured' : 'glass-card'
                } group relative overflow-hidden shrink-0 w-[86vw] max-w-[340px] sm:w-[355px] lg:w-[380px] snap-center sm:snap-start rounded-2xl flex flex-col justify-between cursor-pointer ${
                  isHighlighted ? 'service-highlight' : ''
                } ${
                  isSelected && !service.featured
                    ? 'border-neon-green/70 shadow-[0_12px_34px_-10px_rgba(34,255,136,0.24)]'
                    : ''
                }`}
              >
                {/* Storytelling Visual Backdrop Header (smoothly fades into card surface) */}
                <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-navy-950 shrink-0">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isSelected ? 'scale-105 opacity-85' : 'opacity-75 group-hover:scale-105 group-hover:opacity-85'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08152d] via-[#08152d]/45 to-[#040c1a]/20" />

                  {service.featured && (
                    <span className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wide bg-neon-green text-navy-950 shadow-lg">
                      Most Popular
                    </span>
                  )}

                  <div className="absolute bottom-3.5 left-5 right-5 z-10 flex items-end justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl border backdrop-blur-md flex items-center justify-center shadow-lg ${getServiceIconBoxClass(
                        service.accent
                      )}`}
                    >
                      <ServiceCardIcon iconKey={service.iconKey} />
                    </div>
                    <span className="text-[11px] font-semibold text-slate-200/95 tracking-wide drop-shadow">
                      {service.storyCaption}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="relative z-10 px-6 pb-6 pt-4 sm:px-7 sm:pb-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {service.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        service.featured
                          ? 'text-slate-700 dark:text-slate-200'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {service.description}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 space-y-2">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200"
                        >
                          <Check className="w-4 h-4 text-emerald-600 dark:text-neon-green shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectService(service.optionValue);
                    }}
                    className={`mt-6 w-full py-3 px-4 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      service.featured
                        ? 'btn-neon-shimmer'
                        : 'bg-emerald-50 border border-emerald-500/40 text-emerald-700 hover:bg-emerald-600 hover:text-white dark:bg-navy-950/75 dark:border-neon-green/35 dark:text-neon-green dark:hover:bg-neon-green dark:hover:text-navy-950'
                    }`}
                  >
                    <span>Request This Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Bottom Pagination + Prev/Next Controls */}
        <div className="mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => selectServiceTab(service.id)}
                  aria-label={`Select ${service.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isActive
                      ? 'w-7 bg-emerald-600 dark:bg-neon-green dark:shadow-[0_0_10px_rgba(34,255,136,0.65)]'
                      : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-white/20 dark:hover:bg-white/40'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {activeIndex + 1} / {SERVICES.length}
            </span>
            <button
              type="button"
              onClick={() => stepService('left')}
              disabled={activeIndex === 0}
              aria-label="Previous service"
              className="w-10 h-10 rounded-xl bg-white dark:bg-navy-900/85 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:border-emerald-500/50 dark:hover:text-neon-green dark:hover:border-neon-green/50 disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer shadow-sm dark:shadow-none"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => stepService('right')}
              disabled={activeIndex === SERVICES.length - 1}
              aria-label="Next service"
              className="w-10 h-10 rounded-xl bg-white dark:bg-navy-900/85 border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-emerald-600 hover:border-emerald-500/50 dark:hover:text-neon-green dark:hover:border-neon-green/50 disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer shadow-sm dark:shadow-none"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  return (
    <section
      id="process"
      className="py-20 lg:py-24 bg-slate-100/80 dark:bg-navy-900/40 border-y border-slate-200/80 dark:border-white/5 relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 reveal">
          <div className="text-xs font-bold tracking-widest text-sky-600 dark:text-neon-cyan mb-3">
            Our Process
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
            Simple Steps, Clear Results
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            We handle the technical work so you can focus on running your business.
          </p>
        </div>

        {/* Visual Storytelling Process Tabs (4-step journey bar) */}
        <div
          role="tablist"
          aria-label="Process steps"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mb-7"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIdx === idx;
            const isGreen = step.accent === 'green';
            return (
              <button
                key={step.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStepIdx(idx)}
                className={`group relative overflow-hidden h-[84px] sm:h-[92px] rounded-xl text-left px-4 py-3 flex flex-col justify-between transition-all duration-200 cursor-pointer border bg-gradient-to-br from-navy-900 to-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-green ${
                  isActive
                    ? isGreen
                      ? 'border-neon-green/85 shadow-[0_0_24px_rgba(34,255,136,0.28)]'
                      : 'border-neon-cyan/85 shadow-[0_0_24px_rgba(0,212,255,0.28)]'
                    : 'border-white/15 hover:border-white/35'
                }`}
              >
                <img
                  src={step.image}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${
                    isActive
                      ? 'scale-105 opacity-75'
                      : 'opacity-45 group-hover:opacity-65 group-hover:scale-105'
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-200 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#040c1a]/95 via-[#040c1a]/55 to-[#040c1a]/25'
                      : 'bg-gradient-to-t from-[#040c1a]/95 via-[#040c1a]/70 to-[#040c1a]/40 group-hover:via-[#040c1a]/58'
                  }`}
                />

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center justify-center px-2 py-0.5 rounded-md border backdrop-blur-md text-[11px] font-extrabold tabular-nums ${
                      isActive
                        ? isGreen
                          ? 'bg-neon-green/20 border-neon-green/60 text-neon-green'
                          : 'bg-neon-cyan/20 border-neon-cyan/60 text-neon-cyan'
                        : 'bg-navy-950/70 border-white/15 text-slate-200'
                    }`}
                  >
                    Step {step.number}
                  </span>
                </div>

                <div className="relative z-10 min-w-0">
                  <span
                    className={`block text-sm sm:text-base font-bold leading-tight truncate ${
                      isActive
                        ? isGreen
                          ? 'text-neon-green'
                          : 'text-neon-cyan'
                        : 'text-white'
                    }`}
                  >
                    {step.title}
                  </span>
                  <span className="block text-[11px] leading-tight text-slate-300 truncate mt-0.5">
                    {step.storyCaption}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 4 Storytelling Process Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIdx === idx;
            const isGreen = step.accent === 'green';
            return (
              <div
                key={step.number}
                onClick={() => setActiveStepIdx(idx)}
                className={`glass-card group relative overflow-hidden rounded-2xl flex flex-col cursor-pointer transition-all duration-300 ${
                  isActive
                    ? isGreen
                      ? 'border-neon-green/80 shadow-[0_14px_34px_-10px_rgba(34,255,136,0.28)]'
                      : 'border-neon-cyan/80 shadow-[0_14px_34px_-10px_rgba(0,212,255,0.28)]'
                    : ''
                }`}
              >
                {/* Storytelling Visual Backdrop */}
                <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-navy-900 to-navy-950 shrink-0">
                  <img
                    src={step.image}
                    alt={step.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      isActive
                        ? 'scale-105 opacity-90'
                        : 'opacity-75 group-hover:scale-105 group-hover:opacity-90'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08152d] via-[#08152d]/45 to-[#040c1a]/20" />

                  <div className="absolute bottom-3 left-5 right-5 z-10 flex items-end justify-between gap-2">
                    <div
                      className={`w-12 h-12 rounded-xl bg-navy-950/85 backdrop-blur-md border-2 flex items-center justify-center text-base font-extrabold tabular-nums ${
                        isGreen
                          ? 'border-neon-green/70 shadow-[0_0_20px_rgba(34,255,136,0.28)] text-neon-green'
                          : 'border-neon-cyan/70 shadow-[0_0_20px_rgba(0,212,255,0.28)] text-neon-cyan'
                      }`}
                    >
                      {step.number}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-200 tracking-wide drop-shadow">
                      {step.storyCaption}
                    </span>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="px-5 pb-6 pt-4 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WorkSection({
  onOpenDemoModal,
}: {
  onOpenDemoModal: (projectId: DemoProjectId) => void;
}) {
  return (
    <section id="work" className="py-20 lg:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 reveal">
          <div className="text-xs font-bold tracking-widest text-emerald-600 dark:text-neon-green mb-3">
            Built by Us
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
            Live Demos We Made to Show What We Can Build
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            We are a fresh Tiruvallur studio—these interactive demos were built in-house for ourselves
            so you can see our design quality, speed, and local focus firsthand.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {CONCEPT_PROJECTS.map((project) => {
            const headerGradient =
              project.theme === 'rose'
                ? 'from-rose-950 via-fuchsia-950 to-navy-900'
                : project.theme === 'amber'
                  ? 'from-amber-950 via-orange-950 to-navy-900'
                  : 'from-sky-950 via-teal-950 to-navy-900';

            const accentText =
              project.theme === 'rose'
                ? 'text-rose-200'
                : project.theme === 'amber'
                  ? 'text-amber-200'
                  : 'text-sky-200';

            const metricColor =
              project.theme === 'rose'
                ? 'text-neon-green'
                : project.theme === 'amber'
                  ? 'text-amber-400'
                  : 'text-neon-cyan';

            const tagClass =
              project.theme === 'rose'
                ? 'bg-rose-500/20 text-rose-200'
                : project.theme === 'amber'
                  ? 'bg-amber-500/20 text-amber-200'
                  : 'bg-sky-500/20 text-sky-200';

            const CategoryIcon =
              project.id === 'salon'
                ? Scissors
                : project.id === 'restaurant'
                  ? Utensils
                  : Stethoscope;

            const projectImage =
              project.id === 'salon'
                ? '/src/assets/images/hero_salon_chennai_1797146987122.jpg'
                : project.id === 'restaurant'
                  ? '/src/assets/images/hero_restaurant_chennai_1797146989999.jpg'
                  : '/src/assets/images/hero_clinic_chennai_1797146989151.jpg';

            return (
              <div
                key={project.id}
                className="glass-card rounded-2xl overflow-hidden flex flex-col reveal group"
              >
                <div
                  className={`relative h-48 p-5 bg-gradient-to-br ${headerGradient} border-b border-white/10 flex flex-col justify-between overflow-hidden`}
                >
                  <img
                    src={projectImage}
                    alt={`${project.title} preview`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-navy-950/40" />
                  <div className="relative z-10 flex items-center justify-between text-xs">
                    <span className={`font-semibold ${accentText}`}>
                      {project.previewBadge}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 font-semibold ${accentText}`}>
                      <CategoryIcon className="w-3.5 h-3.5" />
                      {project.category}
                    </span>
                  </div>
                  <div className="relative z-10 bg-navy-950/80 backdrop-blur-md rounded-xl p-3 border border-white/15">
                    <div className="flex items-center justify-between text-xs font-bold text-white">
                      <span>{project.location}</span>
                      <span className={`tabular-nums ${metricColor}`}>{project.previewMetric}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      {project.previewTags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-2 py-0.5 rounded text-[10px] font-medium ${tagClass}`}
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="ml-auto px-2 py-0.5 rounded bg-neon-green text-navy-950 text-[10px] font-bold">
                        {project.previewAction}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <div className="mt-4 space-y-3 text-sm">
                      <div>
                        <span className="text-xs font-bold tracking-wide text-sky-600 dark:text-neon-cyan">
                          Designed For
                        </span>
                        <p className="text-slate-600 dark:text-slate-300 mt-0.5">{project.goal}</p>
                      </div>
                      <div>
                        <span className="text-xs font-bold tracking-wide text-emerald-600 dark:text-neon-green">
                          What We Made
                        </span>
                        <p className="text-slate-600 dark:text-slate-300 mt-0.5">{project.built}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenDemoModal(project.id)}
                    className="mt-6 w-full py-3 rounded-xl font-bold text-sm btn-outline-cyan flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-emerald-600 dark:text-neon-green" />
                    <span>View Live Demo</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-20 lg:py-24 bg-slate-100/80 dark:bg-navy-900/40 border-y border-slate-200/80 dark:border-white/5 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6 reveal">
            <div className="text-xs font-bold tracking-widest text-sky-600 dark:text-neon-cyan">
              About Us
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight [text-wrap:balance]">
              Built to Help Local Businesses Compete Online
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
              Many great shops and service providers lose customers simply because they are hard to
              find on Google or don&apos;t have a professional online presence. MavGrow was started
              to fix that with simple, reliable digital solutions at honest prices.
            </p>

            <div className="glass-card-static rounded-2xl p-5 border border-emerald-500/35 dark:border-neon-green/35">
              <div className="text-xs font-bold tracking-wide text-emerald-600 dark:text-neon-green mb-2">
                Our Promise
              </div>
              <p className="text-slate-900 dark:text-white font-semibold text-base flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-neon-green mt-0.5 shrink-0" />
                <span>
                  Clear communication, transparent pricing, and work you can actually see.
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 reveal">
            <div className="glass-card rounded-3xl p-7 sm:p-8 relative overflow-hidden">
              <Quote className="w-12 h-12 absolute top-6 right-6 text-emerald-600/10 dark:text-neon-green/10" />
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-green text-navy-950 font-extrabold text-xl flex items-center justify-center shadow-lg">
                  MK
                </div>
                <div>
                  <div className="text-lg font-bold text-slate-900 dark:text-white">
                    Manoj Kumar
                  </div>
                  <div className="text-xs font-semibold text-emerald-600 dark:text-neon-green">
                    Founder — MavGrow, Tiruvallur
                  </div>
                </div>
              </div>
              <p className="text-slate-700 dark:text-slate-200 text-base leading-relaxed italic">
                &ldquo;I started MavGrow to give local Tiruvallur businesses the same clean design and
                online visibility that big brands enjoy, without agency confusion or high
                costs.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <section id="faq" className="py-20 lg:py-24 scroll-mt-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <div className="text-xs font-bold tracking-widest text-emerald-600 dark:text-neon-green mb-3">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Common Questions
          </h2>
        </div>

        <div className="space-y-4 reveal">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={faq.question}
                className="glass-card-static rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="font-bold text-slate-900 dark:text-white text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-emerald-600 dark:text-neon-green' : 'text-slate-400'
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden px-6">
                    <p className="pb-5 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactSection({
  selectedService,
  onChangeService,
}: {
  selectedService: ServiceOption;
  onChangeService: (service: ServiceOption) => void;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedWaLink, setSubmittedWaLink] = useState<string | null>(null);

  useEffect(() => {
    // Keep form ready if user clicks "Request This Service" after a previous submission
    if (submittedWaLink) {
      setSubmittedWaLink(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedService]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedPhone) {
      setError('Please fill in your Name and Phone / WhatsApp Number.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setError('Please enter a valid Phone / WhatsApp Number (at least 8 digits).');
      return;
    }

    setError(null);
    const biz = businessType.trim() || 'Local Business';
    const msg = message.trim();
    const waMessage = `Hi MavGrow! My name is ${trimmedName} (${trimmedPhone}). Business: ${biz}. Interested in: ${selectedService}.${
      msg ? ` Details: ${msg}` : ''
    }`;
    setSubmittedWaLink(buildWhatsAppUrl(waMessage));
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setBusinessType('');
    setMessage('');
    setError(null);
    setSubmittedWaLink(null);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-24 bg-slate-100/80 dark:bg-navy-900/50 border-t border-slate-200/80 dark:border-white/5 relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <div className="text-xs font-bold tracking-widest text-sky-600 dark:text-neon-cyan mb-3">
            Contact Us
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Let&apos;s Talk About Your Business
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Tell us what you need and we&apos;ll reply within a few hours (or by the next business
            day).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 glass-card-static rounded-3xl p-7 sm:p-8 space-y-6 reveal">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Prefer a quick chat?
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Message us directly on WhatsApp for a fast response about your website or Google
                Maps setup.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                "Hi MavGrow! I'd like a free consultation for my business in Tiruvallur."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 px-6 rounded-full font-extrabold text-base btn-neon-shimmer inline-flex items-center justify-center gap-2.5"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
            </a>

            <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-white/10 text-sm">
              <div className="flex items-center gap-3.5 text-slate-800 dark:text-slate-200">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-neon-green/15 text-emerald-600 dark:text-neon-green flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Phone / WhatsApp</div>
                  <div className="font-semibold tabular-nums">+91 98XXX XXXXX</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-slate-800 dark:text-slate-200">
                <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-neon-cyan/15 text-sky-600 dark:text-neon-cyan flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                  <div className="font-semibold">hello@mavgrow.in</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5 text-slate-800 dark:text-slate-200">
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-500/15 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Location</div>
                  <div className="font-semibold">Tiruvallur, Tamil Nadu</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-neon-green shrink-0" />
              <span>100% free consultation · Clear pricing · No pushy sales calls.</span>
            </div>
          </div>

          {/* Interactive Consultation Form */}
          <div className="lg:col-span-7 glass-card-static rounded-3xl p-7 sm:p-8 reveal">
            {!submittedWaLink ? (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-navy-950/80 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500 dark:focus:border-neon-green transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-navy-950/80 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500 dark:focus:border-neon-green transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-businessType"
                      className="block text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Business Type
                    </label>
                    <input
                      id="contact-businessType"
                      name="businessType"
                      type="text"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      placeholder="e.g., Salon, Shop, Clinic, Restaurant"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-navy-950/80 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500 dark:focus:border-neon-green transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300 mb-2"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={selectedService}
                      onChange={(e) => onChangeService(e.target.value as ServiceOption)}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-[#040B1A] border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 dark:focus:border-neon-green transition-colors [color-scheme:light] dark:[color-scheme:dark]"
                    >
                      {SERVICE_SELECT_OPTIONS.map((option) => (
                        <option
                          key={option}
                          value={option}
                          className="bg-white text-slate-900 dark:bg-[#040B1A] dark:text-white"
                        >
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold tracking-wide text-slate-700 dark:text-slate-300 mb-2"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us briefly about your business or goals..."
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-navy-950/80 border border-slate-300 dark:border-white/15 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-emerald-500 dark:focus:border-neon-green transition-colors resize-none"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="text-sm text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl px-4 py-3"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-full font-extrabold text-base btn-neon-shimmer inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Get My Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-5">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-neon-green/20 border border-emerald-500 dark:border-neon-green text-emerald-600 dark:text-neon-green flex items-center justify-center">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Thank you! We&apos;ve received your enquiry and will contact you shortly.
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Want an even faster reply? Send your details directly on WhatsApp.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={submittedWaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full text-sm font-bold btn-neon-shimmer inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 rounded-full text-sm font-semibold btn-outline-cyan cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ onOpenPrivacyModal }: { onOpenPrivacyModal: () => void }) {
  return (
    <footer className="bg-white dark:bg-navy-950 border-t border-slate-200 dark:border-white/10 pt-10 pb-24 sm:pt-12 sm:pb-24 md:pt-14 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 xl:gap-8 pb-8 md:pb-10 border-b border-slate-200 dark:border-white/10 text-center lg:text-left">
          <div className="space-y-2.5 md:space-y-3 max-w-xs lg:max-w-[220px] xl:max-w-xs">
            <a
              href="#top"
              className="inline-flex items-center justify-center lg:justify-start gap-2.5 group"
              aria-label="MavGrow Home"
            >
              <MavGrowLogoMark
                className="w-9 h-9 shrink-0 transition-transform duration-300 group-hover:scale-105"
                gradientId="mavLogoFooter"
              />
              <MavGrowWordmark size="sm" />
            </a>
            <p className="text-[13.5px] sm:text-sm leading-relaxed text-slate-500 dark:text-slate-400 max-w-[260px] lg:max-w-none mx-auto lg:mx-0">
              MavGrow — Digital Growth for Local Businesses in Tiruvallur.
            </p>
          </div>

          <div className="grid grid-cols-2 w-full max-w-xs sm:max-w-none sm:w-auto sm:flex sm:flex-wrap lg:flex-nowrap items-center justify-center gap-x-2 gap-y-1 sm:gap-x-3.5 xl:gap-x-6 sm:gap-y-2 text-[13px] xl:text-sm text-slate-600 dark:text-slate-300">
            <a
              href="#services"
              className="py-2 sm:py-0 whitespace-nowrap rounded-lg hover:bg-slate-100/80 dark:hover:bg-white/5 sm:hover:bg-transparent dark:sm:hover:bg-transparent hover:text-emerald-600 dark:hover:text-neon-green transition-colors"
            >
              Services
            </a>
            <a
              href="#process"
              className="py-2 sm:py-0 whitespace-nowrap rounded-lg hover:bg-slate-100/80 dark:hover:bg-white/5 sm:hover:bg-transparent dark:sm:hover:bg-transparent hover:text-emerald-600 dark:hover:text-neon-green transition-colors"
            >
              Process
            </a>
            <a
              href="#work"
              className="py-2 sm:py-0 whitespace-nowrap rounded-lg hover:bg-slate-100/80 dark:hover:bg-white/5 sm:hover:bg-transparent dark:sm:hover:bg-transparent hover:text-emerald-600 dark:hover:text-neon-green transition-colors"
            >
              Live Demos
            </a>
            <a
              href="#about"
              className="py-2 sm:py-0 whitespace-nowrap rounded-lg hover:bg-slate-100/80 dark:hover:bg-white/5 sm:hover:bg-transparent dark:sm:hover:bg-transparent hover:text-emerald-600 dark:hover:text-neon-green transition-colors"
            >
              About
            </a>
            <a
              href="#faq"
              className="py-2 sm:py-0 whitespace-nowrap rounded-lg hover:bg-slate-100/80 dark:hover:bg-white/5 sm:hover:bg-transparent dark:sm:hover:bg-transparent hover:text-emerald-600 dark:hover:text-neon-green transition-colors"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="py-2 sm:py-0 whitespace-nowrap rounded-lg hover:bg-slate-100/80 dark:hover:bg-white/5 sm:hover:bg-transparent dark:sm:hover:bg-transparent hover:text-emerald-600 dark:hover:text-neon-green transition-colors"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={onOpenPrivacyModal}
              className="col-span-2 sm:col-span-1 py-2 sm:py-0 whitespace-nowrap rounded-lg hover:bg-slate-100/80 dark:hover:bg-white/5 sm:hover:bg-transparent dark:sm:hover:bg-transparent hover:text-emerald-600 dark:hover:text-neon-green transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>

          <div className="flex items-center justify-center gap-2.5 xl:gap-3 shrink-0">
            <a
              href="#contact"
              aria-label="Instagram"
              className="w-11 h-11 md:w-10 md:h-10 rounded-xl glass-card-static flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-neon-green hover:border-emerald-500/50 dark:hover:border-neon-green/50 active:scale-95 transition-all"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              aria-label="LinkedIn"
              className="w-11 h-11 md:w-10 md:h-10 rounded-xl glass-card-static flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-neon-cyan hover:border-sky-500/50 dark:hover:border-neon-cyan/50 active:scale-95 transition-all"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              aria-label="Facebook"
              className="w-11 h-11 md:w-10 md:h-10 rounded-xl glass-card-static flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-neon-cyan hover:border-sky-500/50 dark:hover:border-neon-cyan/50 active:scale-95 transition-all"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-11 h-11 md:w-10 md:h-10 rounded-xl glass-card-static flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-neon-green hover:border-emerald-500/50 dark:hover:border-neon-green/50 active:scale-95 transition-all"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>© 2026 MavGrow. All rights reserved.</span>
          <span>Crafted for Tiruvallur Local Businesses</span>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
      <a
        href={buildWhatsAppUrl(
          "Hi MavGrow! I'd like to discuss growing my business online."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full btn-neon-shimmer flex items-center justify-center shadow-[0_8px_28px_rgba(34,255,136,0.48)]"
      >
        <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
      </a>
    </div>
  );
}
