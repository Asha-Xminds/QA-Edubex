
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { CoverageGap } from '../types';
import { Loader2, Activity, Search, AlertCircle, ShieldCheck, FileText, ChevronRight } from 'lucide-react';

const CoverageView: React.FC = () => {
  const [reqs, setReqs] = useState('');
  const [tests, setTests] = useState('');
  const [gaps, setGaps] = useState<CoverageGap[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!reqs) return;
    setLoading(true);
    try {
      const result = await geminiService.analyzeCoverage(reqs, tests);
      setGaps(result);
    } catch (err) {
      console.error(err);
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <Search size={16} className="text-indigo-600" />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Module: Traceability Matrix</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Coverage Intelligence</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Cross-reference requirements with test inventories to pinpoint critical blind spots.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40 space-y-6">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-3">
              <FileText size={18} className="text-indigo-500" /> Business Requirements
            </h3>
            <textarea
              value={reqs}
              onChange={(e) => setReqs(e.target.value)}
              placeholder="Paste user stories, acceptance criteria, or technical specs..."
              className="w-full h-80 px-8 py-8 rounded-3xl border border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none text-base font-medium transition-all resize-none"
            />
          </div>
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40 space-y-6">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-3">
              <ShieldCheck size={18} className="text-emerald-500" /> Test Inventory
            </h3>
            <textarea
              value={tests}
              onChange={(e) => setTests(e.target.value)}
              placeholder="List your existing automated and manual test cases..."
              className="w-full h-80 px-8 py-8 rounded-3xl border border-slate-100 bg-slate-50/50 focus:bg-white focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none text-base font-medium transition-all resize-none"
            />
            <button
              onClick={handleAnalyze}
              disabled={loading || !reqs}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-4 transition-all shadow-2xl shadow-indigo-600/20 active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <Activity size={24} />}
              {loading ? 'Analyzing Alignment...' : 'Execute Gap Analysis'}
            </button>
          </div>
        </div>

        <div className="space-y-6 overflow-y-auto max-h-[1200px] custom-scrollbar pr-2">
          {gaps.length > 0 ? (
            gaps.map((gap, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group animate-in slide-in-from-right-8" style={{ animationDelay: `${i * 100}ms` }}>
                <div className={`px-8 py-4 border-b flex justify-between items-center ${
                  gap.gapSeverity === 'High' ? 'bg-rose-50/50 border-rose-100' : 
                  gap.gapSeverity === 'Medium' ? 'bg-amber-50/50 border-amber-100' : 'bg-slate-50/50 border-slate-100'
                }`}>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{gap.requirementId}</span>
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                    gap.gapSeverity === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {gap.gapSeverity} Exposure
                  </span>
                </div>
                <div className="p-10 space-y-8">
                  <h4 className="text-2xl font-black text-slate-800 group-hover:text-indigo-600 transition-colors">{gap.requirementTitle}</h4>
                  
                  <div className="grid grid-cols-1 gap-8">
                    <div className="space-y-4">
                      <p className="text-[10px] font-black text-rose-400 uppercase tracking-[0.2em]">Uncovered Scenarios</p>
                      <ul className="space-y-3">
                        {gap.missingScenarios.map((s, idx) => (
                          <li key={idx} className="text-base text-slate-600 font-bold flex gap-4 leading-relaxed">
                            <AlertCircle size={18} className="text-rose-400 shrink-0 mt-0.5" /> {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-8 bg-emerald-50/30 rounded-3xl border border-emerald-100/30">
                      <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-4">Remediation Roadmap</p>
                      <ul className="space-y-3">
                        {gap.suggestedAutomations.map((a, idx) => (
                          <li key={idx} className="text-base text-emerald-900 font-black flex gap-4 leading-relaxed">
                            <ChevronRight size={18} className="text-emerald-400 shrink-0 mt-0.5" /> {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-20 opacity-40">
              <Activity size={80} className="text-slate-200 mb-8" />
              <h3 className="text-2xl font-black text-slate-800 mb-2">Exposure Mapping</h3>
              <p className="max-w-xs text-base font-bold leading-relaxed">Cross-validate requirements to find gaps where features are not being verified by any tests.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoverageView;
