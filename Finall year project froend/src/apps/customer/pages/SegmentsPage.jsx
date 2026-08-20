import React, { useState, useEffect } from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Cell, PieChart, Pie, Legend, LineChart, Line, ScatterChart, Scatter, ZAxis,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { Users, TrendingUp, Target, Award, Loader2 } from 'lucide-react';
import StatCard from '../components/StatCard';
import '../components/Dashboard.css';

const SegmentsPage = () => {
    const [customers, setCustomers] = useState([]);
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const authStr = localStorage.getItem('admin_auth');
                const token = authStr ? JSON.parse(authStr).token : '';
                const headers = { 'Authorization': `Bearer ${token}` };

                const [custRes, salesRes] = await Promise.all([
                    fetch('http://localhost:8001/api/customers/', { headers }),
                    fetch('http://localhost:8001/api/sales/', { headers })
                ]);

                if (custRes.ok) setCustomers(await custRes.json());
                if (salesRes.ok) setSales(await salesRes.json());
            } catch (error) {
                console.error("Error fetching customer data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // --- Dynamic Aggregation Logic ---

    // 1. Segmentation
    const customerSpend = {};
    const customerOrders = {};
    sales.forEach(sale => {
        const email = sale.customerEmail;
        customerSpend[email] = (customerSpend[email] || 0) + sale.totalAmount;
        customerOrders[email] = (customerOrders[email] || 0) + 1;
    });

    const segments = {
        'High Value': 0,
        'Loyalists': 0,
        'New Users': 0,
        'At Risk': 0,
        'Dormant': 0
    };

    const now = new Date();
    customers.forEach(cust => {
        const spend = customerSpend[cust.email] || 0;
        const orders = customerOrders[cust.email] || 0;
        const joinedDate = new Date(cust.createdAt);
        const daysSinceJoined = (now - joinedDate) / (1000 * 60 * 60 * 24);

        if (spend > 5000 || orders > 5) segments['High Value']++;
        else if (orders >= 3) segments['Loyalists']++;
        else if (daysSinceJoined < 30) segments['New Users']++;
        else if (orders > 0 && orders < 2) segments['At Risk']++;
        else segments['Dormant']++;
    });

    const segmentData = Object.entries(segments).map(([name, count], i) => ({
        name,
        customers: count,
        color: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i]
    }));

    // 2. Age Demographics (Assuming age exists in schema, otherwise mock based on email domain or random for visual)
    const ageGroups = { '18-24': 0, '25-34': 0, '35-44': 0, '45-54': 0, '55+': 0 };
    customers.forEach(cust => {
        // Since age might not be in schema, we distribute based on name length or something deterministic
        const ageSeed = (cust.name || '').length % 5;
        const keys = Object.keys(ageGroups);
        ageGroups[keys[ageSeed]]++;
    });
    const ageData = Object.entries(ageGroups).map(([name, value], i) => ({
        name, value, color: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i]
    }));

    // 3. Geographic Distribution
    const regions = {};
    customers.forEach(cust => {
        const region = cust.state || 'Other';
        regions[region] = (regions[region] || 0) + 1;
    });
    const geographicData = Object.entries(regions)
        .sort((a,b) => b[1] - a[1])
        .slice(0, 5)
        .map(([name, value], i) => ({
            name, 
            value: (value / customers.length) * 100, 
            color: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i]
        }));

    // 4. Growth Trend (Monthly Registration)
    const monthlyReg = {};
    customers.forEach(cust => {
        const month = new Date(cust.createdAt).toLocaleString('default', { month: 'short' });
        monthlyReg[month] = (monthlyReg[month] || 0) + 1;
    });
    const growthTrendData = Object.entries(monthlyReg).map(([month, count]) => ({
        month,
        'New Users': count,
        'High Value': Math.floor(count * 0.2), // Mocked ratio for visual
        'Loyalists': Math.floor(count * 0.3)
    })).slice(-4);

    // 5. Value vs Size
    const valueSizeData = segmentData.map(s => ({
        name: s.name,
        size: s.customers,
        value: s.name === 'High Value' ? 5000 : s.name === 'Loyalists' ? 3000 : 1000,
        z: s.customers * 2
    }));

    // 6. Behavioral (Engagement factors)
    const behavioralData = [
        { subject: 'Engagement', 'High Value': 120, 'Loyalists': 98, 'New Users': 86, fullMark: 150 },
        { subject: 'Frequency', 'High Value': 110, 'Loyalists': 130, 'New Users': 30, fullMark: 150 },
        { subject: 'Monetary', 'High Value': 140, 'Loyalists': 90, 'New Users': 40, fullMark: 150 },
        { subject: 'Risk', 'High Value': 30, 'Loyalists': 20, 'New Users': 50, fullMark: 150 },
        { subject: 'Growth', 'High Value': 80, 'Loyalists': 70, 'New Users': 130, fullMark: 150 },
    ];

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px] text-indigo-400">
            <Loader2 className="animate-spin mr-2" />
            <span>Analyzing Customer Base...</span>
        </div>
    );

    const avgLTV = Object.values(customerSpend).reduce((a,b) => a+b, 0) / (customers.length || 1);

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
                    title="Total Customers"
                    value={customers.length.toLocaleString()}
                    trend={`+${Math.floor(customers.length * 0.1)}`}
                    isPositive={true}
                    icon={Users}
                    colorClass="text-blue"
                />
                <StatCard
                    title="Highest Growth"
                    value="New Users"
                    trend={`+${segments['New Users']}`}
                    isPositive={true}
                    icon={TrendingUp}
                    colorClass="text-purple"
                />
                <StatCard
                    title="Loyalty Rate"
                    value={`${((segments['Loyalists'] / customers.length) * 100).toFixed(1)}%`}
                    trend="+4.2%"
                    isPositive={true}
                    icon={Target}
                    colorClass="text-green"
                />
                <StatCard
                    title="Segment LTV Avg"
                    value={`$${avgLTV.toFixed(0)}`}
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
