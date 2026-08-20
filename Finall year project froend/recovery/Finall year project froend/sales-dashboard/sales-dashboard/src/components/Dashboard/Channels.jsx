import React from 'react';
import { Monitor, Smartphone, ShoppingCart, Globe, DollarSign, Users } from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    RadialLinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
    LineController,
    BarController,
    RadarController,
    PolarAreaController,
    DoughnutController
} from 'chart.js';
import { Doughnut, Bar, Line, Radar, PolarArea } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    RadialLinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
    LineController,
    BarController,
    RadarController,
    PolarAreaController,
    DoughnutController
);

const Channels = () => {
    const channelStats = {
        labels: ['Online Store', 'Mobile App', 'Third-Party', 'In-Store'],
        datasets: [{
            data: [45, 30, 15, 10],
            backgroundColor: ['#6366f1', '#10b981', '#f43f5e', '#fbbf24'],
            borderWidth: 0,
            hoverOffset: 12
        }]
    };

    const deviceData = {
        labels: ['Desktop', 'Mobile', 'Tablet'],
        datasets: [{
            label: 'Traffic Source',
            data: [3500, 5800, 950],
            backgroundColor: 'rgba(99, 102, 241, 0.6)',
            borderColor: '#6366f1',
            borderWidth: 1,
            borderRadius: 8
        }]
    };

    const channelROIData = {
        labels: ['Online Store', 'Mobile App', 'Social Ads', 'Email', 'Marketplaces'],
        datasets: [{
            label: 'ROI (x)',
            data: [5.2, 6.8, 3.1, 8.4, 4.2],
            backgroundColor: 'rgba(16, 185, 129, 0.6)',
            borderColor: '#10b981',
            borderWidth: 1,
            borderRadius: 6,
        }]
    };

    const cacLtvData = {
        labels: ['Online Store', 'Mobile App', 'Third-Party', 'In-Store'],
        datasets: [
            {
                label: 'CAC ($)',
                data: [45, 30, 65, 80],
                backgroundColor: 'rgba(244, 63, 94, 0.6)',
            },
            {
                label: 'Avg. LTV ($)',
                data: [450, 680, 210, 520],
                backgroundColor: 'rgba(99, 102, 241, 0.6)',
            }
        ]
    };

    // 5. Channel Growth Trend (Line)
    const growthTrendData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Online Store',
                data: [250, 280, 320, 350, 410, 480],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4,
            },
            {
                label: 'Mobile App',
                data: [180, 210, 260, 310, 380, 450],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4,
            }
        ]
    };

    const growthTrendOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#94a3b8', font: { size: 10 } } } },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#71717a' } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } }
        }
    };

    // 6. Acquisition by Region (Polar Area)
    const acquisitionRegionData = {
        labels: ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'ME-Africa'],
        datasets: [{
            data: [35, 25, 20, 12, 8],
            backgroundColor: [
                'rgba(99, 102, 241, 0.6)',
                'rgba(16, 185, 129, 0.6)',
                'rgba(244, 63, 94, 0.6)',
                'rgba(251, 191, 36, 0.6)',
                'rgba(139, 92, 246, 0.6)'
            ],
            borderWidth: 0
        }]
    };

    const acquisitionRegionOptions = {
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 10 }, usePointStyle: true } }
        },
        scales: {
            r: {
                angleLines: { color: 'rgba(255, 255, 255, 0.05)' },
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { display: false }
            }
        }
    };

    // 7. Social Media Engagement (Radar)
    const socialEngagementData = {
        labels: ['Reach', 'Likes', 'Shares', 'Comments', 'Conversion', 'Clicks'],
        datasets: [
            {
                label: 'Instagram',
                data: [90, 85, 70, 60, 45, 80],
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: '#6366f1',
                borderWidth: 2,
            },
            {
                label: 'TikTok',
                data: [95, 92, 95, 88, 50, 90],
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                borderColor: '#10b981',
                borderWidth: 2,
            }
        ]
    };

    const socialEngagementOptions = {
        maintainAspectRatio: false,
        scales: {
            r: {
                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                pointLabels: { color: '#94a3b8', font: { size: 10 } },
                ticks: { display: false }
            }
        },
        plugins: {
            legend: { position: 'bottom', labels: { color: '#cbd5e1', usePointStyle: true, boxWidth: 8 } }
        }
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ShoppingCart size={20} color="var(--accent-primary)" />
                        Revenue by Channel
                    </h3>
                    <div style={{ height: '220px', display: 'flex', justifyContent: 'center' }}>
                        <Doughnut
                            data={channelStats}
                            options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#a1a1aa', font: { size: 12 } } } } }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Monitor size={20} color="var(--accent-secondary)" />
                        Device Usage (Traffic)
                    </h3>
                    <div style={{ height: '220px' }}>
                        <Bar
                            data={deviceData}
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
            </div>

            <div className="glass-card">
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Channel Insights</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                    <div style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                        <Globe size={18} color="var(--accent-primary)" style={{ marginBottom: '0.5rem' }} />
                        <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>Direct Organic</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Converting at 5.2%, up 1.2% from last month.</p>
                    </div>
                    <div style={{ padding: '1rem', background: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                        <Smartphone size={18} color="var(--accent-secondary)" style={{ marginBottom: '0.5rem' }} />
                        <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>App Retention</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Highest LTV customers found on Mobile App.</p>
                    </div>
                </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <DollarSign size={20} color="var(--accent-secondary)" />
                        Marketing ROI by Channel
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={channelROIData}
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
                        <Users size={20} color="var(--accent-primary)" />
                        CAC vs. Lifetime Value
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={cacLtvData}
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginTop: '1.5rem' }}>
                {/* Channel Growth Trend */}
                <div className="glass-card" style={{ gridColumn: 'span 5', height: '380px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Channel Growth Momentum</h3>
                    <div style={{ height: '300px' }}>
                        <Line data={growthTrendData} options={growthTrendOptions} />
                    </div>
                </div>

                {/* Acquisition by Region */}
                <div className="glass-card" style={{ gridColumn: 'span 3', height: '380px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Regional Acq. Spread</h3>
                    <div style={{ height: '300px' }}>
                        <PolarArea data={acquisitionRegionData} options={acquisitionRegionOptions} />
                    </div>
                </div>

                {/* Social Engagement */}
                <div className="glass-card" style={{ gridColumn: 'span 4', height: '380px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Social Engagement Radar</h3>
                    <div style={{ height: '300px' }}>
                        <Radar data={socialEngagementData} options={socialEngagementOptions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Channels;
