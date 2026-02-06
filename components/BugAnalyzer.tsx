
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { BugReport } from '../types';
import { Loader2, Bug, Terminal, CheckCircle2, Share2, Clipboard, Copy, Check } from 'lucide-react';

const BugAnalyzer: React.FC = () => {
  const [description, setDescription] = useState('');
  const [logs, setLogs] = useState('');
  const [report, setReport] = useState<BugReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleAnalyze = async () => {
    if (!description) return;
    setLoading(true);
    try {
      const result = await geminiService.analyzeBug(description, logs);
      setReport(result);
    } catch (err) {
      console.error(err);
      alert("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyReport = () => {
    if (!report) return;
    const text = `Title: ${report.title}\nSeverity: ${report.severity}\nRoot Cause: ${report.rootCause}\nSteps:\n${report.stepsToReproduce.join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">AI Bug Intelligence</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Identify root causes and get remediation steps for complex production failures.</p>
        </div>
        {report && (
          <div className="flex gap-4">
            <button 
              onClick={copyReport}
              className="flex items-center gap-2 px-6 py-3.5 bg-white border border-slate-200 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all shadow-sm"
            >
              {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
              {copied ? 'Copied' : 'Copy Report'}
            </button>
            <button className="flex items-center gap-2 px-6 py-3.5 bg-slate-900 rounded-2xl text-xs font-black uppercase tracking-widest text-white hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95">
              <Share2 size={16} /> Share Report
            </button>
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-200/40 space-y-8">
            <div className="space-y-4">
              <label className="block text-sm font-black text-slate-800 uppercase tracking-widest">Incident Summary</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g. 500 Error on payment checkout for Guest users"
                className="w-full px-6 py-5 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none text-base font-semibold transition-all"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-black text-slate-800 uppercase tracking-widest flex justify-between">
                Telemetry Context
                <span className="text-[10px] font-black text-indigo-500 tracking-tighter">Raw Logs / traces</span>
              </label>
              <textarea
                value={logs}
                onChange={(e) => setLogs(e.target.value)}
                placeholder="Paste stack traces, console logs, or network payloads..."
                className="w-full h-80 px-8 py-8 font-mono text-xs rounded-3xl border border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none resize-none overflow-y-auto"
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={loading || !description}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white font-black py-5 rounded-[1.5rem] transition-all flex items-center justify-center gap-4 shadow-2xl shadow-slate-900/10 active:scale-[0.98]"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <Bug size={24} />}
              {loading ? 'Crunching Telemetry...' : 'Execute Intelligence Audit'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          {report ? (
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col h-full animate-in slide-in-from-right-12 duration-1000">
              <div className="px-10 py-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
                    <Terminal size={20} />
                  </div>
                  <h3 className="font-black text-xl text-slate-800 tracking-tight">Diagnostic Payload</h3>
                </div>
                <div className="flex items-center gap-3">
                   <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 ${
                    report.severity === 'Critical' ? 'bg-rose-50 text-rose-700 border-rose-100' : 
                    report.severity === 'High' ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-blue-50 text-blue-700 border-blue-100'
                  }`}>
                    {report.severity}
                  </span>
                </div>
              </div>
              
              <div className="p-12 space-y-12 overflow-y-auto custom-scrollbar">
                <section>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Automated Root Cause Diagnosis</h4>
                  <div className="p-8 bg-indigo-50/30 rounded-[2rem] border border-indigo-100/30">
                    <p className="text-slate-800 text-lg leading-relaxed font-bold italic">"{report.rootCause}"</p>
                  </div>
                </section>
                
                <section>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Critical Path to Reproduction</h4>
                  <div className="space-y-4">
                    {report.stepsToReproduce.map((step, i) => (
                      <div key={i} className="flex gap-6 items-start group">
                        <div className="w-8 h-8 rounded-2xl bg-slate-50 text-slate-400 border border-slate-100 flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5 group-hover:bg-indigo-600 group-hover:text-white transition-all group-hover:scale-110">
                          {i + 1}
                        </div>
                        <p className="text-base text-slate-600 font-bold group-hover:text-slate-900 transition-colors pt-1">{step}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6">Expert Remediation Strategy</h4>
                  <div className="grid grid-cols-1 gap-5">
                    {report.fixSuggestions.map((fix, i) => (
                      <div key={i} className="flex items-start gap-5 p-6 bg-emerald-50/20 rounded-3xl border border-emerald-100/20 group hover:bg-emerald-50/40 transition-all">
                        <CheckCircle2 className="text-emerald-500 shrink-0 mt-0.5" size={24} />
                        <p className="text-base text-emerald-950 font-black leading-relaxed">{fix}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
              
              <div className="p-10 bg-slate-50 border-t border-slate-100 flex justify-end gap-5 mt-auto">
                 <button className="px-6 py-3 text-xs font-black text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest">Discard</button>
                 <button className="px-8 py-4 bg-indigo-600 text-white text-xs font-black rounded-2xl shadow-2xl shadow-indigo-600/20 hover:bg-indigo-700 transition-all flex items-center gap-3 active:scale-95 uppercase tracking-widest">
                   <Clipboard size={16} /> Sync to Jira
                 </button>
              </div>
            </div>
          ) : (
            <div className="h-full bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center p-20 text-center text-slate-300 min-h-[600px]">
              <div className="p-10 bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 mb-10 transform hover:scale-110 transition-transform duration-500">
                <Bug size={64} className="text-slate-200" />
              </div>
              <h3 className="text-3xl font-black text-slate-800 mb-3 tracking-tighter">Diagnostic Unit Idle</h3>
              <p className="max-w-md text-base font-semibold leading-relaxed opacity-60">Upload your error telemetry to activate the root cause analysis engine. Gemini 3 Pro will execute complex logic tracing across your context.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BugAnalyzer;
