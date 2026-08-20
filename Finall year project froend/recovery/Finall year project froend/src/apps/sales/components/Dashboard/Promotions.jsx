import React from 'react';
import { Percent, TrendingUp, Zap, PieChart, Filter, BarChart3, Activity, Target } from 'lucide-react';
import { Bar, Line, Doughnut, Radar } from 'react-chartjs-2';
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

const Promotions = () => {
    const promoData = {
        labels: ['Winter Sale', 'Flash Monday', 'BOGO Tech', 'Spring Launch', 'VIP Early Access'],
        datasets: [
            {
                label: 'Revenue Uplift (%)',
                data: [25, 18, 12, 32, 15],
                backgroundColor: 'rgba(99, 102, 241, 0.6)',
                borderColor: '#6366f1',
                borderWidth: 1,
                borderRadius: 8,
            },
            {
                label: 'Margin Impact (%)',
                data: [-8, -12, -5, -4, -6],
                backgroundColor: 'rgba(244, 63, 94, 0.6)',
                borderColor: '#f43f5e',
                borderWidth: 1,
                borderRadius: 8,
            }
        ]
    };

    const funnelData = {
        labels: ['Impressions', 'Clicks', 'Added to Cart', 'Purchased'],
        datasets: [{
            label: 'Users',
            data: [12500, 3200, 850, 420],
            backgroundColor: [
                'rgba(99, 102, 241, 0.8)',
                'rgba(99, 102, 241, 0.6)',
                'rgba(99, 102, 241, 0.4)',
                'rgba(16, 185, 129, 0.8)'
            ],
            borderWidth: 0,
        }]
    };

    const depthData = {
        labels: ['10% Off', '20% Off', '30% Off', '50% Off'],
        datasets: [
            {
                label: 'Sales Volume',
                data: [120, 310, 580, 850],
                backgroundColor: '#6366f1',
            },
            {
                label: 'Profitability',
                data: [100, 85, 45, -10],
                type: 'line',
                borderColor: '#f43f5e',
                borderWidth: 2,
                fill: false,
            }
        ]
    };

    const couponUsageData = {
        labels: ['Electronics', 'Apparel', 'Home & Garden', 'Beauty', 'Sports'],
        datasets: [{
            data: [35, 25, 20, 15, 5],
            backgroundColor: [
                'rgba(99, 102, 241, 0.8)',
                'rgba(244, 63, 94, 0.8)',
                'rgba(16, 185, 129, 0.8)',
                'rgba(245, 158, 11, 0.8)',
                'rgba(139, 92, 246, 0.8)'
            ],
            borderWidth: 0,
        }]
    };

    const promoRevenueData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Promo Revenue',
            data: [45000, 52000, 48000, 61000, 59000, 75000],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.2)',
            borderWidth: 2,
            fill: true,
            tension: 0.4
        }]
    };

    const engagementRadarData = {
        labels: ['Satisfaction', 'Shareability', 'Urgency', 'Value Perception', 'Conversion'],
        datasets: [{
            label: 'Flash Sale',
            data: [85, 90, 95, 80, 75],
            backgroundColor: 'rgba(99, 102, 241, 0.2)',
            borderColor: '#6366f1',
            pointBackgroundColor: '#6366f1',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#6366f1'
        }, {
            label: 'Holiday Promo',
            data: [95, 70, 60, 90, 85],
            backgroundColor: 'rgba(244, 63, 94, 0.2)',
            borderColor: '#f43f5e',
            pointBackgroundColor: '#f43f5e',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#f43f5e'
        }]
    };

    return (
        <div className="animate-fade-in">
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Percent size={20} color="var(--accent-primary)" />
                    Campaign Effectiveness Matrix
                </h3>
                <div style={{ height: '350px' }}>
                    <Bar
                        data={promoData}
                        options={{
                            responsive: true,
                            maintainAspectRatio: false,
                            scales: {
                                y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } },
                                x: { grid: { display: false }, ticks: { color: '#71717a' } }
                            },
                            plugins: { legend: { labels: { color: '#a1a1aa' } } }
                        }}
                    />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="glass-card">
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Zap size={18} color="var(--accent-quaternary)" />
                        ROI Analysis
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Avg. Acquisition Cost</span>
                            <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>$14.20</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Marketing ROI</span>
                            <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--accent-secondary)' }}>4.8x</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Conversion Lift</span>
                            <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--accent-secondary)' }}>+22%</span>
                        </div>
                    </div>
                </div>

                <div className="glass-card">
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <TrendingUp size={18} color="var(--accent-secondary)" />
                        Top Campaign Recommendation
                    </h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        Based on current elasticities, a **15% discount on Bundled Electronics** is projected to yield the highest margin-revenue balance for next week.
                    </p>
                </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Filter size={20} color="var(--accent-primary)" />
                        Promotion Conversion Funnel
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={funnelData}
                            options={{
                                indexAxis: 'y',
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    x: { grid: { display: false }, ticks: { display: false } },
                                    y: { grid: { display: false }, ticks: { color: '#71717a' } }
                                }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <BarChart3 size={20} color="var(--accent-tertiary)" />
                        Discount Depth vs. Margin
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={depthData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                scales: {
                                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } },
                                    x: { grid: { display: false }, ticks: { color: '#71717a' } }
                                },
                                plugins: { legend: { labels: { color: '#a1a1aa' } } }
                            }}
                        />
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <PieChart size={20} color="var(--accent-primary)" />
                        Coupon Usage by Category
                    </h3>
                    <div style={{ height: '300px' }}>
                        <Doughnut
                            data={couponUsageData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { position: 'right', labels: { color: '#a1a1aa' } } }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Activity size={20} color="var(--accent-secondary)" />
                        Promo Revenue Performance
                    </h3>
                    <div style={{ height: '300px' }}>
                        <Line
                            data={promoRevenueData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                scales: {
                                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } },
                                    x: { grid: { display: false }, ticks: { color: '#71717a' } }
                                },
                                plugins: { legend: { display: false } }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Target size={20} color="var(--accent-tertiary)" />
                        Customer Engagement Radar
                    </h3>
                    <div style={{ height: '300px' }}>
                        <Radar
                            data={engagementRadarData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                scales: {
                                    r: {
                                        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                                        pointLabels: { color: '#a1a1aa' },
                                        ticks: { display: false, max: 100, min: 0 }
                                    }
                                },
                                plugins: { legend: { position: 'bottom', labels: { color: '#a1a1aa' } } }
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Promotions;
