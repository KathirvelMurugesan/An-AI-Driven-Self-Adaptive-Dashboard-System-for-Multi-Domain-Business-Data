import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

const data = [
    { name: 'Jan', clv: 850, cac: 300 },
    { name: 'Feb', clv: 900, cac: 310 },
    { name: 'Mar', clv: 980, cac: 290 },
    { name: 'Apr', clv: 1100, cac: 280 },
    { name: 'May', clv: 1150, cac: 285 },
    { name: 'Jun', clv: 1240, cac: 270 },
    { name: 'Jul', clv: 1320, cac: 275 },
];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip" style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                padding: '12px',
                borderRadius: '8px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
            }}>
                <p style={{ color: 'var(--text-primary)', margin: '0 0 8px 0', fontWeight: 600 }}>{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} style={{ color: entry.color, margin: '4px 0', fontSize: '14px' }}>
                        {entry.name === 'clv' ? 'Cust. Lifetime Value: ' : 'Cust. Acquisition Cost: '}
                        <span style={{ fontWeight: 'bold' }}>${entry.value}</span>
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const LifetimeValueChart = ({ customers = [] }) => {
    const monthlyData = Array(7).fill(0).map((_, i) => ({
        name: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i + 1],
        clv: 0,
        cac: 250 + Math.random() * 50 // Mocking CAC for now
    }));

    customers.forEach(c => {
        const date = new Date(c.lastPurchaseDate || c.createdAt);
        const month = date.getMonth();
        if (month >= 1 && month <= 7) {
            monthlyData[month - 1].clv += (c.totalSpent || 0) / (customers.length || 1);
        }
    });

    return (
        <div style={{ width: '100%', height: '300px', marginTop: '16px' }}>
            <ResponsiveContainer>
                <AreaChart
                    data={monthlyData}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorClv" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorCac" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                    <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                        dy={10}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                        tickFormatter={(value) => `$${value}`}
                        dx={-10}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                        type="monotone"
                        dataKey="clv"
                        stroke="#3b82f6"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorClv)"
                        name="clv"
                        activeDot={{ r: 6, strokeWidth: 0, fill: '#3b82f6' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="cac"
                        stroke="#8b5cf6"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorCac)"
                        name="cac"
                        activeDot={{ r: 6, strokeWidth: 0, fill: '#8b5cf6' }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default LifetimeValueChart;
