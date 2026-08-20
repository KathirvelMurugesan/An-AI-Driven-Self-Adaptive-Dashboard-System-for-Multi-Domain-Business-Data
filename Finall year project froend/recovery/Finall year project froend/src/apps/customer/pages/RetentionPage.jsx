import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend, BarChart, Bar, LineChart, Line
} from 'recharts';
import { RefreshCw, UserMinus, ShieldCheck, Zap, Repeat, Clock } from 'lucide-react';
import StatCard from '../components/StatCard';
import '../components/Dashboard.css';

const retentionTrend = [
    { month: 'Jan', rate: 82 },
    { month: 'Feb', rate: 84 },
    { month: 'Mar', rate: 83 },
    { month: 'Apr', rate: 86 },
    { month: 'May', rate: 88 },
    { month: 'Jun', rate: 87 },
    { month: 'Jul', rate: 91 },
];

const cohortData = [
    { cohort: 'Jan 2024', size: '1,200', m1: '100%', m2: '82%', m3: '74%', m4: '68%', m5: '62%' },
    { cohort: 'Feb 2024', size: '1,450', m1: '100%', m2: '85%', m3: '78%', m4: '71%', m5: '-' },
    { cohort: 'Mar 2024', size: '1,100', m1: '100%', m2: '81%', m3: '75%', m4: '-', m5: '-' },
    { cohort: 'Apr 2024', size: '1,680', m1: '100%', m2: '88%', m3: '-', m4: '-', m5: '-' },
];

const churnReasonData = [
    { name: 'Pricing', value: 35, color: '#ef4444' },
    { name: 'Product Fit', value: 25, color: '#3b82f6' },
    { name: 'Alternatives', value: 20, color: '#f59e0b' },
    { name: 'User Experience', value: 15, color: '#10b981' },
    { name: 'Others', value: 5, color: '#8b5cf6' },
];

const churnBySegmentData = [
    { segment: 'High Value', churn: 2.1 },
    { segment: 'Loyalists', churn: 1.5 },
    { segment: 'At Risk', churn: 12.4 },
    { segment: 'New Users', churn: 8.2 },
    { segment: 'Dormant', churn: 25.6 },
];

const winBackTrendData = [
    { month: 'Jan', success: 8.5 },
    { month: 'Feb', success: 9.2 },
    { month: 'Mar', success: 10.8 },
    { month: 'Apr', success: 12.1 },
    { month: 'May', success: 11.5 },
    { month: 'Jun', success: 13.4 },
    { month: 'Jul', success: 12.5 },
];

const retentionByChannelData = [
    { month: 'Jan', Organic: 85, Paid: 72, Referral: 88 },
    { month: 'Feb', Organic: 84, Paid: 75, Referral: 87 },
    { month: 'Mar', Organic: 86, Paid: 70, Referral: 89 },
    { month: 'Apr', Organic: 88, Paid: 78, Referral: 90 },
    { month: 'May', Organic: 87, Paid: 74, Referral: 88 },
];

const churnRiskDistributionData = [
    { score: '0-20', users: 4500, risk: 'Very Low' },
    { score: '20-40', users: 3200, risk: 'Low' },
    { score: '40-60', users: 1500, risk: 'Medium' },
    { score: '60-80', users: 800, risk: 'High' },
    { score: '80-100', users: 300, risk: 'Critical' },
];

const RetentionPage = () => {
    return (
        <div className="dashboard-layout animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1>Customer Retention</h1>
                    <p className="text-muted">Analyze loyalty and churn patterns</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
                <StatCard
                    title="Avg Retention"
                    value="87.2%"
                    trend="+2.4%"
                    isPositive={true}
                    icon={RefreshCw}
                    colorClass="text-green"
                />
                <StatCard
                    title="Churn Rate"
                    value="4.8%"
                    trend="-0.5%"
                    isPositive={true}
                    icon={UserMinus}
                    colorClass="text-red"
                />
                <StatCard
                    title="Loyalty Score"
                    value="92/100"
                    trend="+5"
                    isPositive={true}
                    icon={ShieldCheck}
                    colorClass="text-blue"
                />
                <StatCard
                    title="Win-back Rate"
                    value="12.5%"
                    trend="+1.2%"
                    isPositive={true}
                    icon={Zap}
                    colorClass="text-purple"
                />
                <StatCard
                    title="Repeat Purchase Rate"
                    value="42.8%"
                    trend="+5.2%"
                    isPositive={true}
                    icon={Repeat}
                    colorClass="text-indigo"
                    description="Percentage of customers who made more than one purchase."
                />
                <StatCard
                    title="Avg Order Frequency"
                    value="2.4x/mo"
                    trend="-0.3%"
                    isPositive={false}
                    icon={Clock}
                    colorClass="text-orange"
                    description="How often a customer places an order (weekly, monthly, etc.)."
                />
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Retention Trend (Last 7 Months)</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <AreaChart data={retentionTrend}>
                                <defs>
                                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} unit="%" domain={[70, 100]} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Area type="monotone" dataKey="rate" stroke="#10b981" fillOpacity={1} fill="url(#colorRate)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Win-back Success Rate</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <LineChart data={winBackTrendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} unit="%" />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Line type="monotone" dataKey="success" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Churn Reason Distribution</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={churnReasonData}
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {churnReasonData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Legend verticalAlign="bottom" height={36} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Churn Rate by Segment</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <BarChart data={churnBySegmentData} layout="vertical" margin={{ left: 40, right: 40 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis type="number" unit="%" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis
                                    dataKey="segment"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-muted)', fontSize: 13 }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Bar dataKey="churn" radius={[0, 4, 4, 0]} barSize={30}>
                                    {churnBySegmentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.churn > 10 ? '#ef4444' : '#3b82f6'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Retention by Acquisition Channel</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <BarChart data={retentionByChannelData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} unit="%" domain={[0, 100]} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Bar dataKey="Organic" fill="#10b981" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Paid" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="Referral" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Churn Risk Score Distribution</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <AreaChart data={churnRiskDistributionData}>
                                <defs>
                                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="score" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}
                                    formatter={(value, name, props) => [value, `Users (${props.payload.risk})`]}
                                />
                                <Area type="monotone" dataKey="users" stroke="#ef4444" fillOpacity={1} fill="url(#colorRisk)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Cohort Retention Analysis</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left" style={{ borderCollapse: 'separate', borderSpacing: '0 8px' }}>
                            <thead>
                                <tr className="text-muted text-sm">
                                    <th className="pb-4 font-normal">Cohort</th>
                                    <th className="pb-4 font-normal">Users</th>
                                    <th className="pb-4 font-normal">Month 1</th>
                                    <th className="pb-4 font-normal">Month 2</th>
                                    <th className="pb-4 font-normal">Month 3</th>
                                    <th className="pb-4 font-normal">Month 4</th>
                                    <th className="pb-4 font-normal">Month 5</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cohortData.map((row, idx) => (
                                    <tr key={idx} className="group">
                                        <td className="py-4 px-4 bg-white/5 rounded-l-xl font-medium">{row.cohort}</td>
                                        <td className="py-4 px-4 bg-white/5 text-muted">{row.size}</td>
                                        <td className="py-4 px-4 bg-white/5"><div className="cohort-box" style={{ opacity: 1 }}>{row.m1}</div></td>
                                        <td className="py-4 px-4 bg-white/5"><div className="cohort-box" style={{ opacity: 0.85 }}>{row.m2}</div></td>
                                        <td className="py-4 px-4 bg-white/5"><div className="cohort-box" style={{ opacity: 0.75 }}>{row.m3}</div></td>
                                        <td className="py-4 px-4 bg-white/5"><div className="cohort-box" style={{ opacity: 0.65 }}>{row.m4}</div></td>
                                        <td className="py-4 px-4 bg-white/5 rounded-r-xl"><div className="cohort-box" style={{ opacity: 0.55 }}>{row.m5}</div></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RetentionPage;
