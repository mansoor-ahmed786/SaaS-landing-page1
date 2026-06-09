import { useState, useEffect } from 'react';
import { Menu, X, Cpu, Globe, Check, CornerDownRight } from 'lucide-react';
import { translations } from '../data';

interface NavigationProps {
  lang: 'en' | 'ur';
  setLang: (lang: 'en' | 'ur') => void;
  activeSection: string;
}

export default function Navigation({ lang, setLang, activeSection }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: t.navOverview, href: '#hero', id: 'hero' },
    { label: t.navFeatures, href: '#bento-features', id: 'bento-features' },
    { label: t.navSandbox, href: '#sandbox-demo', id: 'sandbox-demo' },
    { label: t.navPricing, href: '#pricing-matrix', id: 'pricing-matrix' },
    { label: t.navFAQ, href: '#faq-matrix', id: 'faq-matrix' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      id="aether-primary-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/75 border-b border-zinc-900/80 backdrop-blur-md py-3 shadow-lg shadow-black/30'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Mark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-3 group"
          id="aether-nav-logo"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center transition-all duration-300 group-hover:border-indigo-400 group-hover:shadow-[0_0_20px_rgba(99,102,241,0.25)]">
            <Cpu className="w-5 h-5 text-indigo-400 transition-transform duration-300 group-hover:scale-110" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-bold text-lg tracking-tight text-white leading-none group-hover:text-indigo-200 transition-colors">AETHER</span>
            <span className="text-[9px] font-mono text-zinc-500 tracking-widest font-bold mt-1 uppercase">
              {t.logoSubtext}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1.5" id="aether-desktop-nav">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-zinc-900/60 border border-zinc-800/80 shadow-inner'
                    : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/20'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-indigo-400 rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions Grid */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Advanced Language Toggle Grid */}
          <div className="flex items-center bg-zinc-900/60 p-1.5 rounded-xl border border-zinc-800/80">
            <button
              onClick={() => setLang('en')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                lang === 'en'
                  ? 'bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Switch to English"
              id="lang-eng-btn"
            >
              <span>EN</span>
              {lang === 'en' && <Check className="w-3 h-3" />}
            </button>
            <button
              onClick={() => setLang('ur')}
              className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                lang === 'ur'
                  ? 'bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              title="Urdu translation"
              id="lang-ur-btn"
            >
              <span>اردو / Roman</span>
              {lang === 'ur' && <Check className="w-3 h-3" />}
            </button>
          </div>

          <a
            href="#contact-form-section"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact-form-section');
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold tracking-wide text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-95 transition-all duration-200 border border-indigo-500/20 cursor-pointer"
            id="desktop-contact-trigger"
          >
            {t.navContact}
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-3">
          {/* Quick Lang Switch */}
          <button
            onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
            className="p-2 rounded-xl bg-zinc-900 border border-zinc-800/80 text-zinc-400 hover:text-white flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer transition-all active:scale-95"
            title="Toggle language"
            id="mobile-lang-quick"
          >
            <Globe className="w-3.5 h-3.5 text-indigo-400" />
            <span>{lang === 'en' ? 'UR' : 'EN'}</span>
          </button>

          {/* Toggle trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-xl text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-transparent hover:border-zinc-800/85 transition-all cursor-pointer"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle Navigation Panel"
            id="mobile-nav-toggle-icon"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden absolute top-full left-0 right-0 bg-zinc-950/98 border-b border-zinc-900/90 backdrop-blur-xl px-6 py-8 flex flex-col gap-6 shadow-2xl "
          id="aether-mobile-drawer"
        >
          <div className="flex flex-col gap-1.5 text-left">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-zinc-500 mb-2 pl-4">
              Navigation Menu
            </span>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center justify-between ${
                    isActive
                      ? 'text-indigo-400 bg-indigo-500/5 border-l-2 border-indigo-400 pl-3'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/40'
                  }`}
                  id={`mobile-${item.id}`}
                >
                  <span>{item.label}</span>
                  {isActive && <CornerDownRight className="w-3.5 h-3.5 text-indigo-400" />}
                </a>
              );
            })}
          </div>

          <div className="h-[1px] bg-zinc-900 w-full" />

          {/* Detailed language selector for Mobile Drawer */}
          <div className="flex flex-col gap-2.5 text-left">
            <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-zinc-500 pl-4 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-indigo-400" />
              <span>Zuban Select Karein / Languages</span>
            </span>
            <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-900/50 rounded-xl border border-zinc-800/80">
              <button
                onClick={() => {
                  setLang('en');
                  setIsMobileMenuOpen(false);
                }}
                className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                  lang === 'en' ? 'bg-indigo-600 font-bold text-white shadow-sm' : 'text-zinc-400'
                }`}
                id="mobile-drawer-lang-en"
              >
                <span>English</span>
                {lang === 'en' && <Check className="w-3 h-3" />}
              </button>
              <button
                onClick={() => {
                  setLang('ur');
                  setIsMobileMenuOpen(false);
                }}
                className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                  lang === 'ur' ? 'bg-indigo-600 font-bold text-white shadow-sm' : 'text-zinc-400'
                }`}
                id="mobile-drawer-lang-ur"
              >
                <span>اردو / Roman</span>
                {lang === 'ur' && <Check className="w-3 h-3" />}
              </button>
            </div>
          </div>

          <a
            href="#contact-form-section"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact-form-section');
            }}
            className="w-full py-3.5 rounded-xl text-center text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-md flex items-center justify-center transition-all cursor-pointer"
            id="mobile-drawer-contact"
          >
            {t.navContact}
          </a>
        </div>
      )}
    </header>
  );
}
