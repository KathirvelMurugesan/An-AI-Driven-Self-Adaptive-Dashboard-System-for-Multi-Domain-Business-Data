import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    Cell, ScatterChart, Scatter, ZAxis, LineChart, Line, Legend
} from 'recharts';
import { ShoppingBag, Link as LinkIcon, Layers, Zap } from 'lucide-react';
import StatCard from '../components/StatCard';
import ProductAffinity from '../components/ProductAffinity';
import '../components/Dashboard.css';

const affinityData = [
    { pair: 'Smartphone + Case', strength: 85, color: '#3b82f6' },
    { pair: 'Laptop + Mouse', strength: 72, color: '#8b5cf6' },
    { pair: 'Coffee + Filter', strength: 68, color: '#10b981' },
    { pair: 'Shoes + Socks', strength: 64, color: '#f59e0b' },
    { pair: 'Wine + Cheese', strength: 58, color: '#ef4444' },
];

const correlationData = [
    { category: 'Electronics', x: 80, y: 320, size: 450, color: '#3b82f6' },
    { category: 'Home & Kitchen', x: 65, y: 180, size: 380, color: '#8b5cf6' },
    { category: 'Fashion', x: 45, y: 150, size: 320, color: '#10b981' },
    { category: 'Beauty', x: 55, y: 90, size: 280, color: '#f59e0b' },
    { category: 'Groceries', x: 90, y: 120, size: 520, color: '#ef4444' },
    { category: 'Books', x: 30, y: 60, size: 150, color: '#06b6d4' },
];

const bundleConversionData = [
    { bundle: 'Tech Starter', rate: 12.4, color: '#3b82f6' },
    { bundle: 'Office Pro', rate: 8.2, color: '#8b5cf6' },
    { bundle: 'Morning Brew', rate: 15.6, color: '#10b981' },
    { bundle: 'Night Out', rate: 6.8, color: '#ef4444' },
];

const marketBasketTrendData = [
    { month: 'Jan', 'Tech Starter': 10.2, 'Office Pro': 6.5, 'Morning Brew': 14.2 },
    { month: 'Feb', 'Tech Starter': 11.5, 'Office Pro': 7.2, 'Morning Brew': 15.1 },
    { month: 'Mar', 'Tech Starter': 12.1, 'Office Pro': 8.0, 'Morning Brew': 15.4 },
    { month: 'Apr', 'Tech Starter': 12.4, 'Office Pro': 8.2, 'Morning Brew': 15.6 },
];

const bundleRoiData = [
    { segment: 'High Value', Margin: 45, Revenue: 120 },
    { segment: 'Loyalists', Margin: 35, Revenue: 95 },
    { segment: 'At Risk', Margin: 25, Revenue: 40 },
    { segment: 'New Users', Margin: 30, Revenue: 60 },
];

const heatmapData = [
    ['-', 0.8, 0.4, 0.2, 0.1],
    [0.8, '-', 0.3, 0.1, 0.05],
    [0.4, 0.3, '-', 0.6, 0.2],
    [0.2, 0.1, 0.6, '-', 0.4],
    [0.1, 0.05, 0.2, 0.4, '-'],
];

const categories = ['Electronics', 'Fashion', 'Home', 'Beauty', 'Groceries'];

const ProductAffinityPage = () => {
    return (
        <div className="dashboard-layout animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1>Product Affinity</h1>
                    <p className="text-muted">Market basket analysis and bundle performance</p>
                </div>
            </div>

            <div className="grid grid-cols-4 mb-6">
                <StatCard
                    title="Cross-sell Rate"
                    value="32.4%"
                    trend="+5.2%"
                    isPositive={true}
                    icon={LinkIcon}
                    colorClass="text-blue"
                />
                <StatCard
                    title="Avg Basket Size"
                    value="3.2 Items"
                    trend="+0.4"
                    isPositive={true}
                    icon={ShoppingBag}
                    colorClass="text-purple"
                />
                <StatCard
                    title="Bundle Revenue"
                    value="$42.5K"
                    trend="+18%"
                    isPositive={true}
                    icon={Zap}
                    colorClass="text-orange"
                />
                <StatCard
                    title="Affinity Score"
                    value="78/100"
                    trend="+4"
                    isPositive={true}
                    icon={Layers}
                    colorClass="text-green"
                />
            </div>

            <div className="grid grid-cols-3 gap-6 mb-6">
                <div className="glass-card col-span-2">
                    <h2 className="mb-6">Top Product Associations</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <BarChart data={affinityData} margin={{ left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="pair" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Bar dataKey="strength" radius={[4, 4, 0, 0]}>
                                    {affinityData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card flex flex-col">
                    <h2 className="mb-4">Live Product Affinity</h2>
                    <div className="flex-1 overflow-y-auto pr-2 custom-scroll">
                        <ProductAffinity />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="glass-card">
                    <h2 className="mb-6">Category Affinity Heatmap</h2>
                    <div className="flex flex-col gap-2">
                        <div className="flex gap-2 mb-2">
                            <div className="w-24"></div>
                            {categories.map(cat => (
                                <div key={cat} className="flex-1 text-center text-xs text-muted truncate">{cat}</div>
                            ))}
                        </div>
                        {heatmapData.map((row, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="w-24 text-right text-xs text-muted truncate pr-2">{categories[i]}</div>
                                {row.map((val, j) => (
                                    <div
                                        key={j}
                                        className="flex-1 h-12 rounded-md transition-all hover:scale-105 cursor-pointer flex items-center justify-center text-xs"
                                        style={{
                                            background: `rgba(59, 130, 246, ${val === '-' ? 0.05 : val})`,
                                            border: '1px solid rgba(255,255,255,0.05)'
                                        }}
                                    >
                                        {val !== '-' && `${(val * 100).toFixed(0)}%`}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Bundle Conversion Rates</h2>
                    <div style={{ width: '100%', height: '300px' }}>
                        <ResponsiveContainer>
                            <BarChart data={bundleConversionData} layout="vertical" margin={{ left: 40, right: 40 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis type="number" unit="%" hide />
                                <YAxis
                                    dataKey="bundle"
                                    type="category"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-muted)', fontSize: 13 }}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                                />
                                <Bar dataKey="rate" radius={[0, 4, 4, 0]} barSize={30}>
                                    {bundleConversionData.map((entry, index) => (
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
                    <h2 className="mb-6">Market Basket Growth Trends</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <LineChart data={marketBasketTrendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} unit="%" />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Line type="monotone" dataKey="Tech Starter" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="Office Pro" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="Morning Brew" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h2 className="mb-6">Bundle ROI by Segment</h2>
                    <div style={{ width: '100%', height: '350px' }}>
                        <ResponsiveContainer>
                            <BarChart data={bundleRoiData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                                <XAxis dataKey="segment" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)' }} />
                                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
                                <Legend />
                                <Bar dataKey="Revenue" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="Margin" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <div className="glass-card">
                    <h2 className="mb-2">Category Purchase Correlation</h2>
                    <p className="text-muted text-sm mb-6">Cross-category purchase frequency vs Average basket value</p>
                    <div style={{ width: '100%', height: '400px' }}>
                        <ResponsiveContainer>
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                <XAxis
                                    type="number"
                                    dataKey="x"
                                    name="Cross-category %"
                                    unit="%"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-muted)' }}
                                />
                                <YAxis
                                    type="number"
                                    dataKey="y"
                                    name="Avg Basket Value"
                                    unit="$"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'var(--text-muted)' }}
                                />
                                <ZAxis type="number" dataKey="size" range={[100, 1000]} name="Volume" />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                                <Scatter name="Categories" data={correlationData}>
                                    {correlationData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Scatter>
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductAffinityPage;
