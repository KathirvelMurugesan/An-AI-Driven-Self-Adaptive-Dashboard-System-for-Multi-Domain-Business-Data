import React from 'react';

const affinityData = [
    { item1: 'Laptop Pro 15"', item2: 'Wireless Mouse', strength: 85, color: 'var(--accent-primary)' },
    { item1: 'Smartphone X', item2: 'Screen Protector', strength: 92, color: 'var(--accent-success)' },
    { item1: 'Fitness Watch', item2: 'Extra Band', strength: 78, color: 'var(--accent-secondary)' },
    { item1: 'Camera Body', item2: '50mm Lens', strength: 65, color: 'var(--accent-warning)' },
    { item1: 'Coffee Maker', item2: 'Premium Beans', strength: 88, color: 'var(--text-primary)' },
];

const ProductAffinity = () => {
    return (
        <div style={{ padding: '0 8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', paddingBottom: '12px', marginBottom: '12px', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                <span>Primary Item</span>
                <span>Bought With</span>
                <span style={{ textAlign: 'right' }}>Affinity</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {affinityData.map((pair, index) => (
                    <div key={index} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1fr', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>{pair.item1}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{pair.item2}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                            <div style={{ width: '40px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                                <div style={{ width: `${pair.strength}%`, height: '100%', background: pair.color, borderRadius: '3px' }}></div>
                            </div>
                            <span style={{ fontSize: '0.85rem', color: pair.color, fontWeight: 600, width: '32px', textAlign: 'right' }}>{pair.strength}%</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductAffinity;
