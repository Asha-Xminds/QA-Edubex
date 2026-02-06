
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Clock, Shield, Zap, Target, Activity } from 'lucide-react';

const mockData = [
  { name: 'Mon', tests: 145, coverage: 78, bugs: 2 },
  { name: 'Tue', tests: 152, coverage: 79, bugs: 5 },
  { name: 'Wed', tests: 138, coverage: 82, bugs: 1 },
  { name: 'Thu', tests: 165, coverage: 81, bugs: 3 },
  { name: 'Fri', tests: 148, coverage: 84, bugs: 4 },
  { name: 'Sat', tests: 95, coverage: 84, bugs: 0 },
  { name: 'Sun', tests: 110, coverage: 85, bugs: 1 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Executive Control</h2>
          <p className="text-slate-500 font-medium text-lg mt-1">AI-driven quality signals and ecosystem health.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100 text-sm font-bold shadow-sm">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></span>
            Orchestration Active
          </div>
          <button className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all active:scale-95">
            Sync Insights
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatCard title="Total Automations" value="12.4k" change="+12%" icon={Target} color="bg-indigo-50 text-indigo-600 border-indigo-100" />
        <StatCard title="Critical Incidents" value="02" change="-45%" icon={Shield} color="bg-rose-50 text-rose-600 border-rose-100" />
        <StatCard title="Perf Efficiency" value="99.8" change="+0.4" icon={Zap} color="bg-amber-50 text-amber-600 border-amber-100" />
        <StatCard title="Global Coverage" value="88.2%" change="+5.2%" icon={Activity} color="bg-emerald-50 text-emerald-600 border-emerald-100" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">Execution Velocity</h3>
              <p className="text-sm text-slate-400 font-medium">Real-time tracking of test volume and stability.</p>
            </div>
            <div className="px-4 py-1.5 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black uppercase text-slate-400">7-Day Cycle</div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockData}>
                <defs>
                  <linearGradient id="colorTests" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} fontWeight={700} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} fontWeight={700} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="tests" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorTests)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40 flex flex-col">
          <h3 className="text-xl font-black text-slate-800 mb-8 tracking-tight">Active Defect Queue</h3>
          <div className="space-y-4 flex-1">
            {[
              { id: 'UX-901', title: 'Slow Asset Pre-fetch', status: 'Warning', color: 'amber' },
              { id: 'SEC-102', title: 'Session Replay Exploit', status: 'Critical', color: 'rose' },
              { id: 'SYS-404', title: 'Cache Invalidation Fail', status: 'Notice', color: 'indigo' },
              { id: 'NET-202', title: 'WebSocket Timeout', status: 'Notice', color: 'indigo' },
            ].map((bug) => (
              <div key={bug.id} className="group flex items-center justify-between p-5 bg-slate-50/50 rounded-3xl border border-slate-100 hover:bg-white hover:border-indigo-100 hover:shadow-lg transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full bg-${bug.color}-500 shadow-[0_0_12px] shadow-${bug.color}-400/50`}></div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 tracking-tighter mb-0.5">{bug.id}</p>
                    <p className="text-sm font-bold text-slate-700 group-hover:text-indigo-600 transition-colors">{bug.title}</p>
                  </div>
                </div>
                <div className="text-[10px] font-black text-slate-300 uppercase">{bug.status}</div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-4 text-xs font-black text-indigo-600 bg-indigo-50/50 border border-indigo-100 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all active:scale-[0.98]">
            ANALYZE FULL REPOSITORY →
          </button>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: any;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon: Icon, color }) => (
  <div className={`bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all group`}>
    <div className="flex justify-between items-start mb-8">
      <div className={`p-4 rounded-2xl border ${color} group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1.5 text-xs font-black px-3 py-1.5 rounded-full ${
        change.startsWith('+') ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
      }`}>
        {change.startsWith('+') ? <TrendingUp size={14} /> : <Clock size={14} />}
        {change}
      </div>
    </div>
    <p className="text-slate-400 text-xs font-black uppercase tracking-widest mb-2">{title}</p>
    <p className="text-4xl font-black text-slate-900 tracking-tighter">{value}</p>
  </div>
);

export default Dashboard;
