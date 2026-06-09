import { useEffect, useState } from 'react';
import { ArrowDown, Play, Sparkles, Check, Database, Cpu, Activity, ShieldCheck } from 'lucide-react';
import { translations } from '../data';

interface HeroProps {
  lang: 'en' | 'ur';
}

export default function Hero({ lang }: HeroProps) {
  const [pipelineCount, setPipelineCount] = useState(14820);
  const t = translations[lang];

  // Tick up the pipeline counter dynamically to simulate active edge operations
  useEffect(() => {
    const interval = setInterval(() => {
      setPipelineCount((prev) => prev + Math.floor(Math.random() * 4) + 1);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const handleCtaScroll = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-36 pb-24 flex items-center justify-center overflow-hidden bg-[#09090b] bg-radial-grid"
    >
      {/* Background Neon Glow Nodes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-indigo-500/10 blur-[130px] pointer-events-none glow-indigo" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 w-full">
        
        {/* Callouts and Copy Column (7 sections) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-7 text-left" id="aether-hero-col">
          {/* Sparkle Tagline Indicator */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/5 border border-indigo-500/20 text-xs font-mono font-medium text-indigo-400 select-none"
            id="aether-hero-badge"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>{t.heroTagline}</span>
          </div>

          {/* Master Responsive Display Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]" id="aether-hero-title">
            {t.heroHeadingBefore}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-200">
              {t.heroHeadingHighlight}
            </span>
            {t.heroHeadingAfter}
          </h1>

          {/* Responsive Core Subheading description copy */}
          <p className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed mt-1" id="aether-hero-lead">
            {t.heroSubheading}
          </p>

          {/* Dual Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 w-full mt-3" id="aether-hero-actions">
            <button
              onClick={() => handleCtaScroll('#contact-form-section')}
              className="px-7 py-4 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer border border-indigo-500/20"
              id="hero-primary-cta"
            >
              <span>{t.heroCTAStart}</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
            </button>

            <button
              onClick={() => handleCtaScroll('#sandbox-demo')}
              className="px-7 py-4 rounded-xl text-sm font-bold text-zinc-300 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:text-white transition-all active:scale-[0.98] cursor-pointer inline-flex items-center gap-2"
              id="hero-secondary-cta"
            >
              <Play className="w-4 h-4 text-indigo-400 fill-indigo-400/20" />
              <span>{t.heroCTADemo}</span>
            </button>
          </div>

          {/* Dynamic Telemetry stats row with live counts */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 mt-5 border-t border-zinc-900 w-full max-w-xl" id="aether-hero-telemetry">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono flex items-center gap-1.5 justify-start">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                <span>{pipelineCount.toLocaleString()}</span>
              </div>
              <div className="text-[11px] text-zinc-500 font-bold tracking-wider mt-1.5 uppercase font-mono">{t.heroActiveNow}</div>
            </div>
            
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">99.997%</div>
              <div className="text-[11px] text-zinc-500 font-bold tracking-wider mt-1.5 uppercase font-mono">{t.heroUptime}</div>
            </div>

            <div className="col-span-2 sm:col-span-1 border-t sm:border-t-0 pt-4 sm:pt-0 border-zinc-900/60">
              <div className="text-2xl sm:text-3xl font-bold text-white font-mono">1.2 ms</div>
              <div className="text-[11px] text-zinc-500 font-bold tracking-wider mt-1.5 uppercase font-mono">AVG LATENCY</div>
            </div>
          </div>
        </div>

        {/* Visual Mock Dashboard preview columns (5 sections) */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0" id="aether-hero-preview-board">
          
          {/* Frameless Glass Card Node */}
          <div className="relative w-full rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5 shadow-2xl backdrop-blur-xl glow-indigo frosted-card">
            
            {/* Terminal Top Window Deck */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-900">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/40" />
                <span className="w-3 h-3 rounded-full bg-amber-500/40" />
                <span className="w-3 h-3 rounded-full bg-indigo-500/40" />
                <span className="text-[11px] font-mono text-zinc-500 ml-2">aether-edge-node.sh</span>
              </div>
              <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded bg-emerald-500/10 text-emerald-400 flex items-center gap-1">
                <Activity className="w-2.5 h-2.5" />
                <span>ONLINE</span>
              </span>
            </div>

            {/* Simulated Live visual metrics deck */}
            <div className="space-y-4">
              
              {/* Core cluster node health status */}
              <div className="rounded-xl bg-zinc-950/80 p-4 border border-zinc-900/80">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs font-bold text-zinc-300">Edge Database Nodes</span>
                  </div>
                  <span className="text-[10px] font-mono text-indigo-400">12 / 12 ACTIVE</span>
                </div>
                <div className="grid grid-cols-6 gap-1 pt-1">
                  {[...Array(12)].map((_, idx) => (
                    <div
                      key={idx}
                      className="h-1.5 rounded bg-emerald-500/20 border border-emerald-500/40 animate-pulse"
                      style={{ animationDelay: `${idx * 150}ms` }}
                    />
                  ))}
                </div>
              </div>

              {/* Serverless Trigger Stats Log */}
              <div className="rounded-xl bg-zinc-950/80 p-4 border border-zinc-900/80 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between pb-1.5 border-b border-zinc-900">
                  <span className="text-zinc-500">Node Location</span>
                  <span className="text-zinc-300">hk-02 (Hong Kong)</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Webhook Status</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> 200 SUCCESS
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-500 font-mono">Payload Size</span>
                  <span className="text-zinc-300">1.42 KB</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Security Certificate</span>
                  <span className="text-indigo-400 flex items-center gap-1 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" /> SHA-256 SECURED
                  </span>
                </div>
              </div>

              {/* Bottom activity speed graph widget */}
              <div className="p-3.5 rounded-xl border border-zinc-900 bg-zinc-950/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-violet-400" />
                  <div className="text-left">
                    <p className="text-xs font-semibold text-zinc-300">AI Logic Router Speed</p>
                    <p className="text-[9px] font-mono text-zinc-500">Realtime semantic execution</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-violet-300 bg-violet-500/5 px-2.5 py-1 rounded-lg border border-violet-500/15">
                  14.8 ms
                </span>
              </div>

            </div>
          </div>

          {/* Floating Card Badges for extra visual overlay details */}
          <div className="absolute -top-4 -right-4 border border-zinc-800 rounded-lg p-3 shadow-lg flex items-center gap-2 font-mono text-xs text-white select-none bg-zinc-950/90 frosted-card">
            <Check className="w-4 h-4 text-indigo-400" />
            <span>Zero Cold Starts</span>
          </div>

          <div className="absolute -bottom-4 -left-4 border border-zinc-800 rounded-lg p-3 shadow-lg flex items-center gap-2 font-mono text-xs text-white select-none bg-zinc-950/90 frosted-card">
            <Cpu className="w-4 h-4 text-violet-400" />
            <span>AI Guided Nodes</span>
          </div>

        </div>
      </div>
    </section>
  );
}
