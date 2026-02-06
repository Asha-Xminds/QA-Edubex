
import React, { useState } from 'react';
import { QAFeature } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import NLToScript from './components/NLToScript';
import TestCaseGen from './components/TestCaseGen';
import CodeReviewView from './components/CodeReviewView';
import BugAnalyzer from './components/BugAnalyzer';
import BugReporter from './components/BugReporter';
import SelfHealing from './components/SelfHealing';
import AIAssistant from './components/AIAssistant';
import PredictiveView from './components/PredictiveView';
import CoverageView from './components/CoverageView';
import PerformanceView from './components/PerformanceView';

const App: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<QAFeature>(QAFeature.DASHBOARD);

  const renderContent = () => {
    switch (activeFeature) {
      case QAFeature.DASHBOARD:
        return <Dashboard />;
      case QAFeature.NL_TO_SCRIPT:
        return <NLToScript />;
      case QAFeature.TEST_CASES:
        return <TestCaseGen />;
      case QAFeature.CODE_REVIEW:
        return <CodeReviewView />;
      case QAFeature.BUG_ANALYZER:
        return <BugAnalyzer />;
      case QAFeature.BUG_REPORTER:
        return <BugReporter />;
      case QAFeature.SELF_HEALING:
        return <SelfHealing />;
      case QAFeature.PREDICTIVE:
        return <PredictiveView />;
      case QAFeature.COVERAGE:
        return <CoverageView />;
      case QAFeature.PERFORMANCE:
        return <PerformanceView />;
      case QAFeature.ASSISTANT:
        return <AIAssistant />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
      <Sidebar activeFeature={activeFeature} onFeatureSelect={setActiveFeature} />
      <main className="flex-1 overflow-y-auto custom-scrollbar relative">
        <div className="min-h-full px-6 py-10 lg:px-16 lg:py-16 max-w-[1800px] mx-auto">
          {renderContent()}
        </div>
        <footer className="py-12 px-16 border-t border-slate-200 text-center bg-white/30 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
             <div className="flex gap-8 mb-4">
               <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Compliance: ISO 27001</span>
               <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">Audit Level: Tier-1</span>
               <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">AI Engine: Gemini Pro 3.0</span>
             </div>
             <p className="text-xs font-black text-slate-400 uppercase tracking-[0.5em]">QA-Nexus AI Architecture • Engineered for Enterprise Quality</p>
          </div>
        </footer>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 20px;
          border: 2px solid #f8fafc;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
        /* Fix for scroll behavior on cards */
        .overflow-y-auto {
          scrollbar-gutter: stable;
        }
      `}</style>
    </div>
  );
};

export default App;
