import React from 'react';
import { BrainCircuit, Zap, Target, TrendingUp, Sparkles, MessageSquare, ArrowRight, Activity, DollarSign, Settings } from 'lucide-react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    RadialLinearScale,
    Filler,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    RadialLinearScale,
    Filler,
    Tooltip,
    Legend
);

const AIInsights = () => {
    const insights = [
        {
            title: 'Customer Churn Prediction',
            description: 'At-risk customer segment identified in "Apparel" category. 12% probability of churn in next 30 days.',
            impact: 'High',
            recommendation: 'Targeted BOGO offer for premium members.',
            icon: Target,
            color: 'var(--accent-tertiary)'
        },
        {
            title: 'Optimal Pricing Alert',
            description: 'Competitor prices for "CloudBook Alpha" increased by 5%. Margin can be optimized by +2.5%.',
            impact: 'Medium',
            recommendation: 'Adjust price to $1329 for balanced volume-margin.',
            icon: TrendingUp,
            color: 'var(--accent-secondary)'
        },
        {
            title: 'Cross-Sell Opportunity',
            description: 'Customers buying "NeonGlow 4K TV" have 65% overlap with "PureSound ANC" audio systems.',
            impact: 'High',
            recommendation: 'Dynamic bundle at checkout: 10% off Audio with TV.',
            icon: Zap,
            color: 'var(--accent-quaternary)'
        }
    ];

    const accuracyData = {
        labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
        datasets: [{
            label: 'Prediction Accuracy (%)',
            data: [82, 85, 87, 86, 91, 94],
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.2)',
            fill: true,
            tension: 0.4,
            borderWidth: 2
        }]
    };

    const revenueLiftData = {
        labels: ['Dynamic Pricing', 'Cross-selling', 'Churn Prevention', 'Inventory Alerts'],
        datasets: [{
            label: 'Revenue Lift ($)',
            data: [15200, 24500, 18300, 9800],
            backgroundColor: 'rgba(16, 185, 129, 0.8)',
            borderRadius: 6,
        }]
    };

    const autonomousActionsData = {
        labels: ['Price Adjustments', 'Targeted Emails', 'Restock Alerts', 'Support Routing'],
        datasets: [{
            data: [45, 25, 15, 15],
            backgroundColor: ['#f59e0b', '#3b82f6', '#10b981', '#f43f5e'],
            borderWidth: 0,
        }]
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                        <div style={{ padding: '0.75rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px' }}>
                            <BrainCircuit size={24} color="var(--accent-primary)" />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>AI Sales Boost Engine</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Real-time predictive analytics and autonomous recommendations</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {insights.map((insight, idx) => (
                            <div key={idx} style={{ padding: '1.25rem', background: 'var(--glass-bg)', border: '1px solid var(--border-subtle)', borderRadius: '16px', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255, 255, 255, 0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                        <insight.icon size={20} color={insight.color} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                            <h4 style={{ fontSize: '1rem', fontWeight: '600' }}>{insight.title}</h4>
                                            <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem', borderRadius: '20px', background: insight.impact === 'High' ? 'rgba(244, 63, 94, 0.1)' : 'rgba(99, 102, 241, 0.1)', color: insight.impact === 'High' ? 'var(--accent-tertiary)' : 'var(--accent-primary)', fontWeight: '600', border: '1px solid currentColor' }}>
                                                {insight.impact} Impact
                                            </span>
                                        </div>
                                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.5' }}>{insight.description}</p>
                                        <div style={{ padding: '0.75rem 1rem', background: 'rgba(255, 255, 255, 0.02)', borderRadius: '8px', borderLeft: `3px solid ${insight.color}` }}>
                                            <p style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase' }}>AI Recommendation</p>
                                            <p style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-primary)' }}>{insight.recommendation}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(16, 185, 129, 0.05))', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                        <Sparkles size={24} color="var(--accent-quaternary)" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '0.5rem' }}>Autonomous Growth</h3>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1.5rem' }}>The nexus engine is currently optimizing 12 active campaigns with a 24% uplift in efficiency.</p>
                        <button style={{ width: '100%', padding: '0.75rem', background: 'var(--accent-primary)', border: 'none', borderRadius: '12px', color: 'white', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            View Performance <ArrowRight size={16} />
                        </button>
                    </div>

                    <div className="glass-card">
                        <h3 style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <MessageSquare size={18} color="var(--accent-primary)" />
                            Ask Sales AI
                        </h3>
                        <textarea
                            placeholder="How do I increase margins in Europe by 5% next quarter?"
                            style={{ width: '100%', height: '100px', background: 'var(--glass-bg)', border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '1rem', color: 'white', fontSize: '0.875rem', outline: 'none', resize: 'none', marginBottom: '1rem' }}
                        ></textarea>
                        <button style={{ width: '100%', padding: '0.75rem', background: 'transparent', border: '1px solid var(--border-subtle)', borderRadius: '12px', color: 'var(--text-primary)', fontWeight: '600', cursor: 'pointer' }}>
                            Generate Analysis
                        </button>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Activity size={20} color="var(--accent-primary)" />
                        AI Prediction Accuracy
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Line
                            data={accuracyData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, min: 50, max: 100, ticks: { color: '#71717a' } },
                                    x: { grid: { display: false }, ticks: { color: '#71717a' } }
                                }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <DollarSign size={20} color="var(--accent-secondary)" />
                        Revenue Lift by AI
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={revenueLiftData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } },
                                    x: { grid: { display: false }, ticks: { color: '#71717a' } }
                                }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Settings size={20} color="var(--accent-tertiary)" />
                        Automated Actions Taken
                    </h3>
                    <div style={{ height: '250px', display: 'flex', justifyContent: 'center' }}>
                        <Doughnut
                            data={autonomousActionsData}
                            options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#a1a1aa' } } } }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIInsights;
