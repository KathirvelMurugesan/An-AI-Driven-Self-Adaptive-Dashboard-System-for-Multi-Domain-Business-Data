import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const offers = [
    {
        target: 'High-Value Churn Risk',
        offer: '20% off next purchase',
        description: 'Personalized discount for customers who haven\'t bought in 60 days but have CLV > $1,000.',
        conversionEst: '15-20%',
        status: 'Active'
    },
    {
        target: 'Recent Tech Buyers',
        offer: 'Complimentary Accessories',
        description: 'Bundle offer for customers who purchased a laptop in the last 14 days.',
        conversionEst: '25-30%',
        status: 'Draft'
    },
    {
        target: 'Loyal Budget Shoppers',
        offer: 'Free Shipping + Early Access',
        description: 'Reward tier upgrade for frequent buyers with lower AOV.',
        conversionEst: '40-45%',
        status: 'Active'
    }
];

const AiOffers = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {offers.map((offer, index) => (
                <div key={index} style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(139, 92, 246, 0.2)',
                    borderRadius: '12px',
                    padding: '16px',
                    transition: 'all 0.2s',
                    cursor: 'pointer'
                }}
                    className="ai-card-hover"
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--accent-secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Sparkles size={14} /> {offer.target}
                        </span>
                        <span style={{
                            fontSize: '0.75rem',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            background: offer.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255,255,255,0.1)',
                            color: offer.status === 'Active' ? 'var(--accent-success)' : 'var(--text-secondary)'
                        }}>
                            {offer.status}
                        </span>
                    </div>
                    <h4 style={{ color: 'var(--text-primary)', marginBottom: '4px', fontSize: '1rem' }}>{offer.offer}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '12px', lineHeight: 1.4 }}>{offer.description}</p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Est. Conv: <strong style={{ color: 'var(--text-primary)' }}>{offer.conversionEst}</strong></span>
                        <button style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--accent-primary)',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '0.8rem',
                            fontWeight: 500
                        }}>
                            Apply <ArrowRight size={14} />
                        </button>
                    </div>
                </div>
            ))}
            <style>{`
        .ai-card-hover:hover {
          background: rgba(139, 92, 246, 0.05) !important;
          border-color: rgba(139, 92, 246, 0.4) !important;
          transform: translateY(-2px);
        }
      `}</style>
        </div>
    );
};

export default AiOffers;
