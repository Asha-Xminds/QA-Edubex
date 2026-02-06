
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { Loader2, Copy, Check, Download, Terminal, Settings2 } from 'lucide-react';

const NLToScript: React.FC = () => {
  const [requirement, setRequirement] = useState('');
  const [framework, setFramework] = useState('Playwright');
  const [language, setLanguage] = useState('TypeScript');
  const [script, setScript] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!requirement) return;
    setLoading(true);
    try {
      const result = await geminiService.generateTestScript(requirement, framework, language);
      setScript(result.replace(/```[a-z]*\n|```/gi, '').trim());
    } catch (error) {
      console.error(error);
      alert("Failed to generate script. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadScript = () => {
    const blob = new Blob([script], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `automated_test.${language === 'TypeScript' ? 'ts' : language === 'JavaScript' ? 'js' : 'py'}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">NL to Automation</h2>
          <p className="text-slate-500 mt-1">Convert descriptive requirements into high-quality test scripts.</p>
        </div>
        <div className="flex gap-2">
           <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold border border-indigo-100 flex items-center gap-1.5">
             <Settings2 size={12} /> Pro Reasoning Enabled
           </span>
        </div>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50 space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2.5">User Story / Acceptance Criteria</label>
              <textarea
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                placeholder="As a logged-in user, I want to add a product to my cart and verify the total price updates correctly. Please include edge cases for inventory limits..."
                className="w-full h-64 px-4 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all resize-none text-sm placeholder:text-slate-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Framework</label>
                <select
                  value={framework}
                  onChange={(e) => setFramework(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500"
                >
                  <option>Playwright</option>
                  <option>Cypress</option>
                  <option>Selenium</option>
                  <option>Jest</option>
                  <option>Pytest</option>
                  <option>Appium</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 font-medium text-slate-700 focus:ring-2 focus:ring-indigo-500"
                >
                  <option>TypeScript</option>
                  <option>JavaScript</option>
                  <option>Python</option>
                  <option>Java</option>
                  <option>C#</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading || !requirement}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Terminal size={20} />}
              {loading ? 'Synthesizing Script...' : 'Generate Automation Script'}
            </button>
          </div>
        </div>

        <div className="xl:col-span-7">
          {script ? (
            <div className="bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full min-h-[500px] border border-slate-800">
              <div className="px-6 py-4 bg-slate-800/50 flex justify-between items-center border-b border-slate-700/50">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5 mr-3">
                    <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                  <span className="text-xs font-bold text-slate-400 font-mono tracking-tight">automated_test.ts</span>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={copyToClipboard}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-bold"
                  >
                    {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button 
                    onClick={downloadScript}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-bold"
                  >
                    <Download size={14} />
                    Download
                  </button>
                </div>
              </div>
              <div className="flex-1 p-8 overflow-auto custom-scrollbar">
                <pre className="font-mono text-sm leading-relaxed text-indigo-200">
                  <code>{script}</code>
                </pre>
              </div>
            </div>
          ) : (
            <div className="h-full bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-center text-slate-400 min-h-[500px]">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
                <Terminal size={32} className="text-slate-300" />
              </div>
              <h3 className="text-slate-600 font-bold text-lg">Ready for Input</h3>
              <p className="max-w-xs text-sm mt-2 font-medium">Your generated test scripts will appear here with professional syntax highlighting and proper structure.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NLToScript;
