import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Cell, PieChart, Pie, Legend, LineChart, Line, ScatterChart, Scatter, ZAxis,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Users, TrendingUp, Target, Award } from 'lucide-react';
import StatCard from '../components/StatCard';
import '../components/Dashboard.css';

const segmentData = [
    { name: 'High Value', customers: 4500, color: '#3b82f6' },
    { name: 'Loyalists', customers: 8200, color: '#8b5cf6' },
    { name: 'At Risk', customers: 2100, color: '#f59e0b' },
    { name: 'New Users', customers: 5400, color: '#10b981' },
    { name: 'Dormant', customers: 4392, color: '#ef4444' },
];

const ageData = [
    { name: '18-24', value: 15, color: '#3b82f6' },
    { name: '25-34', value: 35, color: '#8b5cf6' },
    { name: '35-44', value: 25, color: '#10b981' },
    { name: '45-54', value: 15, color: '#f59e0b' },
    { name: '55+', value: 10, color: '#ef4444' },
];

const geographicData = [
    { name: 'North America', value: 45, color: '#3b82f6' },
    { name: 'Europe', value: 30, color: '#8b5cf6' },
    { name: 'Asia Pacific', value: 15, color: '#10b981' },
    { name: 'Latin America', value: 7, color: '#f59e0b' },
    { name: 'Others', value: 3, color: '#ef4444' },
];

const growthTrendData = [
    { month: 'Jan', 'High Value': 4000, 'Loyalists': 7800, 'New Users': 4800 },
    { month: 'Feb', 'High Value': 4200, 'Loyalists': 8000, 'New Users': 5100 },
    { month: 'Mar', 'High Value': 4300, 'Loyalists': 8100, 'New Users': 5300 },
    { month: 'Apr', 'High Value': 4500, 'Loyalists': 8200, 'New Users': 5400 },
];

const valueSizeData = [
    { name: 'High Value', size: 4500, value: 5000, z: 100 },
    { name: 'Loyalists', size: 8200, value: 3500, z: 80 },
    { name: 'At Risk', size: 2100, value: 1500, z: 40 },
    { name: 'New Users', size: 5400, value: 1200, z: 30 },
    { name: 'Dormant', size: 4392, value: 800, z: 20 },
];

const behavioralData = [
    { subject: 'Engagement', 'High Value': 120, 'Loyalists': 98, 'New Users': 86, fullMark: 150 },
    { subject: 'Frequency', 'High Value': 110, 'Loyalists': 130, 'New Users': 30, fullMark: 150 },
    { subject: 'Monetary', 'High Value': 140, 'Loyalists': 90, 'New Users': 40, fullMark: 150 },
    { subject: 'Risk', 'High Value': 30, 'Loyalists': 20, 'New Users': 50, fullMark: 150 },
    { subject: 'Growth', 'High Value': 80, 'Loyalists': 70, 'New Users': 130, fullMark: 150 },
];

const channelPreferenceData = [
    { name: 'High Value', Email: 45, Push: 30, SMS: 25 },
    { name: 'Loyalists', Email: 55, Push: 25, SMS: 20 },
    { name: 'At Risk', Email: 30, Push: 20, SMS: 50 },
    { name: 'New Users', Email: 40, Push: 45, SMS: 15 },
    { name: 'Dormant', Email: 60, Push: 10, SMS: 30 },
];

const SegmentsPage = () => {
    return (
        <div className="dashboard-layout animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1>Customer Segments</h1>
                    <p className="text-muted">Deep dive into your customer base distribution</p>
                </div>
                <div className="flex gap-3">
                    <button className="glass-btn">Export Data</button>
                    <button className="primary-btn">Create Segment</button>
                </div>
            </div>

            <div className="grid grid-cols-4 mb-6">
                <StatCard
                    title="Total Segments"
                    value="12 Active"
                    trend="+2"
                    isPositive={true}
                    icon={Users}
                    colorClass="text-blue"
                />
                <StatCard
                    title="Highest Growth"
                    value="New Users"
                    trend="+24%"
                    isPositive={true}
                    icon={TrendingUp}
                    colorClass="text-purple"
                />
                <StatCard
                    title="Targeting Efficiency"
                    value="88.4%"
                    trend="+4.2%"
                    isPositive={true}
                    icon={Target}
                    colorClass="text-green"
                />
                <StatCard
                    title="Segment LTV Avg"
                    value="$1,450"
                    trend="+12%"
                    isPositive={true}
                    icon={Award}
                    colorClass="text-orange"
                />
            </div>

            <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="glass-card col-span-2">
                    <h2 className="mb-6">Customer Distribution by Segment</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <BarChart data={segmentData} layout="vertical" margin={{ left: 40, right: 40 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis type="number" hide />
                                <YAxis
                                    dataKey="name"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-muted)', fontSize: 13 }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Bar dataKey="customers" radius={[0, 4, 4, 0]} barSize={30}>
                                    {segmentData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Age Demographics</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={ageData}
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {ageData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Segment Growth Trend</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <LineChart data={growthTrendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Line type="monotone" dataKey="High Value" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="Loyalists" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="New Users" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Value vs. Segment Size</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis type="number" dataKey="size" name="Size" unit=" users" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis type="number" dataKey="value" name="Value" unit="$" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <ZAxis type="number" dataKey="z" range={[60, 400]} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Scatter name="Segments" data={valueSizeData}>
                                    {valueSizeData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={segmentData.find(s => s.name === entry.name)?.color || '#3b82f6'} />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Segment Behavioral Profile</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={behavioralData}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                                <Radar name="High Value" dataKey="High Value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                                <Radar name="Loyalists" dataKey="Loyalists" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.5} />
                                <Radar name="New Users" dataKey="New Users" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
                                <Legend />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Communication Channel Preference</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <BarChart data={channelPreferenceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} unit="%" />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Bar dataKey="Email" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="Push" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="SMS" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <div className="glass-card">
                    <h2 className="mb-6">Geographic Distribution</h2>
                    <div style={{ width: '100%', height: '400px' }}>
                        <ResponsiveContainer>
                            <BarChart data={geographicData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} unit="%" />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={60}>
                                    {geographicData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SegmentsPage;
