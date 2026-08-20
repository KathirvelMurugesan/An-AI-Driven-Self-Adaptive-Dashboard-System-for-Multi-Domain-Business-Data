import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="header-search">
                <Search size={20} className="search-icon text-muted" />
                <input
                    type="text"
                    placeholder="Search segments, metrics, or insights..."
                    className="search-input"
                />
            </div>

            <div className="header-actions">
                <button className="icon-btn relative">
                    <Bell size={20} />
                    <span className="badge notification"></span>
                </button>

                <div className="user-profile">
                    <img
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                        alt="User profile"
                        className="avatar"
                    />
                    <div className="user-info">
                        <span className="user-name">Alex Morgan</span>
                        <span className="user-role">Data Analyst</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
