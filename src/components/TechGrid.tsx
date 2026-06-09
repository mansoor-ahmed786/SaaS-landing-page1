import { useState } from 'react';
import { Database, Cpu, Shield, HelpCircle, Sparkles, Chrome, CheckCircle2, RefreshCw } from 'lucide-react';
import { featureItems, integrationsList, translations } from '../data';

interface TechGridProps {
  lang: 'en' | 'ur';
}

export default function TechGrid({ lang }: TechGridProps) {
  const [selectedIntegration, setSelectedIntegration] = useState('int-stripe');
  const t = translations[lang];

  // Helper matching Lucide Icon components dynamically
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'database':
        return <Database className="w-6 h-6 text-emerald-400" />;
      case 'cpu':
        return <Cpu className="w-6 h-6 text-violet-400" />;
      case 'shield':
        return <Shield className="w-6 h-6 text-amber-500" />;
      default:
        return <Cpu className="w-6 h-6 text-blue-400" />;
    }
  };

  const getIntegrationIcon = (iconName: string) => {
    switch (iconName) {
      case 'stripe':
        return <Chrome className="w-5 h-5 text-indigo-400 animate-pulse" />;
      case 'slack':
        return <Sparkles className="w-5 h-5 text-rose-400" />;
      case 'database':
        return <Database className="w-5 h-5 text-teal-400" />;
      case 'cpu':
        return <Cpu className="w-5 h-5 text-violet-400" />;
      default:
        return <RefreshCw className="w-5 h-5 text-blue-400" />;
    }
  };

  const currentIntObj = integrationsList.find(item => item.id === selectedIntegration) || integrationsList[0];

  return (
    <section id="bento-features" className="py-24 bg-[#0a0a0c] relative border-y border-zinc-900/80 overflow-hidden text-left">
      {/* Background radial spotlight spots */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-96 h-96 rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Intro Headlines */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 animate-spin [animation-duration:8s]" />
            <span>{t.bentoHeader}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-3 font-sans">
            {t.featuresTitle}
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed max-w-2xl">
            {t.featuresSub}
          </p>
        </div>

        {/* Bento Board Grid Layout (4 columns matching distinct card dimensions) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 mb-20" id="bento-grid-panel">
          {featureItems.map((item, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <div
                key={item.id}
                className={`group relative rounded-2xl border border-zinc-800 bg-zinc-900/20 p-6 sm:p-7 hover:bg-zinc-900/50 hover:scale-[1.005] transition-all duration-300 flex flex-col justify-between frosted-card ${
                  isWide ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
                id={`feature-card-${item.id}`}
              >
                {/* Visual hover border line glowing effect */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div>
                  {/* Top line (Icon and Language Badge label) */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-zinc-950/80 border border-zinc-800/80 flex items-center justify-center shadow-lg group-hover:border-zinc-700/80 transition-colors">
                      {getFeatureIcon(item.iconName)}
                    </div>
                    <span className="font-mono text-[10px] font-bold text-indigo-400 bg-indigo-500/5 px-3 py-1 rounded-full border border-indigo-500/15 uppercase tracking-wider">
                      {lang === 'en' ? item.badgeEn : item.badgeUr}
                    </span>
                  </div>

                  {/* Multilingual Titling headers */}
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {lang === 'en' ? item.titleEn : item.titleUr}
                  </h3>

                  {/* Body Descriptions */}
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mt-3 max-w-sm">
                    {lang === 'en' ? item.descriptionEn : item.descriptionUr}
                  </p>
                </div>

                {/* Simulated connection path graphics inside card to elevate fidelity */}
                <div className="mt-8 pt-4 border-t border-zinc-900/60 flex items-center justify-between font-mono text-[9px] text-zinc-500 select-none">
                  <span className="uppercase tracking-widest font-semibold">CORE LOGIC: EDGE SECURE</span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" /> VERIFIED
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive integrations showcase section */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/20 p-6 sm:p-10 backdrop-blur-md relative" id="integrations-showcase-panel">
          <div className="absolute top-0 right-1/4 w-72 h-72 rounded-full bg-violet-500/5 blur-[100px] pointer-events-none" />

          {/* Heading */}
          <div className="max-w-2xl text-left mb-10">
            <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest">
              {t.integrationsHeader}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-2.5">
              {t.integrationsTitle}
            </h3>
            <p className="text-zinc-500 text-xs sm:text-sm mt-3 leading-relaxed">
              {t.integrationsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Clickable Integrations Dock column (5 cols) */}
            <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5" id="integrations-list-dock">
              {integrationsList.map((item) => {
                const isActive = item.id === selectedIntegration;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedIntegration(item.id)}
                    className={`p-3 sm:p-4 rounded-xl text-left border flex items-center gap-3.5 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-zinc-900/60 border-indigo-500/40 shadow-lg shadow-indigo-500/5 text-white'
                        : 'bg-transparent border-zinc-900 hover:border-zinc-800 hover:bg-zinc-900/20 text-zinc-400 hover:text-zinc-200'
                    }`}
                    id={`btn-int-${item.id}`}
                  >
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all ${
                      isActive
                        ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                    }`}>
                      {getIntegrationIcon(item.iconName)}
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold tracking-tight leading-none">
                        {item.name.split(' ')[0]}
                      </h4>
                      <p className="text-[10px] text-zinc-500 font-mono mt-1 font-semibold uppercase tracking-wider">
                        {item.type}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic visual connection schema output card (7 cols) */}
            <div className="lg:col-span-7" id="integration-visual-payload-view">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 font-mono text-xs text-left h-full flex flex-col justify-between">
                
                {/* Console header */}
                <div className="flex items-center justify-between pb-3.5 border-b border-zinc-900 mb-4 select-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                    <span className="text-[10px] text-zinc-500 font-mono">yaml_configs/{currentIntObj.id.replace('int-', '')}_secure.yaml</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-indigo-500/10 text-indigo-400 uppercase tracking-widest">
                    {currentIntObj.badge}
                  </span>
                </div>

                {/* Preformatted dynamic code mockup */}
                <div className="bg-zinc-950/90 p-4 rounded-lg border border-zinc-900 text-left overflow-x-auto min-h-[160px]">
                  <p className="text-zinc-600"><span className="text-indigo-400">integration:</span> <span className="text-zinc-100">{currentIntObj.name}</span></p>
                  <p className="text-zinc-600"><span className="text-indigo-400">auth_mode:</span> <span className="text-emerald-400">OAuth_V2_Scoped</span></p>
                  <p className="text-zinc-600"><span className="text-indigo-400">health_check_endpoint:</span> <span className="text-zinc-300">https://api.aether.com/v1/ping/{currentIntObj.id}</span></p>
                  <p className="text-zinc-600"><span className="text-indigo-400">daily_throughput:</span> <span className="text-zinc-100">{currentIntObj.activeCount}</span></p>
                  <p className="text-zinc-600"><span className="text-indigo-400">edge_synchronicity:</span> <span className="text-emerald-400">true (14.2ms loop)</span></p>
                  <p className="text-zinc-600"><span className="text-indigo-400">retries_on_failure:</span> <span className="text-amber-500">3 (Exponential Backoff)</span></p>
                </div>

                {/* Status indicator row */}
                <div className="mt-5 pt-3.5 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-500 select-none">
                  <span className="uppercase tracking-widest font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Connection live
                  </span>
                  <span>SSL verified node</span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
