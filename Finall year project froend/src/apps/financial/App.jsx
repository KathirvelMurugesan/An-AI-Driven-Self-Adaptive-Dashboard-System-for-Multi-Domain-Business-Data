import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  TrendingUp,
  PieChart,
  BarChart3,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Settings,
  Bell,
  Search,
  Zap,
  Info
} from 'lucide-react';
import Dashboard from './components/Dashboard';

const App = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Overview');

  const navItems = [
    { id: 'Overview', label: 'Overview', icon: <LayoutDashboard size={20} /> },
    { id: 'Cashflow', label: 'Cashflow', icon: <TrendingUp size={20} /> },
    { id: 'Revenue & Exp', label: 'Revenue & Exp', icon: <BarChart3 size={20} /> },
    { id: 'P&L Reports', label: 'P&L Reports', icon: <PieChart size={20} /> },
    { id: 'Forecasting', label: 'Forecasting', icon: <Wallet size={20} /> },
    { id: 'Accounts Pay', label: 'Accounts Pay', icon: <ArrowDownLeft size={20} /> },
    { id: 'Accounts Rec', label: 'Accounts Rec', icon: <ArrowUpRight size={20} /> },
  ];

  return (
    <div className="flex h-full bg-[#0B0F13] text-white font-inter">
      {/* Internal Vertical Sidebar */}
      <aside className="w-[280px] bg-[#0B0F13] border-r border-white/5 flex flex-col p-6 overflow-y-auto">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-indigo-500/20 p-2 rounded-xl border border-indigo-500/30">
            <Zap size={24} className="text-indigo-400" fill="currentColor" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight font-outfit uppercase">
            KK <span className="text-indigo-400">ENTERPRISE</span>
          </h2>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${activeTab === item.id
                ? 'bg-indigo-500/10 text-indigo-400 font-semibold'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
            >
              {item.icon}
              <span className="text-[15px]">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 space-y-2">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-3 px-4 py-3 text-rose-400 hover:text-rose-300 w-full transition-colors font-semibold"
          >
            <LayoutDashboard size={20} />
            <span className="text-[15px]">Exit to Dashboard</span>
          </button>

          <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white w-full transition-colors">
            <Settings size={20} />
            <span className="text-[15px]">Settings</span>
          </button>

          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/5 p-4 rounded-2xl border border-indigo-500/20">
            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-1">PRO PLAN</p>
            <p className="text-xs text-slate-400 leading-relaxed">Get AI-powered deep insights</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="px-10 pt-10 pb-4">
          <div className="flex justify-between items-center gap-8 mb-8">
            <div>
              <h1 className="text-3xl font-bold font-outfit text-white mb-1">Financial Executive Dashboard</h1>
              <p className="text-slate-400 text-sm">Welcome back, Katherine. Here's what's happening today.</p>
            </div>

            <div className="flex items-center gap-6">
              {/* Refined Search Bar */}
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="Search analytics..."
                  className="bg-[#15181E] border border-white/5 rounded-2xl py-2.5 pl-11 pr-5 text-sm text-white w-72 focus:outline-none focus:border-indigo-500/50 transition-all shadow-xl placeholder:text-slate-600"
                />
              </div>

              {/* Notifications */}
              <button className="relative p-2.5 bg-[#15181E] border border-white/5 rounded-2xl text-slate-400 hover:text-white transition-all shadow-xl hover:bg-white/5">
                <Bell size={22} />
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 rounded-full border-[3px] border-[#15181E]"></span>
              </button>

              {/* Profile Avatar */}
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-2xl flex items-center justify-center text-white font-bold cursor-pointer hover:scale-105 transition-all p-[2px]">
                <div className="w-full h-full rounded-[14px] bg-[#0B0F13] flex items-center justify-center overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-tr from-indigo-500/50 to-purple-500/50 flex items-center justify-center">KA</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="flex-1 overflow-y-auto px-10 pb-10 custom-scrollbar">
          <Dashboard activeTab={activeTab} />
        </section>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.03);
          border-radius: 20px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.08);
        }
      `}</style>
    </div>
  );
};

export default App;
