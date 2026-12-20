import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  Hash,
  Laptop,
  MapPin,
  Moon,
  PenTool,
  Rocket,
  Scissors,
  Search,
  Stethoscope,
  Sun,
  Utensils,
  X,
} from 'lucide-react';
import {
  CONCEPT_PROJECTS,
  DemoProjectId,
  SERVICES,
  SectionId,
  ServiceItem,
  ServiceOption,
  buildWhatsAppUrl,
} from '../data/mavgrowData';
import { MavGrowLogoMark, MavGrowWordmark, WhatsAppIcon } from './Icons';

interface HeaderProps {
  activeSection: SectionId;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectService: (service: ServiceOption) => void;
  onGoToServiceCard: (cardId: string) => void;
  onOpenDemoModal: (projectId: DemoProjectId) => void;
}

function ServiceDropdownIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  switch (iconKey) {
    case 'laptop':
      return <Laptop className="w-4 h-4" />;
    case 'search-map':
      return <Search className="w-4 h-4" />;
    case 'hashtag':
      return <Hash className="w-4 h-4" />;
    case 'pin':
      return <MapPin className="w-4 h-4" />;
    case 'rocket':
      return <Rocket className="w-4 h-4" />;
    case 'pen':
      return <PenTool className="w-4 h-4" />;
  }
}

function getServiceBadgeColor(accent: ServiceItem['accent']) {
  switch (accent) {
    case 'cyan':
      return 'bg-neon-cyan/15 text-neon-cyan';
    case 'green':
      return 'bg-neon-green/15 text-neon-green';
    case 'pink':
      return 'bg-pink-500/15 text-pink-400';
    case 'amber':
      return 'bg-amber-500/15 text-amber-400';
    case 'featured':
      return 'bg-neon-green/20 text-neon-green';
    case 'purple':
      return 'bg-purple-500/15 text-purple-400';
  }
}

function WorkDropdownIcon({ id }: { id: DemoProjectId }) {
  if (id === 'salon') return <Scissors className="w-3.5 h-3.5" />;
  if (id === 'restaurant') return <Utensils className="w-3.5 h-3.5" />;
  return <Stethoscope className="w-3.5 h-3.5" />;
}

export function Header({
  activeSection,
  theme,
  onToggleTheme,
  onSelectService,
  onGoToServiceCard,
  onOpenDemoModal,
}: HeaderProps) {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'work' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
      setScrolled(scrollTop > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleServiceItemClick = (cardId: string) => {
    setOpenDropdown(null);
    onGoToServiceCard(cardId);
  };

  const handleWorkItemClick = (id: DemoProjectId) => {
    setOpenDropdown(null);
    onOpenDemoModal(id);
  };

  const navItems: { label: string; href: string; id: SectionId }[] = [
    { label: 'Home', href: '#top', id: 'top' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Live Demos', href: '#work', id: 'work' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50">
        {showAnnouncement && (
          <div className="announcement-bar hidden sm:block text-xs sm:text-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start mx-auto sm:mx-0">
                <span className="text-slate-700 dark:text-slate-200 font-medium">
                  <span className="text-slate-900 dark:text-white font-semibold">
                    Tiruvallur Local Businesses:
                  </span>{' '}
                  Get a Free 15-Minute Website &amp; Google Maps Audit
                </span>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectService('Complete Growth Package');
                  }}
                  className="inline-flex items-center gap-1 font-bold text-emerald-700 hover:text-sky-700 dark:text-neon-green dark:hover:text-neon-cyan transition-colors whitespace-nowrap"
                >
                  <span>Claim Free Audit</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
              </div>
              <button
                type="button"
                onClick={() => setShowAnnouncement(false)}
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors p-1 shrink-0 cursor-pointer"
                aria-label="Dismiss announcement"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <header
          ref={headerRef}
          className={`glass-header relative ${scrolled ? 'scrolled' : ''}`}
          onMouseLeave={() => {
            if (openDropdown === 'services') setOpenDropdown(null);
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="header-inner flex items-center justify-between gap-2 xl:gap-4">
              {/* Brand Logo */}
              <a
                href="#top"
                className="flex items-center gap-2.5 group focus:outline-none shrink-0"
                aria-label="MavGrow Home"
              >
                <MavGrowLogoMark
                  className="w-10 h-10 shrink-0 drop-shadow-[0_0_16px_rgba(34,255,136,0.22)] transition-transform duration-300 group-hover:scale-105"
                  gradientId="mavLogoHeader"
                />
                <MavGrowWordmark size="md" />
              </a>

              {/* Floating Glass Navigation Dock (Desktop) */}
              <nav
                className="hidden lg:flex items-center gap-0.5 xl:gap-1 px-1.5 xl:px-2 py-1.5 rounded-full nav-dock text-[12.5px] xl:text-[13.5px] font-semibold"
                aria-label="Primary Navigation"
              >
                <a
                  href="#top"
                  onMouseEnter={() => setOpenDropdown(null)}
                  className={`nav-pill px-2.5 xl:px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                    activeSection === 'top' ? 'active' : ''
                  }`}
                >
                  Home
                </a>

                {/* Services Horizontal Bar Trigger */}
                <div
                  className={`dropdown-group ${openDropdown === 'services' ? 'open' : ''}`}
                  onMouseEnter={() => setOpenDropdown('services')}
                >
                  <a
                    href="#services"
                    className={`nav-pill px-2.5 xl:px-3.5 py-2 rounded-full inline-flex items-center gap-1 focus:outline-none whitespace-nowrap shrink-0 cursor-pointer ${
                      activeSection === 'services' ? 'active' : ''
                    }`}
                    aria-expanded={openDropdown === 'services'}
                    onClick={() => setOpenDropdown(null)}
                  >
                    <span>Services</span>
                    <ChevronDown className="w-3.5 h-3.5 dropdown-chevron transition-transform duration-200" />
                  </a>
                </div>

                <a
                  href="#process"
                  onMouseEnter={() => setOpenDropdown(null)}
                  className={`nav-pill px-2.5 xl:px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                    activeSection === 'process' ? 'active' : ''
                  }`}
                >
                  Process
                </a>

                {/* Live Demos Dropdown */}
                <div
                  className={`relative dropdown-group ${openDropdown === 'work' ? 'open' : ''}`}
                  onMouseEnter={() => setOpenDropdown('work')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a
                    href="#work"
                    className={`nav-pill px-2.5 xl:px-3.5 py-2 rounded-full inline-flex items-center gap-1 focus:outline-none whitespace-nowrap shrink-0 cursor-pointer ${
                      activeSection === 'work' ? 'active' : ''
                    }`}
                    aria-expanded={openDropdown === 'work'}
                    onClick={() => setOpenDropdown(null)}
                  >
                    <span>Live Demos</span>
                    <ChevronDown className="w-3.5 h-3.5 dropdown-chevron transition-transform duration-200" />
                  </a>
                  <div className="dropdown-panel absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] rounded-2xl">
                    <div className="p-3.5 space-y-2">
                      <div className="px-2 pb-1 text-[11px] font-bold tracking-wide text-sky-600 dark:text-neon-cyan">
                        In-House Demos · Built by Us
                      </div>
                      {CONCEPT_PROJECTS.map((project) => {
                        const iconStyle =
                          project.theme === 'rose'
                            ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-300'
                            : project.theme === 'amber'
                              ? 'bg-amber-100 text-amber-600 dark:bg-amber-500/20 dark:text-amber-300'
                              : 'bg-sky-100 text-sky-600 dark:bg-sky-500/20 dark:text-sky-300';
                        return (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => handleWorkItemClick(project.id)}
                            className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-left transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconStyle}`}
                              >
                                <WorkDropdownIcon id={project.id} />
                              </span>
                              <div>
                                <div className="text-sm font-bold text-slate-900 dark:text-white">
                                  {project.shortName}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                  {project.dropdownSubtitle}
                                </div>
                              </div>
                            </div>
                            <span className="text-[11px] font-bold text-emerald-600 dark:text-neon-green whitespace-nowrap">
                              Preview →
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <a
                  href="#about"
                  onMouseEnter={() => setOpenDropdown(null)}
                  className={`nav-pill px-2.5 xl:px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                    activeSection === 'about' ? 'active' : ''
                  }`}
                >
                  About
                </a>
                <a
                  href="#faq"
                  onMouseEnter={() => setOpenDropdown(null)}
                  className={`nav-pill px-2.5 xl:px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                    activeSection === 'faq' ? 'active' : ''
                  }`}
                >
                  FAQ
                </a>
                <a
                  href="#contact"
                  onMouseEnter={() => setOpenDropdown(null)}
                  className={`nav-pill px-2.5 xl:px-3.5 py-2 rounded-full whitespace-nowrap shrink-0 ${
                    activeSection === 'contact' ? 'active' : ''
                  }`}
                >
                  Contact
                </a>
              </nav>

              {/* Right Action Cluster */}
              <div className="flex items-center gap-1.5 xl:gap-2.5 shrink-0">
                {/* Day & Night Mode Toggle */}
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={theme === 'dark' ? 'Switch to Day mode' : 'Switch to Night mode'}
                  title={theme === 'dark' ? 'Switch to Day mode' : 'Switch to Night mode'}
                  className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-100 dark:bg-navy-900/90 border border-slate-200 dark:border-white/15 shadow-sm hover:border-emerald-500/50 dark:hover:border-neon-green/50 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:focus-visible:ring-neon-green"
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                      theme === 'light'
                        ? 'bg-amber-400 text-slate-950 shadow-[0_2px_10px_rgba(251,191,36,0.5)]'
                        : 'text-slate-400 hover:text-amber-300'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                  </span>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                      theme === 'dark'
                        ? 'bg-neon-green/20 text-neon-green shadow-[0_0_12px_rgba(34,255,136,0.3)]'
                        : 'text-slate-400 hover:text-slate-700'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                  </span>
                </button>

                <div className="relative group">
                  <a
                    href={buildWhatsAppUrl(
                      "Hi MavGrow! I'd like a free consultation for my business."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Quick Chat on WhatsApp"
                    className="w-10 h-10 rounded-full bg-white dark:bg-navy-900/90 border border-emerald-500/45 dark:border-neon-green/45 text-emerald-600 dark:text-neon-green hover:bg-emerald-600 hover:text-white dark:hover:bg-neon-green dark:hover:text-navy-950 shadow-sm dark:shadow-[0_0_18px_rgba(34,255,136,0.25)] flex items-center justify-center transition-all duration-200"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                  </a>
                  <span className="hidden sm:block pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-0 top-full mt-2 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-navy-950 border border-white/15 text-[11px] font-semibold text-white whitespace-nowrap shadow-xl">
                    Chat on WhatsApp
                  </span>
                </div>

                <a
                  href="#contact"
                  className="hidden sm:inline-flex items-center gap-1.5 xl:gap-2 px-3.5 xl:px-5 py-2.5 rounded-full text-xs xl:text-sm font-extrabold btn-neon-shimmer whitespace-nowrap shrink-0"
                >
                  <CalendarCheck className="w-4 h-4 shrink-0" />
                  <span className="lg:hidden xl:inline">Get a Free Consultation</span>
                  <span className="hidden lg:inline xl:hidden">Free Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  className={`hamburger-btn lg:hidden w-11 h-11 rounded-xl bg-slate-100 dark:bg-navy-900/90 border border-slate-200 dark:border-white/15 flex flex-col items-center justify-center gap-1.5 focus:outline-none cursor-pointer ${
                    mobileMenuOpen ? 'is-open' : ''
                  }`}
                  aria-label="Toggle Menu"
                  aria-expanded={mobileMenuOpen}
                >
                  <span className="hamburger-line line-1 w-5 h-0.5 bg-slate-800 dark:bg-white rounded-full" />
                  <span className="hamburger-line line-2 w-5 h-0.5 bg-emerald-600 dark:bg-neon-green rounded-full" />
                  <span className="hamburger-line line-3 w-5 h-0.5 bg-slate-800 dark:bg-white rounded-full" />
                </button>
              </div>
            </div>
          </div>

          {/* Horizontal Full-Width Services Bar (Desktop) */}
          <div
            className={`hidden lg:block absolute left-0 right-0 top-full pt-2 px-4 sm:px-6 lg:px-8 transition-all duration-200 ${
              openDropdown === 'services'
                ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                : 'opacity-0 invisible -translate-y-1.5 pointer-events-none'
            }`}
          >
            <div className="max-w-7xl mx-auto rounded-2xl bg-white/96 dark:bg-[#061228]/96 backdrop-blur-2xl border border-slate-200/90 dark:border-neon-cyan/25 shadow-[0_24px_60px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85),0_0_28px_rgba(34,255,136,0.1)] p-3">
              <div className="grid grid-cols-6 gap-2.5">
                {SERVICES.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => handleServiceItemClick(service.id)}
                    className={`relative overflow-hidden flex flex-col items-start justify-between gap-3 p-3.5 min-h-[126px] rounded-xl text-left transition-all group/item cursor-pointer bg-navy-950 ${
                      service.featured
                        ? 'border border-neon-green/45 hover:border-neon-green/80'
                        : 'border border-white/10 hover:border-neon-green/45'
                    }`}
                  >
                    <img
                      src={service.image}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover/item:opacity-55 group-hover/item:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#040c1a]/95 via-[#040c1a]/75 to-[#040c1a]/45" />
                    <div className="relative z-10 flex items-center justify-between w-full gap-2">
                      <span
                        className={`w-8 h-8 rounded-lg backdrop-blur-md flex items-center justify-center shrink-0 ${getServiceBadgeColor(
                          service.accent
                        )}`}
                      >
                        <ServiceDropdownIcon iconKey={service.iconKey} />
                      </span>
                      {service.featured && (
                        <span className="text-[10px] font-extrabold text-neon-green whitespace-nowrap">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="relative z-10">
                      <span
                        className={`block text-[13px] font-bold leading-snug ${
                          service.featured
                            ? 'text-neon-green'
                            : 'text-white group-hover/item:text-neon-green'
                        }`}
                      >
                        {service.title}
                      </span>
                      <span
                        className={`block text-[11px] leading-snug mt-1 ${
                          service.featured ? 'text-slate-200' : 'text-slate-300'
                        }`}
                      >
                        {service.shortDesc}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Neon Scroll Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/5 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-neon-cyan via-neon-green to-neon-emerald shadow-[0_0_10px_#22FF88] transition-[width] duration-75"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>
        </header>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/50 dark:bg-navy-950/75 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Full-Height Frosted Glass Mobile Slide-Over Drawer */}
      <aside
        className={`mobile-drawer fixed top-0 right-0 bottom-0 z-50 w-[84%] max-w-sm bg-white/96 dark:bg-navy-950/95 backdrop-blur-2xl border-l border-slate-200 dark:border-white/10 p-6 flex flex-col justify-between lg:hidden overflow-y-auto ${
          mobileMenuOpen ? 'open' : ''
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-slate-200 dark:border-white/10">
            <a
              href="#top"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2.5"
              aria-label="MavGrow Home"
            >
              <MavGrowLogoMark className="w-9 h-9 shrink-0" gradientId="mavLogoDrawer" />
              <MavGrowWordmark size="sm" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white flex items-center justify-center cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="mt-6 space-y-1.5">
            {navItems.map((item, idx) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`drawer-item block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                  activeSection === item.id
                    ? 'text-emerald-700 bg-emerald-50 dark:text-neon-green dark:bg-neon-green/10'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-700 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-neon-green'
                }`}
                style={{ transitionDelay: `${(idx + 1) * 40}ms` }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Day / Night Theme Switch inside Mobile Drawer */}
          <div
            className="drawer-item mt-6 pt-5 border-t border-slate-200 dark:border-white/10 flex items-center justify-between"
            style={{ transitionDelay: '300ms' }}
          >
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Appearance
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-slate-100 dark:bg-navy-900 border border-slate-200 dark:border-white/15 text-xs font-bold text-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Day Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-sky-600" />
                  <span>Night Mode</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div
          className="pt-6 border-t border-slate-200 dark:border-white/10 space-y-3 drawer-item"
          style={{ transitionDelay: '340ms' }}
        >
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 px-5 rounded-full text-sm font-extrabold btn-neon-shimmer inline-flex items-center justify-center gap-2"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Get a Free Consultation</span>
          </a>
          <a
            href={buildWhatsAppUrl("Hi MavGrow! I'd like a free consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-full text-sm font-bold btn-outline-cyan inline-flex items-center justify-center gap-2"
          >
            <WhatsAppIcon className="w-4 h-4 text-emerald-600 dark:text-neon-green" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </aside>
    </>
  );
}
