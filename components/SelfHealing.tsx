
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { Loader2, Wrench, RefreshCw, Copy, Check, Terminal, Bug, Activity } from 'lucide-react';

const SelfHealing: React.FC = () => {
  const [script, setScript] = useState('');
  const [error, setError] = useState('');
  const [fixedCode, setFixedCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleHeal = async () => {
    if (!script || !error) return;
    setLoading(true);
    try {
      const fixed = await geminiService.healScript(script, error);
      setFixedCode(fixed.replace(/```[a-z]*\n|```/gi, '').trim());
    } catch (err) {
      console.error(err);
      alert("Healing process failed.");
    } finally {
      setLoading(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(fixedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <Wrench size={16} className="text-indigo-600" />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Module: Auto-Remediation</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Self-Healing Script Engine</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Auto-repair flaky test scripts by cross-referencing broken code with execution failures.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
        <div className="xl:col-span-5 space-y-10">
          <div className="bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl shadow-slate-900/20 border border-slate-800 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] flex items-center gap-3">
                <Terminal size={14} /> Broken Script Workspace
              </h3>
              <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></div>
            </div>
            <textarea
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="// Paste your failing automated test code here..."
              className="w-full h-80 bg-transparent text-indigo-300 font-mono text-sm focus:outline-none resize-none placeholder:text-slate-800 leading-relaxed"
            />
          </div>

          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40 space-y-8">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-3">
              <Bug size={14} className="text-rose-400" /> Execution Error Telemetry
            </h3>
            <textarea
              value={error}
              onChange={(e) => setError(e.target.value)}
              placeholder="Paste the stack trace or failure reason from your logs..."
              className="w-full h-40 p-6 bg-slate-50/50 border border-slate-100 rounded-3xl font-mono text-xs text-slate-600 focus:bg-white focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all resize-none"
            />
            <button
              onClick={handleHeal}
              disabled={loading || !script || !error}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-black py-6 rounded-3xl transition-all flex items-center justify-center gap-4 shadow-2xl shadow-indigo-600/30 active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" size={28} /> : <Activity size={28} />}
              {loading ? 'Analyzing Logical Break...' : 'Initialize Logic Healing'}
            </button>
          </div>
        </div>

        <div className="xl:col-span-7 bg-white rounded-[3rem] border border-slate-200 shadow-2xl shadow-slate-200/40 overflow-hidden flex flex-col min-h-[600px] xl:min-h-0 animate-in slide-in-from-right-12 duration-1000">
          <div className="p-8 bg-emerald-50/50 border-b border-emerald-100 flex justify-between items-center backdrop-blur-md">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl">
                <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
              </div>
              <h3 className="font-black text-xl text-emerald-950 tracking-tight tracking-tight">Healed Production Script</h3>
            </div>
            {fixedCode && (
              <button 
                onClick={copyCode}
                className="px-6 py-3 bg-emerald-600 text-white text-xs font-black rounded-2xl shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 transition-all flex items-center gap-2 active:scale-95 uppercase tracking-widest"
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy Remediation'}
              </button>
            )}
          </div>
          <div className="flex-1 bg-slate-900 p-12 overflow-auto custom-scrollbar">
            {fixedCode ? (
              <pre className="text-emerald-400 font-mono text-sm leading-relaxed">
                <code>{fixedCode}</code>
              </pre>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-700 space-y-6">
                <div className="w-24 h-24 bg-slate-800 rounded-[2rem] flex items-center justify-center">
                  <RefreshCw size={48} className="opacity-20" />
                </div>
                <div className="text-center space-y-2">
                  <p className="text-xl font-black text-slate-600">Forge Offline</p>
                  <p className="text-sm font-bold opacity-40 max-w-xs">Waiting for input telemetry to begin automated logical remediation.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelfHealing;
