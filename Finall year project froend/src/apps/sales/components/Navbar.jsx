import React from 'react';
import { Search, Bell, User, Calendar, Menu } from 'lucide-react';

const Navbar = ({ activeTabLabel }) => {
    return (
        <div className="navbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{activeTabLabel}</h1>

                <div className="search-container">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search data, reports, or AI insights..."
                        className="search-input"
                    />
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <button className="nav-icon-btn">
                    <Calendar size={20} />
                    <span className="nav-date-text">March 2026</span>
                </button>

                <div style={{ position: 'relative' }}>
                    <button className="nav-icon-btn">
                        <Bell size={20} />
                        <span className="notification-badge"></span>
                    </button>
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    paddingLeft: '1rem',
                    borderLeft: '1px solid var(--border-subtle)'
                }}>
                    <div style={{ textAlign: 'right', display: 'none', md: 'block' }}>
                        <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>Karthik S</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Admin Role</p>
                    </div>
                    <div className="avatar">
                        <User size={20} color="white" />
                    </div>
                </div>
            </div>

            <style>{`
        .search-container {
          position: relative;
          display: flex;
          align-items: center;
          background: var(--glass-bg);
          border: 1px solid var(--border-subtle);
          border-radius: var(--radius-md);
          padding: 0 1rem;
          width: 320px;
          height: 40px;
          transition: var(--transition-smooth);
        }
        .search-container:focus-within {
          border-color: var(--accent-primary);
          width: 400px;
          background: rgba(255, 255, 255, 0.05);
        }
        .search-icon {
          color: var(--text-muted);
          margin-right: 0.75rem;
        }
        .search-input {
          background: transparent;
          border: none;
          color: var(--text-primary);
          font-size: 0.875rem;
          width: 100%;
          outline: none;
        }
        .nav-icon-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: var(--transition-smooth);
        }
        .nav-icon-btn:hover {
          color: var(--text-primary);
        }
        .nav-date-text {
          font-size: 0.875rem;
          font-weight: 500;
        }
        .notification-badge {
          position: absolute;
          top: -2px;
          right: -2px;
          width: 8px;
          height: 8px;
          background: var(--accent-tertiary);
          border-radius: 50%;
          border: 2px solid var(--bg-navbar);
        }
        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4f46e5, #ec4899);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.2);
        }
        @media (max-width: 768px) {
          .nav-date-text, .search-container { display: none; }
        }
      `}</style>
        </div>
    );
};

export default Navbar;
