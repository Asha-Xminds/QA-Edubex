
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { TestCase } from '../types';
import { Loader2, Plus, Filter, Download, ListChecks, ArrowUpRight, CheckCircle, Sparkles, Activity } from 'lucide-react';

const TestCaseGen: React.FC = () => {
  const [requirement, setRequirement] = useState('');
  const [count, setCount] = useState(5);
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!requirement) return;
    setLoading(true);
    try {
      const results = await geminiService.generateTestCases(requirement, count);
      setTestCases(results);
    } catch (error) {
      console.error(error);
      alert("Failed to generate test cases.");
    } finally {
      setLoading(false);
    }
  };

  const exportCSV = () => {
    const headers = "ID,Title,Description,Priority,Category,Steps,Expected Results\n";
    const csv = testCases.map(tc => 
      `${tc.id},"${tc.title}","${tc.description}",${tc.priority},${tc.category},"${tc.steps.join(' | ')}","${tc.expectedResults.join(' | ')}"`
    ).join('\n');
    const blob = new Blob([headers + csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `test_cases_${new Date().getTime()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <Activity size={16} className="text-indigo-600" />
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Module: Requirement Synthesis</span>
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Test Suite Forge</h2>
          <p className="text-slate-500 mt-2 text-lg font-medium">Rapidly synthesize high-coverage test cases from detailed feature descriptions.</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3.5 bg-white border border-slate-200 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-all flex items-center gap-3 shadow-sm active:scale-95">
            <Filter size={16} /> Filter Set
          </button>
          <button 
            onClick={exportCSV}
            disabled={testCases.length === 0}
            className="px-6 py-3.5 bg-slate-900 border border-slate-800 rounded-2xl text-xs font-black uppercase tracking-widest text-white hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-all flex items-center gap-3 shadow-xl shadow-slate-200 active:scale-95"
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
      </header>

      {/* Spacious Input Area */}
      <div className="bg-white p-10 md:p-14 rounded-[3rem] border border-slate-200 shadow-2xl shadow-slate-200/40 space-y-10 relative overflow-hidden group">
        <div className="absolute -top-10 -right-10 p-10 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform duration-1000">
          <Sparkles size={250} className="text-indigo-600" />
        </div>
        
        <div className="space-y-6 relative z-10">
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-3 text-xl font-black text-slate-800">
               Feature Specification & Logic
            </label>
            <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 rounded-lg border border-indigo-100">
               <Sparkles size={12} className="text-indigo-600" />
               <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Gemini reasoning enabled</span>
            </div>
          </div>
          <textarea
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            placeholder="Paste your PR description, Jira ticket content, or plain text requirements here. Our AI engine will automatically derive edge cases and complex validation scenarios..."
            className="w-full h-80 px-10 py-10 rounded-[2.5rem] border border-slate-100 bg-slate-50/30 focus:bg-white focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none text-xl transition-all resize-y placeholder:text-slate-300 leading-relaxed font-medium selection:bg-indigo-100"
          />
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 pt-10 border-t border-slate-100 relative z-10">
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex flex-col gap-2">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Scenario Volume</label>
               <div className="flex items-center gap-5 bg-slate-50 px-6 py-4 rounded-2xl border border-slate-100 shadow-inner">
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={count}
                    onChange={(e) => setCount(parseInt(e.target.value))}
                    className="w-40 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <span className="w-10 text-center font-black text-indigo-600 text-2xl tabular-nums">{count}</span>
               </div>
            </div>
            <div className="hidden lg:block h-14 w-px bg-slate-200/50"></div>
            <div className="max-w-xs space-y-1">
               <p className="text-sm text-slate-500 font-bold leading-tight">Requirement Auto-Mapping</p>
               <p className="text-xs text-slate-400 font-medium">Derived scenarios include 100% logic coverage and edge-case discovery.</p>
            </div>
          </div>
          
          <button
            onClick={handleGenerate}
            disabled={loading || !requirement}
            className="w-full lg:w-auto px-16 py-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-black text-xl rounded-3xl flex items-center justify-center gap-4 transition-all shadow-2xl shadow-indigo-600/30 active:scale-[0.97] hover:-translate-y-1"
          >
            {loading ? <Loader2 className="animate-spin" size={28} /> : <Plus size={28} />}
            {loading ? 'Synthesizing...' : 'Build Test Suite'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10">
        {testCases.map((tc, idx) => (
          <div key={tc.id} className="group bg-white border border-slate-200 rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl hover:border-indigo-200 transition-all duration-700 flex flex-col md:flex-row animate-in slide-in-from-bottom-12" style={{ animationDelay: `${idx * 100}ms` }}>
            <div className="w-full md:w-24 bg-slate-50 border-b md:border-b-0 md:border-r border-slate-100 flex items-center justify-center py-8">
              <span className="text-xs font-black text-slate-300 transform -rotate-90 hidden md:block uppercase tracking-[0.4em]">{tc.id}</span>
              <span className="text-xs font-black text-slate-300 md:hidden uppercase tracking-[0.4em]">{tc.id}</span>
            </div>
            <div className="flex-1 p-12 lg:p-14">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
                <div className="space-y-3">
                  <h4 className="text-3xl font-black text-slate-800 group-hover:text-indigo-600 transition-colors leading-tight">{tc.title}</h4>
                  <p className="text-lg text-slate-500 font-medium max-w-4xl leading-relaxed">{tc.description}</p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0 self-start lg:self-center">
                  <span className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest border-2 ${
                    tc.priority === 'Critical' ? 'bg-rose-50 text-rose-600 border-rose-100 shadow-sm shadow-rose-100' : 
                    tc.priority === 'High' ? 'bg-amber-50 text-amber-600 border-amber-100' : 
                    'bg-slate-50 text-slate-500 border-slate-100'
                  }`}>
                    {tc.priority}
                  </span>
                  <span className="px-5 py-2 bg-indigo-50 text-indigo-600 border-2 border-indigo-100 rounded-full text-xs font-black uppercase tracking-widest">
                    {tc.category || 'Logic'}
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-16">
                <div className="space-y-8">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-4">
                    <ListChecks size={20} className="text-indigo-500" /> Procedural Steps
                  </h5>
                  <ol className="space-y-5">
                    {tc.steps.map((step, i) => (
                      <li key={i} className="flex gap-6 text-lg text-slate-600 font-bold leading-relaxed group/step">
                        <span className="text-indigo-200 font-black tabular-nums shrink-0 mt-0.5 group-hover/step:text-indigo-600 transition-colors">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="bg-slate-50/50 rounded-[2.5rem] p-10 lg:p-12 border border-slate-100/50 hover:bg-emerald-50/30 transition-all duration-700">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 flex items-center gap-4">
                    <CheckCircle size={20} className="text-emerald-500" /> Success Oracles
                  </h5>
                  <ul className="space-y-5">
                    {tc.expectedResults.map((res, i) => (
                      <li key={i} className="flex gap-5 text-lg text-emerald-950 font-black leading-relaxed">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0 mt-3 shadow-lg shadow-emerald-400/50"></div>
                        {res}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="p-8 bg-slate-50/30 border-t border-slate-100 md:border-t-0 flex md:flex-col justify-center items-center gap-6">
              <button className="p-4 rounded-3xl bg-white border border-slate-200 text-slate-300 hover:text-indigo-600 hover:border-indigo-200 transition-all shadow-sm active:scale-90 group/btn">
                <ArrowUpRight size={28} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        ))}

        {testCases.length === 0 && !loading && (
          <div className="py-40 flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4">
            <div className="w-40 h-40 bg-slate-50 rounded-[4rem] flex items-center justify-center mb-10 border border-slate-100 shadow-inner group">
              <ListChecks size={72} className="text-slate-200 group-hover:scale-110 transition-transform duration-500" />
            </div>
            <h3 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Forge Ready</h3>
            <p className="max-w-lg text-slate-400 font-bold text-xl leading-relaxed">Describe your feature ecosystem above. Our neural architect will synthesize professional test coverage instantly.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TestCaseGen;
