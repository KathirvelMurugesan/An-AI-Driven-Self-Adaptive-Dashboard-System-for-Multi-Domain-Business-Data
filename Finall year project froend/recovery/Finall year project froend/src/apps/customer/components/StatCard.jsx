import React from 'react';
import './StatCard.css';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const StatCard = ({ title, value, trend, isPositive, icon: Icon, colorClass, description }) => {
    return (
        <div className="glass-card stat-card relative overflow-hidden" title={description}>
            <div className={`card-glow ${colorClass}`}></div>
            <div className="flex justify-between items-start mb-4 relative z-10">
                <h3 className="stat-title">{title}</h3>
                <div className={`stat-icon-wrapper ${colorClass}`}>
                    <Icon size={20} />
                </div>
            </div>

            <div className="relative z-10">
                <div className="stat-value">{value}</div>
                <div className="flex items-center gap-2 mt-2">
                    <span className={`trend-badge ${isPositive ? 'trend-up' : 'trend-down'}`}>
                        {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                        {trend}
                    </span>
                    <span className="text-muted text-xs">vs last period</span>
                </div>
            </div>
        </div>
    );
};

export default StatCard;
