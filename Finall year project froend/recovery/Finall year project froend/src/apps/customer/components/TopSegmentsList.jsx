import React from 'react';

const segments = [
    { name: 'Champions', description: 'Bought recently, buy often, and spend the most', revenue: '$142k', clv: '$4,200', growth: '+12%', color: 'var(--accent-success)' },
    { name: 'Loyal Customers', description: 'Spend good money with us often', revenue: '$85k', clv: '$2,800', growth: '+8%', color: 'var(--accent-primary)' },
    { name: 'Potential Loyalists', description: 'Recent customers, spent good amount', revenue: '$45k', clv: '$1,200', growth: '+24%', color: 'var(--accent-secondary)' },
    { name: 'At Risk', description: 'Spent big money, but haven\'t purchased recently', revenue: '$32k', clv: '$3,100', growth: '-5%', color: 'var(--accent-warning)' },
    { name: 'Sleeping', description: 'Way below average recency, frequency, and monetary values', revenue: '$12k', clv: '$450', growth: '-15%', color: 'var(--accent-danger)' },
];

const TopSegmentsList = () => {
    return (
        <div className="segments-list">
            {segments.map((segment, index) => (
                <div key={index} className="segment-item" style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    padding: '12px 0',
                    borderBottom: index < segments.length - 1 ? '1px solid var(--border-color)' : 'none'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: segment.color }}></div>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{segment.name}</span>
                        </div>
                        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{segment.revenue}</span>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{segment.description}</span>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '0.8rem' }}>
                            <span title="Customer Lifetime Value" style={{ color: 'var(--text-secondary)' }}>CLV: {segment.clv}</span>
                            <span style={{ color: segment.growth.startsWith('+') ? 'var(--accent-success)' : 'var(--accent-danger)' }}>
                                {segment.growth}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TopSegmentsList;
