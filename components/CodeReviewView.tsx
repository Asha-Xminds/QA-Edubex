
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { CodeReviewResult } from '../types';
// Fixed: Added missing 'Activity' icon to imports
import { Loader2, ShieldCheck, AlertTriangle, Zap, CheckCircle2, Code2, Copy, Check, Activity } from 'lucide-react';

const CodeReviewView: React.FC = () => {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<CodeReviewResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleReview = async () => {
    if (!code) return;
    setLoading(true);
    try {
      const review = await geminiService.reviewCode(code);
      setResult(review);
    } catch (error) {
      console.error(error);
      alert("Review failed. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const copyResults = () => {
    if (!result) return;
    const text = JSON.stringify(result, null, 2);
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-500';
    if (score >= 50) return 'text-amber-500';
    return 'text-rose-500';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Static Logic Audit</h2>
          <p className="text-slate-500 text-lg mt-1 font-medium">Deep analysis for security, complexity, and architectural integrity.</p>
        </div>
        {result && (
          <button 
            onClick={copyResults}
            className="px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm"
          >
            {copied ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
            {copied ? 'Copied Audit' : 'Export Audit'}
          </button>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl shadow-slate-900/20 border border-slate-800 flex flex-col h-[650px]">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              </div>
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest font-mono">Source Workspace</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste code for auditing..."
              className="flex-1 w-full bg-slate-900 text-indigo-300 font-mono text-sm resize-none focus:outline-none placeholder:text-slate-800 selection:bg-indigo-500/20 leading-relaxed"
            />
            <button
              onClick={handleReview}
              disabled={loading || !code}
              className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-black py-5 rounded-[1.5rem] transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 active:scale-95"
            >
              {loading ? <Loader2 className="animate-spin" size={24} /> : <Code2 size={24} />}
              {loading ? 'Synthesizing Audit...' : 'Execute Intelligent Review'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          {result ? (
            <div className="h-full flex flex-col space-y-6 animate-in slide-in-from-right-8 duration-700">
              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-[0.03]">
                  <Activity size={120} className="text-indigo-600" />
                </div>
                <div className="flex items-center justify-between mb-10 relative z-10">
                  <div>
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Quality Index</h3>
                    <p className="text-slate-500 font-medium text-sm">Automated scoring based on ISO metrics.</p>
                  </div>
                  <div className={`text-5xl font-black tabular-nums tracking-tighter ${getScoreColor(result.overallScore)}`}>
                    {result.overallScore}<span className="text-xl text-slate-300">/100</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6 relative z-10">
                  <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 group hover:border-indigo-100 transition-colors">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2">Complexity</p>
                    <p className="text-3xl font-black text-slate-800 tabular-nums">{result.complexityScore}</p>
                    <div className="mt-4 w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                       <div className="h-full bg-indigo-500" style={{ width: `${Math.min(100, result.complexityScore * 5)}%` }}></div>
                    </div>
                  </div>
                  <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 group hover:border-emerald-100 transition-colors">
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2">Maintainability</p>
                    <p className="text-3xl font-black text-slate-800 tabular-nums">{result.maintainabilityIndex}%</p>
                    <div className="mt-4 w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                       <div className="h-full bg-emerald-500" style={{ width: `${result.maintainabilityIndex}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 overflow-y-auto max-h-[350px] custom-scrollbar pr-2">
                <ReviewSection icon={<ShieldCheck className="text-emerald-500" />} title="Security Posture" items={result.securityIssues} color="bg-emerald-50/50 border-emerald-100/50" textColor="text-emerald-900" />
                <ReviewSection icon={<Zap className="text-amber-500" />} title="Performance Hotspots" items={result.performanceIssues} color="bg-amber-50/50 border-amber-100/50" textColor="text-amber-900" />
                <ReviewSection icon={<CheckCircle2 className="text-indigo-500" />} title="Clean Code Suggestions" items={result.suggestions} color="bg-indigo-50/50 border-indigo-100/50" textColor="text-indigo-900" />
              </div>
            </div>
          ) : (
            <div className="h-full bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center p-16 text-center text-slate-300 min-h-[650px]">
              <div className="p-8 bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 mb-8">
                <ShieldCheck size={64} className="opacity-20 text-slate-400" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 mb-2">Audit Engine Idle</h3>
              <p className="max-w-xs text-base font-medium leading-relaxed opacity-60">Input your source logic for a multi-vector review of security, scalability, and efficiency.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const ReviewSection = ({ icon, title, items, color, textColor }: { icon: any, title: string, items: string[], color: string, textColor: string }) => (
  <div className={`p-6 rounded-3xl border ${color} backdrop-blur-sm`}>
    <div className="flex items-center gap-3 mb-4">
      {icon}
      <h4 className={`font-black text-xs uppercase tracking-[0.15em] ${textColor}`}>{title}</h4>
    </div>
    {items.length > 0 ? (
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className={`text-sm font-semibold flex gap-3 ${textColor} opacity-80 leading-relaxed`}>
            <span className="opacity-40 shrink-0">•</span> {item}
          </li>
        ))}
      </ul>
    ) : (
      <p className="text-sm text-slate-400 italic font-medium">Clear of notable issues in this category.</p>
    )}
  </div>
);

export default CodeReviewView;
