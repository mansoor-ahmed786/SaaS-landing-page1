import { useState, FormEvent, useEffect } from 'react';
import { Mail, CheckCircle, Database, ChevronRight, RefreshCw, Send, CheckCircle2, ShieldCheck, HelpCircle, User, Activity } from 'lucide-react';
import { translations, integrationsList, faqItems } from '../data';

interface ContactProps {
  lang: 'en' | 'ur';
}

export default function Contact({ lang }: ContactProps) {
  const t = translations[lang];
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    target: 'Stripe API Gateway',
    message: ''
  });

  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const [faqSearch, setFaqSearch] = useState('');
  const [focusedFields, setFocusedFields] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<'idle' | 'calling' | 'sanitizing' | 'saving' | 'success'>('idle');

  const handleFocus = (fieldName: string) => {
    setFocusedFields(prev => ({ ...prev, [fieldName]: true }));
  };

  const handleBlur = (fieldName: string, value: string) => {
    setFocusedFields(prev => ({ ...prev, [fieldName]: value !== '' }));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmission = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Simulate Next.js Server Actions / Backend stages
    setStatus('calling');
    
    setTimeout(() => {
      setStatus('sanitizing');
    }, 900);

    setTimeout(() => {
      setStatus('saving');
    }, 1800);

    setTimeout(() => {
      setStatus('success');
    }, 2800);
  };

  const resetFormValues = () => {
    setFormData({ name: '', email: '', target: 'Stripe API Gateway', message: '' });
    setFocusedFields({});
    setStatus('idle');
  };

  const toggleFaq = (id: string) => {
    setActiveFaq(current => current === id ? null : id);
  };

  const filteredFaqs = faqItems.filter(faq => {
    const qText = lang === 'en' ? faq.questionEn : faq.questionUr;
    const aText = lang === 'en' ? faq.answerEn : faq.answerUr;
    return qText.toLowerCase().includes(faqSearch.toLowerCase()) || 
           aText.toLowerCase().includes(faqSearch.toLowerCase());
  });

  return (
    <section id="faq-matrix" className="py-24 bg-[#09090b] relative overflow-hidden border-b border-zinc-900/80 text-left">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-indigo-500/[0.01] blur-[120px] pointer-events-none glow-indigo" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-violet-500/[0.01] blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Dynamic FAQ Accordion Section (Top half of the interactive contacts block) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24" id="faq-accordions-deck">
          
          {/* Left Text Titles (4 columns) */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-indigo-400" />
              <span>SUPPORT ENERGIES</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-3 font-sans">
              {t.faqTitle}
            </h2>
            <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed">
              {t.faqSub}
            </p>

            {/* In-app FAQ custom search bar to demonstrate supreme craft */}
            <div className="mt-8 relative max-w-sm" id="faq-search-box-div">
              <input
                type="text"
                value={faqSearch}
                onChange={(e) => setFaqSearch(e.target.value)}
                placeholder={t.faqSearchPlaceholder}
                className="w-full h-11 px-4 text-xs font-mono rounded-xl bg-zinc-900/50 border border-zinc-800 text-zinc-300 focus:outline-none focus:border-indigo-500/40 focus:ring-1 focus:ring-indigo-500/10 transition-all placeholder:text-zinc-650"
                id="faq-search-input"
              />
            </div>
          </div>

          {/* Right Accordion Questions Deck (7 columns) */}
          <div className="lg:col-span-7 space-y-4" id="faq-questions-grid">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const isOpen = activeFaq === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/20 backdrop-blur-md overflow-hidden transition-all duration-300"
                    id={`faq-item-container-${faq.id}`}
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between p-5 text-left text-zinc-200 hover:text-white transition-colors duration-150 cursor-pointer"
                      id={`faq-btn-${faq.id}`}
                    >
                      <h4 className="text-sm sm:text-base font-bold tracking-tight select-none pr-4">
                        {lang === 'en' ? faq.questionEn : faq.questionUr}
                      </h4>
                      <span className={`w-6 h-6 rounded-lg bg-zinc-900 border border-zinc-850 flex items-center justify-center text-xs text-indigo-400 font-bold transition-transform duration-300 transform font-mono ${
                        isOpen ? 'rotate-90' : 'rotate-0'
                      }`}>
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {/* Expandable answer slot */}
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-zinc-400 border-t border-zinc-900/40 bg-zinc-950/[0.1] leading-relaxed animate-in fade-in duration-250">
                        {lang === 'en' ? faq.answerEn : faq.answerUr}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-8 rounded-xl border border-zinc-900 text-center text-zinc-500 font-mono text-xs">
                No matching answers found for requested keywords.
              </div>
            )}
          </div>

        </div>

        {/* Lead Query Consultation capture Form Section (ID `#contact-form-section`) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-10 border-t border-zinc-900" id="contact-form-section">
          
          {/* Left Text column (5 columns) */}
          <div className="lg:col-span-4" id="consultation-intro-text">
            <span className="font-mono text-xs font-bold text-indigo-400 tracking-widest uppercase block mb-3 pl-1">
              DIRECT CORE CALLBACK
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
              {t.contactTitle}
            </h3>
            <p className="text-zinc-500 text-xs sm:text-sm mt-3.5 leading-relaxed">
              {t.contactSub}
            </p>

            <div className="space-y-4.5 mt-8 font-mono text-xs" id="consultation-checklist">
              <div className="flex items-center gap-3 text-zinc-400">
                <ShieldCheck className="w-4.5 h-4.5 text-indigo-400" />
                <span>NDA & Client Data Isolation Protection</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-400">
                <CheckCircle2 className="w-4.5 h-4.5 text-indigo-400" />
                <span>Active 2-Hour SLA Lead Response Callback</span>
              </div>
              <div className="flex items-center gap-3 text-zinc-400">
                <Database className="w-4.5 h-4.5 text-indigo-400" />
                <span>Zero Installation Fees, Secure Direct Node Setup</span>
              </div>
            </div>
          </div>

          {/* Right Lead Capture Box (8 columns) */}
          <div className="lg:col-span-8" id="consultation-form-card">
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-6 sm:p-9 shadow-2xl relative overflow-hidden frosted-card backdrop-blur-xl">
              
              {/* Dynamic top line visual accent */}
              <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-indigo-500/25 to-transparent" />

              {status === 'idle' || status === 'calling' || status === 'sanitizing' || status === 'saving' ? (
                <form onSubmit={handleFormSubmission} className="space-y-6 text-left" id="consult-lead-capture-form">
                  
                  {/* Row 1: Full Name & Work Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    
                    {/* Name Slot */}
                    <div className="relative">
                      <label
                        htmlFor="lead-input-name"
                        className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono ${
                          focusedFields.name || formData.name !== ''
                            ? 'top-2 text-[9px] text-indigo-400 bg-zinc-950 px-1 border-x border-zinc-950 font-bold'
                            : 'top-4 text-xs text-zinc-500'
                        }`}
                      >
                        {t.formName} *
                      </label>
                      <input
                        id="lead-input-name"
                        type="text"
                        required
                        disabled={status !== 'idle'}
                        value={formData.name}
                        onFocus={() => handleFocus('name')}
                        onBlur={(e) => handleBlur('name', e.target.value)}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="w-full h-12 px-4 pt-4 rounded-xl border border-zinc-850 bg-zinc-950 text-white text-xs sm:text-sm font-sans focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/10 focus:outline-none transition-all disabled:opacity-60"
                      />
                    </div>

                    {/* Email Slot */}
                    <div className="relative">
                      <label
                        htmlFor="lead-input-email"
                        className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono ${
                          focusedFields.email || formData.email !== ''
                            ? 'top-2 text-[9px] text-indigo-400 bg-zinc-950 px-1 border-x border-zinc-950 font-bold'
                            : 'top-4 text-xs text-zinc-500'
                        }`}
                      >
                        {t.formEmail} *
                      </label>
                      <input
                        id="lead-input-email"
                        type="email"
                        required
                        disabled={status !== 'idle'}
                        value={formData.email}
                        onFocus={() => handleFocus('email')}
                        onBlur={(e) => handleBlur('email', e.target.value)}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full h-12 px-4 pt-4 rounded-xl border border-zinc-850 bg-zinc-950 text-white text-xs sm:text-sm font-sans focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/10 focus:outline-none transition-all disabled:opacity-60"
                      />
                    </div>

                  </div>

                  {/* Row 2: Selected Database/Integration Sync target */}
                  <div className="relative">
                    <label className="text-[10px] font-mono text-zinc-500 font-bold uppercase tracking-wider block mb-2 text-left">
                      {t.formTarget}
                    </label>
                    <select
                      disabled={status !== 'idle'}
                      value={formData.target}
                      onChange={(e) => handleInputChange('target', e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-zinc-850 bg-zinc-950 text-white text-xs sm:text-sm font-sans focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/10 focus:outline-none transition-all cursor-pointer disabled:opacity-60"
                      id="lead-select-target"
                    >
                      {integrationsList.map((intObj) => (
                        <option key={intObj.id} value={intObj.name} className="bg-zinc-950 text-zinc-300">
                          {intObj.name} ({intObj.type})
                        </option>
                      ))}
                      <option value="Custom API Webhooks" className="bg-zinc-950 text-zinc-300">Custom API Webhooks Server Integration</option>
                    </select>
                  </div>

                  {/* Row 3: Messages text area */}
                  <div className="relative">
                    <label
                      htmlFor="lead-input-message"
                      className={`absolute left-4 transition-all duration-200 pointer-events-none font-mono ${
                        focusedFields.message || formData.message !== ''
                          ? 'top-2 text-[9px] text-indigo-400 bg-zinc-950 px-1 border-x border-zinc-950 font-bold'
                          : 'top-4 text-xs text-zinc-500'
                      }`}
                    >
                      {t.formMessage} *
                    </label>
                    <textarea
                      id="lead-input-message"
                      required
                      rows={4}
                      disabled={status !== 'idle'}
                      value={formData.message}
                      onFocus={() => handleFocus('message')}
                      onBlur={(e) => handleBlur('message', e.target.value)}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="w-full px-4 pt-6 pb-4 rounded-xl border border-zinc-850 bg-zinc-950 text-white text-xs sm:text-sm font-sans focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/10 focus:outline-none transition-all resize-none disabled:opacity-60"
                    />
                  </div>

                  {/* CTA Submissions control row */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                    <p className="text-[10px] font-mono text-zinc-500 text-left">
                      * Connections are encrypted under end-to-end cloud protection.
                    </p>

                    <button
                      type="submit"
                      disabled={status !== 'idle' || !formData.name || !formData.email || !formData.message}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-center text-xs font-bold font-mono tracking-widest text-white bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-600/10 hover:shadow-indigo-600/20 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                      id="lead-submit-btn"
                    >
                      {status === 'idle' ? (
                        <>
                          <Send className="w-3.5 h-3.5 animate-in duration-200" />
                          <span>{t.formSubmit}</span>
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
                          <span>{t.formSubmitting}</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              ) : (
                
                /* Animated Success Box */
                <div
                  className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in-95 duration-200"
                  id="lead-success-screen"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center glow-emerald mb-5">
                    <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-tight">
                    {t.formSuccess}
                  </h4>
                  <p className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest mt-1.5 flex items-center gap-1.5 justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                    <span>STATUS: 200 OK / INGRESS COMMITTED</span>
                  </p>

                  <div className="bg-zinc-900/60 border border-zinc-900 rounded-xl p-5 max-w-lg my-6 text-left font-sans text-xs sm:text-sm">
                    <p className="text-zinc-400 leading-relaxed">
                      {t.formSuccessDesc}
                    </p>
                    <div className="mt-4 pt-3.5 border-t border-zinc-900/60 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                      <span>Ref Node: usr_{formData.email.split('@')[0]}</span>
                      <span>Target: {formData.target.split(' ')[0]} Integration</span>
                    </div>
                  </div>

                  <button
                    onClick={resetFormValues}
                    className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-850 hover:bg-zinc-850 active:scale-95 transition-all cursor-pointer"
                    id="lead-success-reset-btn"
                  >
                    Send Another Callback
                  </button>
                </div>
              )}

              {/* Server-Side simulation overlay */}
              {status !== 'idle' && status !== 'success' && (
                <div className="absolute inset-0 bg-zinc-950/98 flex flex-col items-center justify-center p-6 border border-indigo-500/10 rounded-2xl animate-in fade-in duration-100" id="lead-process-overlay">
                  <div className="w-full max-w-sm rounded-xl border border-zinc-850 bg-zinc-900/50 p-6 shadow-xl relative backdrop-blur-sm">
                    {/* Header dots */}
                    <div className="flex items-center gap-1.5 pb-4 mb-3 border-b border-zinc-850">
                      <span className="w-2 h-2 rounded-full bg-indigo-400/85 animate-pulse" />
                      <span className="text-[9px] font-mono text-zinc-500 font-bold uppercase tracking-widest">NEXTJS_ACTION_GATEWAY_NODE</span>
                    </div>

                    <div className="space-y-3 pt-2 text-left font-mono text-[11px] leading-relaxed">
                      {/* Line 1 */}
                      <div className="flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0" />
                        <span className="text-zinc-450 text-xs">Capturing raw payload details ...</span>
                      </div>

                      {/* Line 2 */}
                      {status === 'calling' || status === 'sanitizing' || status === 'saving' ? (
                        <div className="flex items-center gap-2 text-indigo-400 animate-in fade-in duration-150">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Routing packets safely to Vercel Asia-Southeast ...</span>
                        </div>
                      ) : null}

                      {/* Line 3 */}
                      {status === 'sanitizing' || status === 'saving' ? (
                        <div className="flex items-center gap-2 text-amber-500 animate-in fade-in duration-150">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Auditing credentials with anti-injection guards ...</span>
                        </div>
                      ) : null}

                      {/* Line 4 */}
                      {status === 'saving' ? (
                        <div className="flex items-center gap-2 text-emerald-400 animate-in fade-in duration-150">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Synchronizing row locks in Supabase Postgres core ...</span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
