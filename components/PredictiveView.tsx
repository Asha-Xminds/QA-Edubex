
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { PredictiveAnalysis } from '../types';
import { Loader2, Sparkles, TrendingUp, AlertTriangle, Lightbulb, Activity } from 'lucide-react';

const PredictiveView: React.FC = () => {
  const [context, setContext] = useState('');
  const [analysis, setAnalysis] = useState<PredictiveAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!context) return;
    setLoading(true);
    try {
      const result = await geminiService.predictDefects(context);
      setAnalysis(result);
    } catch (err) {
      console.error(err);
      alert("Prediction failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header>
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">Defect Forensics</h2>
        <p className="text-slate-500 text-lg font-medium mt-1">Predictive analysis of regression risks based on churn and complexity context.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40">
            <label className="block text-sm font-black text-slate-800 uppercase tracking-widest mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-indigo-500" /> Context Telemetry
            </label>
            <p className="text-xs text-slate-400 font-medium mb-6 leading-relaxed">Paste commit history, PR diff summaries, or recent module refactor notes.</p>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g. Optimized the DB query logic in AuthProvider. Refactored the global state middleware..."
              className="w-full h-96 p-6 bg-slate-50/50 border border-slate-100 rounded-[2rem] text-base font-medium resize-none focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
            />
            <button
              onClick={handlePredict}
              disabled={loading || !context}
              className="mt-6 w-full bg-slate-900 text-white font-black py-5 rounded-[1.5rem] flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} />}
              {loading ? 'Crunching Context...' : 'Run Forensic Prediction'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-8">
          {analysis ? (
            <div className="grid grid-cols-1 gap-8 animate-in slide-in-from-right-8 duration-700">
              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40">
                <h3 className="text-xl font-black text-slate-800 mb-8 flex items-center gap-3">
                  <AlertTriangle className="text-rose-500" size={24} /> Projected High-Risk Hotspots
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {analysis.highRiskFiles.map((item, i) => (
                    <div key={i} className="flex flex-col gap-4 p-6 bg-slate-50/50 rounded-3xl border border-slate-100 group hover:border-rose-100 transition-all">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-sm text-indigo-600 font-black truncate max-w-[70%]">{item.file}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-rose-600 tabular-nums">{item.risk}%</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-rose-500 shadow-[0_0_8px_#f43f5e]" style={{ width: `${item.risk}%` }} />
                      </div>
                      <p className="text-xs text-slate-500 font-semibold leading-relaxed">{item.reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40">
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 flex items-center gap-3">
                    <Lightbulb className="text-amber-500" size={20} /> Intelligent Focus
                  </h3>
                  <ul className="space-y-4">
                    {analysis.testingFocus.map((item, i) => (
                      <li key={i} className="text-base text-slate-600 font-semibold flex gap-3 leading-relaxed">
                        <span className="text-indigo-400 font-black mt-1">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40">
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6 flex items-center gap-3">
                    <Activity className="text-emerald-500" size={20} /> Critical Mitigations
                  </h3>
                  <ul className="space-y-4">
                    {analysis.recommendations.map((item, i) => (
                      <li key={i} className="text-base text-emerald-800 font-bold flex gap-3 leading-relaxed">
                        <span className="text-emerald-400 mt-1">✓</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[600px] bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center p-16 text-center text-slate-300">
              <div className="p-8 bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 mb-8">
                <Sparkles size={64} className="opacity-20 text-slate-400" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">Forensic Unit Idle</h3>
              <p className="max-w-md text-base font-medium leading-relaxed opacity-60">
                Supply codebase context for an AI-driven probability assessment of potential regressions. 
                Focus your testing resources where they matter most.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictiveView;
