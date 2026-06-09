import { useState, useEffect } from 'react';
import { Play, RotateCcw, AlertTriangle, CheckCircle2, ChevronRight, Terminal, RefreshCw, Send, Lock } from 'lucide-react';
import { sandboxTriggers, translations } from '../data';

interface ProjectsProps {
  lang: 'en' | 'ur';
}

interface LogLine {
  time: string;
  type: 'info' | 'success' | 'warn' | 'error';
  text: string;
}

export default function Projects({ lang }: ProjectsProps) {
  const t = translations[lang];
  const [selectedTrigger, setSelectedTrigger] = useState(sandboxTriggers[0].id);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [simulatedLogs, setSimulatedLogs] = useState<LogLine[]>([]);
  const [pipelineProgress, setPipelineProgress] = useState(0);

  const activeTriggerObj = sandboxTriggers.find(t => t.id === selectedTrigger) || sandboxTriggers[0];

  const steps = [
    { labelEn: "Capture Incoming Webhook URI", labelUr: "Webhook Capture", delay: 800 },
    { labelEn: "Run AI Cognitive Logic Router", labelUr: "AI Cognitive Router Dispatch", delay: 1200 },
    { labelEn: "Aether Edge DB Sync", labelUr: "Database Syncing", delay: 900 },
    { labelEn: "Notify Ecosystem Handlers", labelUr: "Third-party Notification Send", delay: 1100 }
  ];

  const addLog = (text: string, type: 'info' | 'success' | 'warn' | 'error' = 'info') => {
    const timeStr = new Date().toLocaleTimeString('en-US', { hour12: false });
    setSimulatedLogs((prev) => [...prev, { time: timeStr, type, text }]);
  };

  const handleClearLogs = () => {
    setSimulatedLogs([]);
    setCurrentStep(-1);
    setIsRunning(false);
    setPipelineProgress(0);
  };

  const runPipelineSimulation = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setCurrentStep(0);
    setPipelineProgress(5);
    setSimulatedLogs([]);

    addLog(`INITIAL_INIT: Launching pipeline for trigger block [${activeTriggerObj.id}]`, 'info');
    addLog(`WEBHOOK_CAPTURE: Handshaking with secure cloud ingress route`, 'info');

    // Run custom sequence of steps
    for (let index = 0; index < steps.length; index++) {
      setCurrentStep(index);
      setPipelineProgress(prev => Math.min(prev + 22, 100));

      if (index === 0) {
        await new Promise(r => setTimeout(r, 600));
        addLog(`WEBHOOK_CAPTURE: SUCCESS [Payload verified under SHA-256 standard]`, 'success');
        addLog(`DATA: ${JSON.stringify(activeTriggerObj.payload).slice(0, 75)}...`, 'info');
      } else if (index === 1) {
        await new Promise(r => setTimeout(r, 900));
        addLog(`AI_ROUTER: Processing NLP tokens in prompt...`, 'info');
        addLog(`AI_ROUTER: Intent is [${(activeTriggerObj.payload as any).event}]. Router selected target nodes securely.`, 'success');
      } else if (index === 2) {
        await new Promise(r => setTimeout(r, 700));
        addLog(`EDGE_DB: Supabase/PostgREST row lock acquired. Dynamic connection synchronized.`, 'info');
        addLog(`EDGE_DB: Modified rows (1). Write verified across 3 regional read clusters directly.`, 'success');
      } else if (index === 3) {
        await new Promise(r => setTimeout(r, 800));
        addLog(`NOTIFY: Dispatching external callback events...`, 'info');
        addLog(`NOTIFY: Stripe, Slack, or GitHub action hooks completed comfortably. (Code: 200 OK)`, 'success');
      }
    }

    setPipelineProgress(100);
    setCurrentStep(4);
    addLog(`PIPELINE_COMPLETE: Execution finished successfully in ${((Math.random() * 0.4) + 1.2).toFixed(2)}s with 0 lost packets.`, 'success');
    setIsRunning(false);
  };

  // Add initial log on load
  useEffect(() => {
    if (simulatedLogs.length === 0) {
      const initialLogs: LogLine[] = [
        { time: "05:30:17", type: 'info', text: "Aether Cloud Orchestration shell ready V4.1.14." },
        { time: "05:30:18", type: 'success', text: "All edge connection routers running cleanly. (Ping: 4ms)" },
        { time: "05:30:19", type: 'info', text: t.selectTriggerPrompt }
      ];
      setSimulatedLogs(initialLogs);
    }
  }, [lang]);

  return (
    <section id="sandbox-demo" className="py-24 bg-[#09090b] relative overflow-hidden border-b border-zinc-900/80 text-left">
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-500/[0.015] blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-violet-500/[0.015] blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Block Title */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-2">
            <Terminal className="w-4 h-4" />
            <span>CLOUD AUTOMATION EXPERIMENT</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mt-3 font-sans">
            {t.sandboxTitle}
          </h2>
          <p className="text-zinc-400 mt-4 text-sm sm:text-base leading-relaxed max-w-2xl">
            {t.sandboxSub}
          </p>
        </div>

        {/* Console & Interface columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="sandbox-grid-container">
          
          {/* Left Selection & Pipeline Status (5 sections) */}
          <div className="lg:col-span-5 flex flex-col gap-6" id="sandbox-triggers-and-progress">
            
            {/* Presets Grid Panel */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5 backdrop-blur-md">
              <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-4">
                1. Select Webhook Trigger Node
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {sandboxTriggers.map((trig) => {
                  const isActive = trig.id === selectedTrigger;
                  return (
                    <button
                      key={trig.id}
                      onClick={() => {
                        if (isRunning) return;
                        setSelectedTrigger(trig.id);
                        addLog(`RESET: Select node [${trig.id}] for pipeline configuration.`, 'info');
                      }}
                      disabled={isRunning}
                      className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                        isRunning ? 'opacity-50 cursor-not-allowed' : ''
                      } ${
                        isActive
                          ? 'bg-indigo-600/10 border-indigo-500/40 text-white shadow-xl shadow-indigo-600/5'
                          : 'bg-zinc-900/10 border-zinc-900 hover:border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/30'
                      }`}
                      id={`trig-preset-${trig.id}`}
                    >
                      <h4 className="text-xs sm:text-sm font-bold tracking-tight mb-2 flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-indigo-400' : 'bg-zinc-600'}`} />
                        {lang === 'en' ? trig.nameEn.split(' ')[0] : trig.nameUr.split(' ')[0]}
                      </h4>
                      <p className="text-[10px] font-mono font-medium text-zinc-500 truncate w-full uppercase">
                        {lang === 'en' ? trig.nameEn : trig.nameUr}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated Live Connection Pipeline Step Checklist */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5 backdrop-blur-md flex flex-col justify-between" id="sandbox-pipeline-visual-engine">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                  2. {t.pipelineHeader}
                </span>
                {isRunning && (
                  <span className="text-[10px] font-mono text-indigo-400 flex items-center gap-1.5">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    <span>Run in Progress</span>
                  </span>
                )}
              </div>

              {/* Progress Slider */}
              <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden mb-6">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-violet-400 to-indigo-300 rounded-full transition-all duration-300 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                  style={{ width: `${pipelineProgress}%` }}
                />
              </div>

              {/* Sequence Checklist */}
              <div className="space-y-4">
                {steps.map((st, sIdx) => {
                  const isDone = currentStep > sIdx || currentStep === 4;
                  const isCurrent = currentStep === sIdx;
                  
                  return (
                    <div
                      key={sIdx}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                        isCurrent
                          ? 'bg-indigo-500/5 border-indigo-500/30 text-white'
                          : isDone
                          ? 'bg-zinc-900/20 border-zinc-900 text-zinc-400'
                          : 'bg-transparent border-transparent text-zinc-600'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-5 h-5 rounded-lg text-[10px] font-mono font-bold flex items-center justify-center border ${
                          isDone
                            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                            : isCurrent
                            ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400 animate-pulse'
                            : 'bg-zinc-900/50 border-zinc-800/60 text-zinc-500'
                        }`}>
                          {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : sIdx + 1}
                        </span>
                        <span className="text-xs font-semibold tracking-tight">
                          {lang === 'en' ? st.labelEn : st.labelUr}
                        </span>
                      </div>
                      
                      <span className="text-[9px] font-mono font-bold select-none uppercase tracking-widest">
                        {isDone ? (
                          <span className="text-emerald-400">{t.completedText}</span>
                        ) : isCurrent ? (
                          <span className="text-indigo-400 animate-pulse">{t.activeText}...</span>
                        ) : (
                          <span className="text-zinc-600">Pending</span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Master Executer Button */}
              <div className="mt-6 pt-4 border-t border-zinc-900/60 flex items-center gap-3">
                <button
                  onClick={runPipelineSimulation}
                  disabled={isRunning}
                  className={`flex-1 py-3.5 rounded-xl text-xs font-bold font-mono tracking-widest text-center text-white bg-indigo-600 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-600/15 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isRunning ? 'opacity-50 cursor-not-allowed bg-zinc-800' : 'border border-indigo-500/25'
                  }`}
                  id="sandbox-run-btn"
                >
                  <Play className="w-3.5 h-3.5 animate-pulse" />
                  <span>RUN PIPELINE</span>
                </button>
                
                <button
                  onClick={handleClearLogs}
                  disabled={isRunning}
                  className="p-3.5 rounded-xl border border-zinc-800 bg-zinc-900/[0.15] hover:bg-zinc-900 text-zinc-400 hover:text-white cursor-pointer active:scale-95 transition-all"
                  title="Clear diagnostic terminal output"
                  id="sandbox-clear-btn"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

          {/* Right Live Microservices Log Output Terminal Console (7 sections) */}
          <div className="lg:col-span-7 flex flex-col" id="sandbox-terminal-logger">
            
            <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5 font-mono text-xs flex flex-col justify-between flex-1 relative shadow-2xl">
              
              {/* Terminal Title Pane */}
              <div className="flex items-center justify-between pb-3.5 border-b border-zinc-900 mb-4 select-none">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
                  <span className="text-[10px] text-zinc-500 font-mono font-bold uppercase tracking-wider">{t.terminalTitle}</span>
                </div>
                
                <button
                  onClick={handleClearLogs}
                  className="text-[10px] font-bold text-zinc-500 hover:text-indigo-400 font-mono transition-colors uppercase tracking-wider cursor-pointer"
                  id="terminal-silent-clear"
                >
                  {t.terminalClear}
                </button>
              </div>

              {/* Log Streams Screen */}
              <div className="flex-1 overflow-y-auto bg-zinc-950/95 p-4 rounded-xl border border-zinc-900 text-left font-mono text-xs space-y-3 min-h-[340px] max-h-[380px] select-text">
                {simulatedLogs.map((log, lIdx) => {
                  let colorClass = "text-zinc-400";
                  if (log.type === 'success') colorClass = "text-emerald-400 font-semibold";
                  if (log.type === 'warn') colorClass = "text-amber-500";
                  if (log.type === 'error') colorClass = "text-rose-500 font-bold";

                  return (
                    <div key={lIdx} className="flex items-start gap-3 border-b border-zinc-900/30 pb-1.5">
                      <span className="text-zinc-600 select-none font-semibold">[{log.time}]</span>
                      <p className={`flex-1 font-mono tracking-tight leading-relaxed break-all ${colorClass}`}>
                        {log.text}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Command status rail */}
              <div className="mt-5 pt-3.5 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-500 font-mono select-none">
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-indigo-400 animate-ping' : 'bg-emerald-400'}`} />
                  {isRunning ? 'PIPELINE_ACTIVE' : 'INGRESS_LISTENING'}
                </span>
                
                <div className="flex items-center gap-1.5 uppercase font-bold tracking-widest text-zinc-500">
                  <Lock className="w-3.5 h-3.5 text-indigo-400" />
                  <span>AES-256 SSL GUARANTEED</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
