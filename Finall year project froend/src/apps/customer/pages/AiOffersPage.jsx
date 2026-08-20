import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Cell, AreaChart, Area, Legend
} from 'recharts';
import { Gift, Sparkles, TrendingUp, MousePointer2 } from 'lucide-react';
import StatCard from '../components/StatCard';
import AiOffers from '../components/AiOffers';
import '../components/Dashboard.css';

const conversionData = [
    { segment: 'High Value', conv: 14.5, color: '#3b82f6' },
    { segment: 'At Risk', conv: 8.2, color: '#f59e0b' },
    { segment: 'New Users', conv: 22.4, color: '#10b981' },
    { segment: 'Dormant', conv: 5.8, color: '#ef4444' },
    { segment: 'Loyalists', conv: 18.2, color: '#8b5cf6' },
];

const incrementalRevenueData = [
    { week: 'W1', baseline: 42000, aiBoost: 8001 },
    { week: 'W2', baseline: 45000, aiBoost: 12000 },
    { week: 'W3', baseline: 41000, aiBoost: 15000 },
    { week: 'W4', baseline: 48001, aiBoost: 18400 },
];

const offerPerformance = [
    { type: 'Percentage %', conversion: 18, revenue: 45000 },
    { type: 'Fixed Amount', conversion: 12, revenue: 32000 },
    { type: 'BOGO', conversion: 25, revenue: 58001 },
    { type: 'Free Shipping', conversion: 15, revenue: 28001 },
];

const AiOffersPage = () => {
    return (
        <div className="dashboard-layout animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="flex items-center gap-2">AI Generated Offers <span className="badge ai-badge-sm mt-2">✨ Active</span></h1>
                    <p className="text-muted">Automated promotional insights and performance</p>
                </div>
                <button className="primary-btn flex items-center gap-2">
                    <Sparkles size={18} />
                    Generate New Batch
                </button>
            </div>

            <div className="grid grid-cols-4 mb-6">
                <StatCard
                    title="Offer Revenue"
                    value="$128.4K"
                    trend="+22%"
                    isPositive={true}
                    icon={TrendingUp}
                    colorClass="text-green"
                />
                <StatCard
                    title="Avg Conversion"
                    value="15.8%"
                    trend="+3.2%"
                    isPositive={true}
                    icon={MousePointer2}
                    colorClass="text-purple"
                />
                <StatCard
                    title="Active Offers"
                    value="42"
                    trend="+8"
                    isPositive={true}
                    icon={Gift}
                    colorClass="text-blue"
                />
                <StatCard
                    title="AI Efficiency"
                    value="94%"
                    trend="+2%"
                    isPositive={true}
                    icon={Sparkles}
                    colorClass="text-orange"
                />
            </div>

            <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="glass-card col-span-2">
                    <h2 className="mb-6">Conversion Rate by Segment (%)</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <BarChart data={conversionData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="segment" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Bar dataKey="conv" radius={[4, 4, 0, 0]} barSize={50}>
                                    {conversionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card flex flex-col" style={{ background: 'linear-gradient(145deg, rgba(19, 25, 37, 0.9), rgba(19, 25, 37, 0.7))', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
                    <h2 className="mb-4">Active AI Promotions</h2>
                    <div className="flex-1 overflow-y-auto pr-2 custom-scroll">
                        <AiOffers />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Incremental Revenue by AI (Weekly)</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <AreaChart data={incrementalRevenueData}>
                                <defs>
                                    <linearGradient id="colorBoost" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Area type="monotone" dataKey="baseline" name="Baseline Revenue" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
                                <Area type="monotone" dataKey="aiBoost" name="AI Uplift" stroke="#8b5cf6" fill="url(#colorBoost)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Offer Performance by Type</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <BarChart data={offerPerformance} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="type" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Bar dataKey="conversion" name="Conv Rate %" fill="#10b981" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="revenue" name="Rev ($)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AiOffersPage;
