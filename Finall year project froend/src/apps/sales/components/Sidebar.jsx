import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Map,
  Package,
  TrendingUp,
  Share2,
  Percent,
  RotateCcw,
  BrainCircuit,
  Settings,
  HelpCircle
} from 'lucide-react';

const navItems = [
  { id: 'overview', label: 'Sales Overview', icon: LayoutDashboard },
  { id: 'regional', label: 'Regional Performance', icon: Map },
  { id: 'products', label: 'Product Analytics', icon: Package },
  { id: 'trends', label: 'Trends & Forecasting', icon: TrendingUp },
  { id: 'channels', label: 'Channel Breakdown', icon: Share2 },
  { id: 'promotions', label: 'Promotions', icon: Percent },
  { id: 'returns', label: 'Returns & Refunds', icon: RotateCcw },
  { id: 'ai-insights', label: 'AI Sales Boost', icon: BrainCircuit },
];

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navigate = useNavigate();
  return (
    <div className="sidebar">
      <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: '32px',
          height: '32px',
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.3)'
        }}>
          <BrainCircuit size={18} color="white" />
        </div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: '700', letterSpacing: '-0.03em' }}>KK <span style={{ color: 'var(--accent-primary)' }}>ENTERPRISE</span></h2>
      </div>

      <nav style={{ flex: 1 }}>
        <ul style={{ listStyle: 'none' }}>
          {navItems.map((item) => (
            <li key={item.id} style={{ marginBottom: '0.5rem' }}>
              <button
                onClick={() => setActiveTab(item.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  border: 'none',
                  background: activeTab === item.id ? 'var(--glass-bg)' : 'transparent',
                  color: activeTab === item.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)',
                  fontSize: '0.925rem',
                  fontWeight: activeTab === item.id ? '600' : '400',
                  textAlign: 'left'
                }}
              >
                <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1.5rem', marginTop: 'auto' }}>
        <button onClick={() => navigate('/dashboard')} className="sidebar-footer-btn" style={{ color: '#ef4444' }}>
          <LayoutDashboard size={20} />
          Exit to Dashboard
        </button>
        <button className="sidebar-footer-btn">
          <Settings size={20} />
          Settings
        </button>
        <button className="sidebar-footer-btn">
          <HelpCircle size={20} />
          Support
        </button>
      </div>

      <style>{`
        .sidebar-footer-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          background: transparent;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          font-size: 0.925rem;
          transition: var(--transition-smooth);
        }
        .sidebar-footer-btn:hover {
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};

export default Sidebar;
