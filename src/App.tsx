import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import TechGrid from './components/TechGrid';
import Projects from './components/Projects';
import CodeExplorer from './components/CodeExplorer';
import Contact from './components/Contact';
import { Cpu, Terminal, ArrowUp, Star, HelpCircle, ShieldAlert, Heart, Github } from 'lucide-react';
import { testimonialItems, translations } from './data';

export default function App() {
  const [lang, setLang] = useState<'en' | 'ur'>('en');
  const [activeSection, setActiveSection] = useState('hero');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const t = translations[lang];

  // Monitor scroll height to show Back To Top and update current active navbar index
  useEffect(() => {
    const handleScroll = () => {
      // Toggle back to top trigger
      setShowScrollTop(window.scrollY > 400);

      // Track sections bounding boxes
      const sections = ['hero', 'bento-features', 'sandbox-demo', 'pricing-matrix', 'faq-matrix'];
      let currentSection = 'hero';

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 160) {
            currentSection = sectionId;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSegment = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] antialiased selection:bg-indigo-500/20" id="aether-app-root">
      {/* Background static grid */}
      <div className="fixed inset-0 bg-radial-grid opacity-[0.22] pointer-events-none z-0" />

      {/* Glassmorphic Navigation Component */}
      <Navigation
        lang={lang}
        setLang={setLang}
        activeSection={activeSection}
      />

      {/* Core sections stream */}
      <main className="relative z-10 w-full">
        {/* 1. Hero segment with visual indicators */}
        <Hero lang={lang} />

        {/* 2. Specialized Bento Features & Integrations showoff */}
        <TechGrid lang={lang} />

        {/* 3. Interactive Webhooks Sandbox simulated workflows console */}
        <Projects lang={lang} />

        {/* 4. Interactive ROI Costs Calculator + Pricing Deck */}
        <CodeExplorer lang={lang} />

        {/* Extra social validation: Client Testimonials Panel */}
        <section id="testimonials-section" className="py-24 bg-[#0a0a0c] relative border-b border-zinc-900/80 text-left">
          <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-indigo-500/[0.015] blur-[100px] pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* Titles */}
            <div className="max-w-3xl mb-16">
              <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                <Star className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
                <span>SOCIAL PROOF COMPLIANCE</span>
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-3 font-sans">
                {t.testimonialsTitle}
              </h2>
              <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed max-w-2xl">
                {t.testimonialsSub}
              </p>
            </div>

            {/* Testimonials Deck Cards columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="testimonials-reviews-grid">
              {testimonialItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950/30 p-6 flex flex-col justify-between hover:border-zinc-700/80 transition-all duration-300 frosted-card"
                  id={`review-item-${item.id}`}
                >
                  <div>
                    {/* Star ratings */}
                    <div className="flex items-center gap-1 mb-5">
                      {[...Array(item.rating)].map((_, starIdx) => (
                        <Star key={starIdx} className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/30" />
                      ))}
                    </div>

                    <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-normal italic">
                      " {lang === 'en' ? item.feedbackEn : item.feedbackUr} "
                    </p>
                  </div>

                  {/* Customer credentials footer */}
                  <div className="mt-8 pt-4 border-t border-zinc-900/60 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-bold text-xs text-indigo-400 select-none">
                      {item.name.split(' ')[0][0]}
                      {item.name.split(' ').length > 1 ? item.name.split(' ')[1][0] : ''}
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white tracking-tight leading-none">{item.name}</h4>
                      <p className="text-[10px] text-zinc-500 mt-1 uppercase font-semibold font-mono tracking-wider">
                        {lang === 'en' ? item.roleEn : item.roleUr} @ <span className="text-zinc-400">{item.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. In-page search Accordion FAQ + Lead capture query form */}
        <Contact lang={lang} />
      </main>

      {/* Footer Branding block */}
      <footer className="relative bg-[#09090b] border-t border-zinc-900 px-6 py-12 text-left z-10" id="main-footer">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start justify-between gap-10">
          
          {/* Logo brand and subtitle text */}
          <div className="flex flex-col items-start gap-4 max-w-sm" id="footer-branding-box">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center">
                <Cpu className="w-5 h-5 text-indigo-400" />
              </div>
              <span className="font-extrabold text-lg text-white tracking-tight">AETHER</span>
            </div>
            
            <p className="text-xs text-zinc-500 font-normal leading-relaxed text-left">
              The next-generation globally synchronized edge execution automation and cognitive AI logic router. Scaling micro-service transactions seamlessly.
            </p>
          </div>

          {/* Quick legal linkages */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-left" id="footer-directory-grid">
            <div>
              <h5 className="font-mono text-[9px] font-bold text-zinc-500 uppercase tracking-widest block mb-3.5">
                Engine Product
              </h5>
              <div className="flex flex-col gap-2 font-mono text-[11px] text-zinc-400">
                <a href="#bento-features" onClick={(e) => { e.preventDefault(); handleScrollToSegment('bento-features'); }} className="hover:text-indigo-400 transition-colors">Bento Features</a>
                <a href="#sandbox-demo" onClick={(e) => { e.preventDefault(); handleScrollToSegment('sandbox-demo'); }} className="hover:text-indigo-400 transition-colors">Sandbox Console</a>
                <a href="#pricing-matrix" onClick={(e) => { e.preventDefault(); handleScrollToSegment('pricing-matrix'); }} className="hover:text-indigo-400 transition-colors">Contract Pricing</a>
              </div>
            </div>

            <div>
              <h5 className="font-mono text-[9px] font-bold text-zinc-500 uppercase tracking-widest block mb-3.5">
                Support & Specs
              </h5>
              <div className="flex flex-col gap-2 font-mono text-[11px] text-zinc-400">
                <a href="#faq-matrix" onClick={(e) => { e.preventDefault(); handleScrollToSegment('faq-matrix'); }} className="hover:text-indigo-400 transition-colors">Sawaal Jawaab FAQ</a>
                <a href="#contact-form-section" onClick={(e) => { e.preventDefault(); handleScrollToSegment('contact-form-section'); }} className="hover:text-indigo-400 transition-colors">Request SLA Call</a>
                <span className="text-zinc-600 select-none">API Documentation</span>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h5 className="font-mono text-[9px] font-bold text-zinc-500 uppercase tracking-widest block mb-3.5 font-bold">
                Language
              </h5>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLang('en')}
                  className={`text-[10px] font-mono font-bold px-2 py-1 rounded transition-all cursor-pointer ${
                    lang === 'en' ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                  id="foot-lang-en"
                >
                  EN
                </button>
                <button
                  onClick={() => setLang('ur')}
                  className={`text-[10px] font-mono font-bold px-2 py-1 rounded transition-all cursor-pointer ${
                    lang === 'ur' ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-400' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                  id="foot-lang-ur"
                >
                  اردو
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Global legal boundaries footer */}
        <div className="max-w-7xl mx-auto border-t border-zinc-900 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-500">
          <div className="flex items-center gap-1">
            <span>© 2026 Aether Automation. Written and crafted with absolute </span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500/30" />
            <span> for developers.</span>
          </div>
          
          <div className="flex items-center gap-2 text-indigo-400">
            <Terminal className="w-3.5 h-3.5" />
            <span>Deployment Engine: Active Cloud Run Clusters (HK-Tokyo)</span>
          </div>
        </div>
      </footer>

      {/* Back To Top absolute widget */}
      {showScrollTop && (
        <button
          onClick={() => handleScrollToSegment('hero')}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-zinc-900 border border-zinc-850 text-indigo-400 hover:text-white hover:bg-zinc-800 transition-all shadow-2xl hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center glow-indigo"
          title="Back to Top"
          aria-label="Scroll to top of the Aether Page"
          id="btn-scroll-top"
        >
          <ArrowUp className="w-4.5 h-4.5" />
        </button>
      )}
    </div>
  );
}
