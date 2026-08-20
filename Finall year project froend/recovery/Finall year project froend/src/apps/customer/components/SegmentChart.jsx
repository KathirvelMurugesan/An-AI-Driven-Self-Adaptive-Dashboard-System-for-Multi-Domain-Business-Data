import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const data = [
    { name: '18-24', value: 15, color: '#3b82f6' }, // Blue
    { name: '25-34', value: 35, color: '#8b5cf6' }, // Purple
    { name: '35-44', value: 25, color: '#10b981' }, // Green
    { name: '45-54', value: 15, color: '#f59e0b' }, // Orange
    { name: '55+', value: 10, color: '#ef4444' }, // Red
];

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip" style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                padding: '12px',
                borderRadius: '8px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
            }}>
                <p style={{ color: 'var(--text-primary)', margin: 0, fontWeight: 600 }}>{`${payload[0].name} Age Group`}</p>
                <p style={{ color: payload[0].payload.color, margin: 0 }}>{`${payload[0].value}% of Customers`}</p>
            </div>
        );
    }
    return null;
};

const SegmentChart = () => {
    return (
        <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="45%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="var(--bg-card)"
                        strokeWidth={2}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                    <Legend
                        verticalAlign="bottom"
                        height={36}
                        iconType="circle"
                        wrapperStyle={{ fontSize: '12px', color: 'var(--text-secondary)' }}
                    />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default SegmentChart;
