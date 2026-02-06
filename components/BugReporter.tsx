
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { FormalBugReport } from '../types';
import { Loader2, ClipboardPaste, Download, Copy, Check, FileText, AlertTriangle, Info, Globe, Layers } from 'lucide-react';

const BugReporter: React.FC = () => {
  const [title, setTitle] = useState('');
  const [env, setEnv] = useState('Production');
  const [context, setContext] = useState('');
  const [report, setReport] = useState<FormalBugReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!title || !context) return;
    setLoading(true);
    try {
      const result = await geminiService.generateFormalReport(title, context, env);
      setReport(result);
    } catch (error) {
      console.error(error);
      alert("Failed to generate detailed report.");
    } finally {
      setLoading(false);
    }
  };

  const copyAsMarkdown = () => {
    if (!report) return;
    const md = `
# ${report.title}
**Severity:** ${report.severity} | **Priority:** ${report.priority}

## Summary
${report.summary}

## Environment
${report.environment}

## Reproduction Steps
${report.reproductionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## Expected Result
${report.expectedResult}

## Actual Result
${report.actualResult}

## Impact Analysis
${report.impactAnalysis}

## Remedial Actions
${report.remedialActions.map(a => `- ${a}`).join('\n')}

## Regression Strategy
${report.regressionStrategy}
    `.trim();
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <ClipboardPaste size={16} className="text-indigo-600" />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Module: Formal Documentation</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Incident Reporter</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Generate comprehensive, developer-ready documentation for production incidents.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-200/40 space-y-8">
            <div className="space-y-4">
              <label className="block text-sm font-black text-slate-800 uppercase tracking-widest">Incident Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Data desync on bulk update"
                className="w-full px-6 py-5 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none text-base font-semibold transition-all"
              />
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div className="space-y-4">
                 <label className="block text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                   <Globe size={14} className="text-slate-400" /> Environment
                 </label>
                 <select 
                   value={env} 
                   onChange={(e) => setEnv(e.target.value)}
                   className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all text-sm font-bold text-slate-700"
                 >
                   <option>Production</option>
                   <option>Staging</option>
                   <option>UAT</option>
                   <option>QA/Dev</option>
                 </select>
               </div>
               <div className="space-y-4">
                 <label className="block text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                   <Layers size={14} className="text-slate-400" /> Version
                 </label>
                 <input
                   type="text"
                   placeholder="v2.4.1"
                   className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all text-sm font-bold text-slate-700"
                 />
               </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-black text-slate-800 uppercase tracking-widest">Raw Details & Traces</label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Describe the incident behavior and paste any relevant logs or error codes..."
                className="w-full h-64 px-8 py-8 rounded-3xl border border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none text-sm transition-all resize-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !title || !context}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-black py-5 rounded-[1.5rem] transition-all flex items-center justify-center gap-4 shadow-2xl shadow-slate-900/10 active:scale-[0.98]"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <FileText size={24} />}
              {loading ? 'Compiling Report...' : 'Generate Formal Report'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7">
          {report ? (
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-full animate-in slide-in-from-right-12 duration-1000">
              <div className="px-10 py-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                    <FileText size={20} />
                  </div>
                  <h3 className="font-black text-xl text-slate-800 tracking-tight">Formal Document Preview</h3>
                </div>
                <div className="flex gap-3">
                   <button 
                     onClick={copyAsMarkdown}
                     className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-indigo-600 hover:border-indigo-100 transition-all active:scale-90"
                   >
                     {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                   </button>
                   <button className="p-3 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-indigo-600 hover:border-indigo-100 transition-all active:scale-90">
                     <Download size={18} />
                   </button>
                </div>
              </div>
              
              <div className="p-12 space-y-12 overflow-y-auto custom-scrollbar bg-white">
                <header className="space-y-4">
                   <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-rose-50 text-rose-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-rose-100">{report.severity} Severity</span>
                      <span className="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-amber-100">{report.priority} Priority</span>
                   </div>
                   <h1 className="text-4xl font-black text-slate-900 leading-tight">{report.title}</h1>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-slate-100 pt-10">
                   <section className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Executive Summary</h4>
                      <p className="text-slate-600 font-bold leading-relaxed">{report.summary}</p>
                   </section>
                   <section className="space-y-4">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Environment Node</h4>
                      <p className="text-slate-600 font-bold leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100 italic">{report.environment}</p>
                   </section>
                </div>

                <section className="space-y-6">
                   <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Step-by-Step Reproduction</h4>
                   <div className="space-y-3">
                      {report.reproductionSteps.map((step, i) => (
                        <div key={i} className="flex gap-5 items-start group">
                          <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center text-xs font-black shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                             {i + 1}
                          </div>
                          <p className="text-slate-700 font-bold pt-1.5">{step}</p>
                        </div>
                      ))}
                   </div>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 space-y-3">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
                        <Info size={12} /> Expected Behavior
                      </h4>
                      <p className="text-slate-600 font-bold text-sm leading-relaxed">{report.expectedResult}</p>
                   </div>
                   <div className="p-8 bg-rose-50/30 rounded-3xl border border-rose-100 space-y-3">
                      <h4 className="text-[10px] font-black text-rose-400 uppercase tracking-[0.3em] flex items-center gap-2">
                        <AlertTriangle size={12} /> Actual Observed Result
                      </h4>
                      <p className="text-rose-900 font-black text-sm leading-relaxed">{report.actualResult}</p>
                   </div>
                </div>

                <section className="space-y-4 p-8 bg-indigo-50/30 rounded-[2rem] border border-indigo-100/50">
                   <h4 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">Logic Impact Analysis</h4>
                   <p className="text-indigo-900 font-bold leading-relaxed">{report.impactAnalysis}</p>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                   <section className="space-y-6">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Proposed Mitigations</h4>
                      <ul className="space-y-4">
                         {report.remedialActions.map((action, i) => (
                           <li key={i} className="flex gap-4 items-start text-emerald-800 font-black text-sm">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                              {action}
                           </li>
                         ))}
                      </ul>
                   </section>
                   <section className="space-y-6">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Regression Strategy</h4>
                      <div className="p-6 bg-slate-900 rounded-3xl text-indigo-200 text-xs font-mono leading-relaxed border border-slate-800">
                         {report.regressionStrategy}
                      </div>
                   </section>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center p-20 text-center text-slate-300 min-h-[700px]">
              <div className="p-10 bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 mb-10">
                <ClipboardPaste size={64} className="text-slate-200" />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-3 tracking-tighter">Documentation Unit Idle</h3>
              <p className="max-w-md text-base font-semibold leading-relaxed opacity-60">Supply incident details to activate the formal reporting engine. Gemini 3 Pro will structure a professional document ready for cross-departmental review.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BugReporter;
