import React from 'react';
import {
    ComposedChart, Line, AreaChart, Area, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend, BarChart, Cell, LineChart,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { TrendingUp, DollarSign, PieChart, Activity } from 'lucide-react';
import StatCard from '../components/StatCard';
import '../components/Dashboard.css';

const ltvData = [
    { channel: 'Organic', ltv: 1450, cac: 240 },
    { channel: 'Paid Search', ltv: 1100, cac: 480 },
    { channel: 'Social Media', ltv: 950, cac: 350 },
    { channel: 'Email', ltv: 1800, cac: 120 },
    { channel: 'Referral', ltv: 1650, cac: 180 },
];

const cohortLtvData = [
    { month: 'M1', Q1: 400, Q2: 380, Q3: 420, Q4: 450 },
    { month: 'M2', Q1: 650, Q2: 600, Q3: 680, Q4: 720 },
    { month: 'M3', Q1: 850, Q2: 780, Q3: 890, Q4: 950 },
    { month: 'M4', Q1: 1050, Q2: 950, Q3: 1100, Q4: 1200 },
    { month: 'M5', Q1: 1240, Q2: 1100, Q3: 1300, Q4: 1450 },
    { month: 'M6', Q1: 1450, Q2: 1250, Q3: 1550, Q4: 1700 },
];

const ltvDistribution = [
    { range: '$0-500', count: 1200 },
    { range: '$500-1k', count: 2100 },
    { range: '$1k-2k', count: 3400 },
    { range: '$2k-5k', count: 1500 },
    { range: '$5k+', count: 450 },
];

const ltvByCategory = [
    { category: 'Electronics', ltv: 2100, color: '#3b82f6' },
    { category: 'Fashion', ltv: 1400, color: '#8b5cf6' },
    { category: 'Home', ltv: 1200, color: '#10b981' },
    { category: 'Beauty', ltv: 1100, color: '#f59e0b' },
];

const predictionAccuracyData = [
    { month: 'Jan', actual: 1150, predicted: 1100 },
    { month: 'Feb', actual: 1180, predicted: 1190 },
    { month: 'Mar', actual: 1220, predicted: 1210 },
    { month: 'Apr', actual: 1240, predicted: 1250 },
    { month: 'May', actual: 1280, predicted: 1270 },
    { month: 'Jun', actual: 1320, predicted: 1315 },
];

const segmentLtvData = [
    { subject: 'High Value', A: 4500, B: 4800, fullMark: 5000 },
    { subject: 'Loyalists', A: 3200, B: 3500, fullMark: 5000 },
    { subject: 'At Risk', A: 1200, B: 1500, fullMark: 5000 },
    { subject: 'New Users', A: 800, B: 1200, fullMark: 5000 },
    { subject: 'Dormant', A: 600, B: 800, fullMark: 5000 },
];

const LifetimeValuePage = () => {
    return (
        <div className="dashboard-layout animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1>Customer Lifetime Value</h1>
                    <p className="text-muted">Predictive value vs Acquisition costs</p>
                </div>
            </div>

            <div className="grid grid-cols-4 mb-6">
                <StatCard
                    title="LTV:CAC Ratio"
                    value="4.8x"
                    trend="+0.3"
                    isPositive={true}
                    icon={TrendingUp}
                    colorClass="text-green"
                />
                <StatCard
                    title="Avg LTV"
                    value="$1,240"
                    trend="+$120"
                    isPositive={true}
                    icon={DollarSign}
                    colorClass="text-blue"
                />
                <StatCard
                    title="Payback Period"
                    value="4.2 Mo"
                    trend="-0.5"
                    isPositive={true}
                    icon={Activity}
                    colorClass="text-purple"
                />
                <StatCard
                    title="Predictive LTV"
                    value="$1.8M"
                    trend="+15%"
                    isPositive={true}
                    icon={PieChart}
                    colorClass="text-orange"
                />
            </div>

            <div className="grid grid-cols-1 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">LTV vs CAC by Acquisition Channel</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <ComposedChart data={ltvData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="channel" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} tickFormatter={(val) => `$${val}`} />
                                <Tooltip
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Legend verticalAlign="top" height={36} />
                                <Bar dataKey="cac" name="Acquisition Cost (CAC)" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={40} />
                                <Line type="monotone" dataKey="ltv" name="Lifetime Value (LTV)" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6, fill: '#3b82f6', strokeWidth: 0 }} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">LTV Distribution</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <BarChart data={ltvDistribution}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Avg LTV by Category</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <BarChart data={ltvByCategory} layout="vertical" margin={{ left: 40, right: 40 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="category"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-muted)', fontSize: 13 }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Bar dataKey="ltv" radius={[0, 4, 4, 0]} barSize={30}>
                                    {ltvByCategory.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Predicted vs Actual LTV</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <LineChart data={predictionAccuracyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} tickFormatter={(val) => `$${val}`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Line type="monotone" dataKey="actual" name="Actual LTV" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="predicted" name="Predicted LTV" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Avg LTV by Customer Segment</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={segmentLtvData}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 5000]} tick={false} axisLine={false} />
                                <Radar name="Current Period" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                                <Radar name="Predicted (12mo)" dataKey="B" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                                <Legend />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">LTV Growth by Quarterly Cohorts</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <AreaChart data={cohortLtvData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorQ4" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} tickFormatter={(val) => `$${val}`} />
                                <Tooltip
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Legend verticalAlign="top" height={36} />
                                <Area type="monotone" dataKey="Q4" stroke="#3b82f6" fillOpacity={1} fill="url(#colorQ4)" strokeWidth={3} />
                                <Area type="monotone" dataKey="Q3" stroke="#8b5cf6" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                                <Area type="monotone" dataKey="Q2" stroke="#10b981" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                                <Area type="monotone" dataKey="Q1" stroke="#f59e0b" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LifetimeValuePage;
