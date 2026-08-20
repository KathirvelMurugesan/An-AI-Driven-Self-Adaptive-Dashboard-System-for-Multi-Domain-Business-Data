import React from 'react';
import { NavLink } from 'react-router-dom';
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
    { icon: LayoutDashboard, label: 'Overview', path: '/' },
    { icon: Users, label: 'Segments', path: '/segments' },
    { icon: RefreshCw, label: 'Retention', path: '/retention' },
    { icon: TrendingUp, label: 'Lifetime Value', path: '/lifetime-value' },
    { icon: ShoppingBag, label: 'Product Affinity', path: '/product-affinity' },
    { icon: Gift, label: 'AI Offers', isAi: true, path: '/ai-offers' },
];

const Sidebar = () => {
    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon"></div>
                <span className="logo-text text-gradient">InsightPro</span>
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
