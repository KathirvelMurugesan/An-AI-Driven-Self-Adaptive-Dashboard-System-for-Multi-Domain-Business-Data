import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    ShoppingBag,
    RefreshCw,
    TrendingUp,
    Gift,
    Settings,
    LogOut
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/customer/overview' },
    { icon: Users, label: 'Segments', path: '/customer/segments' },
    { icon: RefreshCw, label: 'Retention', path: '/customer/retention' },
    { icon: TrendingUp, label: 'Lifetime Value', path: '/customer/lifetime-value' },
    { icon: ShoppingBag, label: 'Product Affinity', path: '/customer/product-affinity' },
    { icon: Gift, label: 'AI Offers', isAi: true, path: '/customer/ai-offers' },
];

const Sidebar = () => {
    const navigate = useNavigate();
    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon"></div>
                <span className="logo-text text-gradient uppercase" style={{ fontSize: '1.2rem', fontWeight: '800' }}>KK Enterprise</span>
            </div>

            <nav className="sidebar-nav">
                {navItems.map((item, index) => (
                    <NavLink
                        to={item.path}
                        key={index}
                        className={({ isActive }) =>
                            `nav-item ${isActive || (item.path === '/' && window.location.pathname === '/overview') ? 'active' : ''}`
                        }
                    >
                        <item.icon className="nav-icon" size={20} />
                        <span className="nav-label">{item.label}</span>
                        {item.isAi && <span className="ai-badge">AI ✨</span>}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div onClick={() => navigate('/dashboard')} className="nav-item" style={{ cursor: 'pointer', color: '#f87171' }}>
                    <LayoutDashboard className="nav-icon" size={20} />
                    <span className="nav-label">Exit to Dashboard</span>
                </div>
                <a href="#" className="nav-item">
                    <Settings className="nav-icon" size={20} />
                    <span className="nav-label">Settings</span>
                </a>
                <a href="#" className="nav-item">
                    <LogOut className="nav-icon" size={20} />
                    <span className="nav-label">Logout</span>
                </a>
            </div>
        </div>
    );
};

export default Sidebar;
