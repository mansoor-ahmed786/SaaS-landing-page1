import { useState, useEffect, ChangeEvent } from 'react';
import { Check, Info, Sparkles, Building2, HelpCircle, BarChart3, TrendingUp, Cpu } from 'lucide-react';
import { translations } from '../data';

interface CodeExplorerProps {
  lang: 'en' | 'ur';
}

export default function CodeExplorer({ lang }: CodeExplorerProps) {
  const t = translations[lang];
  const [operations, setOperations] = useState(45000);
  const [isYearly, setIsYearly] = useState(false);

  // Compute stats based on the slider operations count
  const devHoursSavedValue = Math.max(2, Math.floor(operations / 1200));
  
  // Rate calculation: $45 per hour or Rs 12,000 per hour
  const costSavingsValue = lang === 'en'
    ? devHoursSavedValue * 45
    : devHoursSavedValue * 12500;

  // Determine active plan recommendation based on operations volume
  let recommendedPlanId: 'free' | 'pro' | 'enterprise' = 'free';
  if (operations > 15000 && operations <= 250000) {
    recommendedPlanId = 'pro';
  } else if (operations > 250000) {
    recommendedPlanId = 'enterprise';
  }

  // Adjust plans pricing
  const planPrices = {
    free: 0,
    pro: isYearly ? 39 : 49,
    enterprise: isYearly ? 239 : 299,
  };

  const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    setOperations(Number(e.target.value));
  };

  const handlePlanClick = (planName: string) => {
    alert(lang === 'en' 
      ? `Aether: Thank you for selecting our ${planName} plan template tier! In a production deployment, this would redirect to your Stripe Checkout portal.`
      : `Aether: Humara ${planName} package pasand karne ka shukriya! Production system mein ye click aapko automatic Stripe payment gateway par le jayega.`
    );
  };

  return (
    <section id="pricing-matrix" className="py-24 bg-[#0c0c0e] relative border-t border-b border-zinc-900 overflow-hidden text-left">
      {/* Background visual spotlight elements */}
      <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/[0.015] blur-[140px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title sections */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <span>ROI VALUATION ENGINE</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-3 font-sans">
            {t.calculatorTitle}
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed max-w-2xl">
            {t.calculatorSub}
          </p>
        </div>

        {/* 1. Value Savings slider calculator widget */}
        <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-6 sm:p-8 backdrop-blur-xl mb-16 relative" id="pricing-roi-calculator">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Inputs side (7 columns) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between">
                <label className="text-sm font-bold text-zinc-300 font-mono text-left uppercase tracking-wider block">
                  {t.sliderLabel}
                </label>
                <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-mono font-bold text-sm rounded-lg shadow-inner">
                  {operations.toLocaleString()} {t.operationsText}
                </span>
              </div>

              {/* Slider Slider */}
              <div className="relative group py-2">
                <input
                  type="range"
                  min="2000"
                  max="1000000"
                  step="2000"
                  value={operations}
                  onChange={handleSliderChange}
                  className="w-full h-2 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                  id="ops-slider-input"
                />
              </div>

              <div className="flex justify-between font-mono text-[10px] text-zinc-600 font-bold uppercase tracking-wider">
                <span>2k ops/mo</span>
                <span>500k ops/mo</span>
                <span>1M ops/mo</span>
              </div>
            </div>

            {/* Right calculated outcomes side (5 columns) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4" id="calculator-output-deck">
              
              {/* Calculated Saved Hours Card */}
              <div className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-950/80 flex items-center justify-between shadow-lg">
                <div className="text-left">
                  <p className="text-[10px] uppercase font-mono font-bold text-zinc-500 tracking-wider">
                    {t.devHoursSaved}
                  </p>
                  <p className="text-3xl font-extrabold text-white mt-1.5 font-mono">
                    ~{devHoursSavedValue} Hrs
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-indigo-400 opacity-30" />
              </div>

              {/* Estimated Saved Capital Cash Card */}
              <div className="p-5 rounded-xl border border-zinc-800/80 bg-zinc-950/80 flex items-center justify-between shadow-lg">
                <div className="text-left">
                  <p className="text-[10px] uppercase font-mono font-bold text-zinc-500 tracking-wider">
                    {t.costSavings}
                  </p>
                  <p className="text-3xl font-extrabold text-white mt-1.5 font-mono">
                    {t.currencySymbol}{costSavingsValue.toLocaleString()}
                  </p>
                </div>
                <Cpu className="w-8 h-8 text-emerald-400 opacity-20" />
              </div>

            </div>

          </div>

          <div className="mt-6 pt-4 border-t border-zinc-900/60 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-zinc-500 select-none">
            <span className="flex items-center gap-1.5">
              <Info className="w-4 h-4 text-indigo-400 shrink-0" />
              <span>{t.calculatedPlan} <strong className="text-indigo-400 uppercase tracking-widest">{recommendedPlanId === 'free' ? 'Starter' : recommendedPlanId === 'pro' ? 'Professional' : 'Enterprise Distributed'}</strong></span>
            </span>
            <span>Calculated using $45/hr DevOps standard</span>
          </div>
        </div>

        {/* 2. Interactive Toggle Switch (Contract Option) */}
        <div className="flex items-center justify-center mb-12" id="billing-period-switch">
          <div className="bg-zinc-900/80 p-1 rounded-xl border border-zinc-800/80 flex items-center shadow-lg">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer ${
                !isYearly
                  ? 'bg-zinc-950 border border-zinc-800/80 text-white shadow-xl'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              id="billing-monthly-btn"
            >
              {t.billingToggleMonthly}
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                isYearly
                  ? 'bg-zinc-950 border border-indigo-500/20 text-indigo-400 shadow-xl'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
              id="billing-yearly-btn"
            >
              <span>{t.billingToggleYearly}</span>
            </button>
          </div>
        </div>

        {/* 3. Pricing Cards Deck Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch" id="pricing-deck-cards">
          
          {/* Card 1: Starter Free plan */}
          <div
            className={`rounded-2xl border bg-zinc-950/40 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
              recommendedPlanId === 'free'
                ? 'border-indigo-500/50 bg-indigo-500/[0.015] shadow-2xl scale-[1.01]'
                : 'border-zinc-800'
            }`}
            id="plan-card-free"
          >
            <div>
              <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-3">
                Starter (Free Trial)
              </span>
              <h3 className="text-xl font-bold text-white">Starter Package</h3>
              
              {/* Value Price */}
              <div className="flex items-baseline gap-1 mt-4 mb-6">
                <span className="text-4xl font-extrabold text-white font-mono">{t.currencySymbol}0</span>
                <span className="text-xs text-zinc-500 font-medium">/ mo</span>
              </div>

              <div className="h-[1px] bg-zinc-900/60 w-full mb-6" />

              {/* Feature checkboxes list */}
              <ul className="space-y-3 font-normal text-xs sm:text-sm text-zinc-400">
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>Up to 10,000 Operations</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>4 Active Edge Pipelines</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>Single-region Serverless node</span>
                </li>
                <li className="flex items-center gap-2.5 text-zinc-600 pl-7 text-left line-through">
                  <span>SSL connection isolation</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handlePlanClick('Starter Free')}
              className="w-full py-3.5 rounded-xl text-xs font-bold font-mono tracking-widest text-center text-zinc-300 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:text-white transition-all mt-8 active:scale-95 cursor-pointer"
              id="plan-free-btn"
            >
              {t.getStartedButton}
            </button>
          </div>

          {/* Card 2: Professional Plan (MOST POPULAR / HIGHLIGHTED) */}
          <div
            className={`rounded-2xl border bg-zinc-950/40 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
              recommendedPlanId === 'pro'
                ? 'border-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.15)] bg-indigo-500/[0.02] scale-[1.02]'
                : 'border-zinc-800 hover:border-zinc-700'
            }`}
            id="plan-card-pro"
          >
            {/* Pop tag */}
            <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-[10px] font-extrabold tracking-widest text-white uppercase select-none shadow">
              {t.mostPopular}
            </div>

            <div>
              <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-3 mt-1">
                Professional Core
              </span>
              <h3 className="text-xl font-bold text-white">Professional Plan</h3>
              
              {/* Value Price */}
              <div className="flex items-baseline gap-1 mt-4 mb-6">
                <span className="text-4xl font-extrabold text-white font-mono">
                  {t.currencySymbol}{planPrices.pro}
                </span>
                <span className="text-xs text-zinc-500 font-medium">/ mo</span>
              </div>

              <div className="h-[1px] bg-zinc-900/60 w-full mb-6" />

              {/* Features list */}
              <ul className="space-y-3 font-normal text-xs sm:text-sm text-zinc-400">
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>Up to 250,000 Operations</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>24 Active Edge Pipelines</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>Multi-region Cloud Clusters</span>
                </li>
                <li className="flex items-center gap-2.5 text-left text-white font-semibold">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>OAuth Scopes Webhooks</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>24/7 Email Support ticket</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handlePlanClick('Professional')}
              className="w-full py-3.5 rounded-xl text-xs font-bold font-mono tracking-widest text-center text-white bg-indigo-600 hover:bg-indigo-500 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-95 transition-all mt-8 cursor-pointer"
              id="plan-pro-btn"
            >
              {t.getStartedButton}
            </button>
          </div>

          {/* Card 3: Enterprise distributed tier */}
          <div
            className={`rounded-2xl border bg-zinc-950/40 p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
              recommendedPlanId === 'enterprise'
                ? 'border-indigo-500/50 bg-indigo-500/[0.015] shadow-2xl scale-[1.01]'
                : 'border-zinc-800'
            }`}
            id="plan-card-enterprise"
          >
            <div>
              <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-3">
                Enterprise Scale
              </span>
              <h3 className="text-xl font-bold text-white flex items-center gap-2 justify-start">
                <Building2 className="w-4 h-4 text-zinc-400" />
                <span>Enterprise Deal</span>
              </h3>
              
              {/* Value Price */}
              <div className="flex items-baseline gap-1 mt-4 mb-6">
                <span className="text-4xl font-extrabold text-white font-mono">
                  {t.currencySymbol}{planPrices.enterprise}
                </span>
                <span className="text-xs text-zinc-500 font-medium">/ mo</span>
              </div>

              <div className="h-[1px] bg-zinc-900/60 w-full mb-6" />

              {/* Feature checkmarks list */}
              <ul className="space-y-3 font-normal text-xs sm:text-sm text-zinc-400">
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span className="text-white font-semibold">Unlimited Transactions</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>Unlimited active pipelines</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>Kubernetes Helm Chart packaging</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>99.997% SLA Uptime Guarantee</span>
                </li>
                <li className="flex items-center gap-2.5 text-left">
                  <Check className="w-4.5 h-4.5 text-indigo-400 shrink-0" />
                  <span>Dedicated Architect Manager</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handlePlanClick('Enterprise distributed')}
              className="w-full py-3.5 rounded-xl text-xs font-bold font-mono tracking-widest text-center text-zinc-300 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 hover:text-white transition-all mt-8 active:scale-95 cursor-pointer"
              id="plan-enterprise-btn"
            >
              {t.customQuote}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
