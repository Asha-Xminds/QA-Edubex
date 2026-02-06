
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { PerformanceInsight } from '../types';
import { Loader2, Zap, BarChart2, CheckCircle, AlertTriangle, TrendingDown, Target, Activity } from 'lucide-react';

const PerformanceView: React.FC = () => {
  const [metrics, setMetrics] = useState('');
  const [insights, setInsights] = useState<PerformanceInsight[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!metrics) return;
    setLoading(true);
    try {
      const result = await geminiService.analyzePerformance(metrics);
      setInsights(result);
    } catch (err) {
      console.error(err);
      alert("Performance analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <Activity size={16} className="text-indigo-600" />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Module: Benchmarking AI</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Performance Audit</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Analyze system snapshots to identify regressions, leaks, and scalability bottlenecks.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40 space-y-8 sticky top-12">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-3">
              <BarChart2 size={20} className="text-indigo-500" /> Telemetry Stream
            </h3>
            <textarea
              value={metrics}
              onChange={(e) => setMetrics(e.target.value)}
              placeholder="Paste load test logs, response time JSON, or system resource metrics..."
              className="w-full h-96 p-8 font-mono text-xs bg-slate-900 text-indigo-300 rounded-[2rem] border-none focus:ring-8 focus:ring-indigo-500/10 outline-none resize-none overflow-y-auto"
            />
            <button
              onClick={handleAnalyze}
              disabled={loading || !metrics}
              className="w-full bg-slate-900 text-white font-black py-6 rounded-[1.5rem] flex items-center justify-center gap-4 hover:bg-slate-800 transition-all shadow-2xl active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <Zap size={24} />}
              {loading ? 'Analyzing Latency...' : 'Run Optimization Audit'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          {insights.length > 0 ? (
            insights.map((item, i) => (
              <div key={i} className="bg-white border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-100 transition-all duration-700 animate-in slide-in-from-bottom-8" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="px-10 py-6 flex justify-between items-center border-b border-slate-50 bg-slate-50/30">
                  <div className="flex items-center gap-4">
                    {item.status === 'Critical' ? <TrendingDown className="text-rose-500" size={24} /> : <CheckCircle className="text-emerald-500" size={24} />}
                    <h4 className="text-xl font-black text-slate-800">{item.metric}</h4>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${
                    item.status === 'Critical' ? 'bg-rose-100 text-rose-700 shadow-sm shadow-rose-100' : 
                    item.status === 'Warning' ? 'bg-amber-100 text-amber-700 shadow-sm shadow-amber-100' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <div className="p-10 grid grid-cols-1 md:grid-cols-12 gap-10">
                  <div className="md:col-span-4 space-y-4">
                    <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Current</p>
                      <p className="text-2xl font-black text-slate-900 tabular-nums">{item.currentValue}</p>
                    </div>
                    <div className="p-6 bg-indigo-50/30 rounded-3xl border border-indigo-100/30">
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">SLA Target</p>
                      <p className="text-2xl font-black text-indigo-700 tabular-nums">{item.targetValue}</p>
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-8">
                    <div>
                      <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Diagnostic Insight</h5>
                      <p className="text-base text-slate-600 font-bold leading-relaxed">{item.insight}</p>
                    </div>
                    <div className="p-8 bg-emerald-50/30 rounded-[2rem] border border-emerald-100/30 group hover:bg-emerald-50/50 transition-colors">
                      <h5 className="text-[10px] font-black text-emerald-800 uppercase tracking-[0.2em] mb-4 flex items-center gap-3">
                        <Target size={18} /> Remediation Strategy
                      </h5>
                      <p className="text-base text-emerald-950 font-black leading-relaxed">{item.remediation}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full min-h-[700px] bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center p-20 text-center text-slate-300">
              <Zap size={100} className="opacity-10 mb-10" />
              <h3 className="text-3xl font-black text-slate-800 mb-3 tracking-tighter">Latency Audit Idle</h3>
              <p className="max-w-sm text-lg font-bold opacity-60">Supply system performance snapshots or load test outputs to receive a neural benchmark assessment.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PerformanceView;
