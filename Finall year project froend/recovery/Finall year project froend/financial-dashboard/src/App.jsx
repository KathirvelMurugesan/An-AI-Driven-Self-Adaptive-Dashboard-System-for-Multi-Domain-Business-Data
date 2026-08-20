import React, { useState } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  PieChart,
  BarChart3,
  Wallet,
  Receipt,
  ArrowUpRight,
  ArrowDownLeft,
  Settings,
  Bell,
  Search,
  Zap
} from 'lucide-react';
import Dashboard from './components/Dashboard';

const App = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="layout-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem', padding: '0 0.5rem' }}>
          <div style={{
            background: 'var(--primary)',
            padding: '0.5rem',
            borderRadius: '10px',
            boxShadow: '0 0 15px var(--primary-glow)'
          }}>
            <Zap size={24} color="white" fill="white" />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Fin<span style={{ color: 'var(--primary)' }}>Nexus</span>
          </h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} />
          <NavItem icon={<TrendingUp size={20} />} label="Cashflow" active={activeTab === 'Cashflow'} onClick={() => setActiveTab('Cashflow')} />
          <NavItem icon={<BarChart3 size={20} />} label="Revenue & Exp" active={activeTab === 'Revenue & Exp'} onClick={() => setActiveTab('Revenue & Exp')} />
          <NavItem icon={<PieChart size={20} />} label="P&L Reports" active={activeTab === 'P&L Reports'} onClick={() => setActiveTab('P&L Reports')} />
          <NavItem icon={<Wallet size={20} />} label="Forecasting" active={activeTab === 'Forecasting'} onClick={() => setActiveTab('Forecasting')} />
          <NavItem icon={<ArrowDownLeft size={20} />} label="Accounts Pay" active={activeTab === 'Accounts Pay'} onClick={() => setActiveTab('Accounts Pay')} />
          <NavItem icon={<ArrowUpRight size={20} />} label="Accounts Rec" active={activeTab === 'Accounts Rec'} onClick={() => setActiveTab('Accounts Rec')} />
        </nav>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <NavItem icon={<Settings size={20} />} label="Settings" />
          <div style={{
            padding: '1rem',
            marginTop: '1rem',
            background: 'rgba(139, 92, 246, 0.1)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(139, 92, 246, 0.2)'
          }}>
            <p style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.25rem' }}>PRO PLAN</p>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Get AI-powered deep insights</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem'
        }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Financial Executive Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Welcome back, Katherine. Here's what's happening today.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ position: 'relative' }}>
              <Search className="search-icon" size={18} style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-secondary)'
              }} />
              <input
                type="text"
                placeholder="Search analytics..."
                style={{
                  background: 'var(--bg-sidebar)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem 1rem 0.75rem 2.5rem',
                  color: 'white',
                  width: '300px'
                }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <Bell size={24} style={{ color: 'var(--text-secondary)', cursor: 'pointer' }} />
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                background: 'var(--danger)',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                border: '2px solid var(--bg-main)'
              }}></span>
            </div>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(45deg, var(--primary), var(--secondary))'
            }}></div>
          </div>
        </header>

        <Dashboard activeTab={activeTab} />
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <div onClick={onClick} style={{
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '0.875rem 1rem',
    borderRadius: 'var(--radius-md)',
    cursor: 'pointer',
    background: active ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
    color: active ? 'var(--primary)' : 'var(--text-secondary)',
    fontWeight: active ? 600 : 400,
    transition: 'var(--transition-smooth)'
  }}
    className="nav-item-hover"
  >
    {icon}
    <span style={{ fontSize: '0.95rem' }}>{label}</span>
  </div>
);

export default App;
