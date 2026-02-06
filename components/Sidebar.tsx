
import React from 'react';
import { QAFeature } from '../types';
import { 
  LayoutDashboard, 
  FileCode, 
  ClipboardList, 
  Bug, 
  Wrench, 
  Code2, 
  Sparkles, 
  Activity, 
  Zap, 
  MessageSquare,
  ShieldAlert,
  ClipboardPaste
} from 'lucide-react';

interface SidebarProps {
  activeFeature: QAFeature;
  onFeatureSelect: (feature: QAFeature) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeFeature, onFeatureSelect }) => {
  const menuItems = [
    { id: QAFeature.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: QAFeature.NL_TO_SCRIPT, label: 'NL to Script', icon: FileCode },
    { id: QAFeature.TEST_CASES, label: 'Test Case Gen', icon: ClipboardList },
    { id: QAFeature.BUG_ANALYZER, label: 'Bug Analyzer', icon: Bug },
    { id: QAFeature.BUG_REPORTER, label: 'Incident Reporter', icon: ClipboardPaste },
    { id: QAFeature.SELF_HEALING, label: 'Self Healing', icon: Wrench },
    { id: QAFeature.CODE_REVIEW, label: 'Code Review', icon: Code2 },
    { id: QAFeature.PREDICTIVE, label: 'Predictive', icon: Sparkles },
    { id: QAFeature.COVERAGE, label: 'Coverage Gaps', icon: ShieldAlert },
    { id: QAFeature.PERFORMANCE, label: 'Perf Optimizer', icon: Zap },
    { id: QAFeature.ASSISTANT, label: 'QA Assistant', icon: MessageSquare },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-400 h-screen sticky top-0 flex flex-col border-r border-slate-800 shrink-0 z-50">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
            <Activity size={24} />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">QA-Nexus</h1>
            <p className="text-[10px] font-bold text-slate-500 tracking-widest uppercase">Intelligent QA</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = activeFeature === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onFeatureSelect(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                  : 'hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <item.icon size={18} className={`${isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-400'} transition-colors`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800/40 rounded-2xl p-4 border border-slate-700/50">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">AI Node Status</span>
          </div>
          <p className="text-xs text-slate-300 font-medium truncate">gemini-3-pro-preview</p>
          <div className="mt-3 w-full bg-slate-700 h-1 rounded-full overflow-hidden">
            <div className="bg-indigo-500 h-full w-3/4 rounded-full"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
