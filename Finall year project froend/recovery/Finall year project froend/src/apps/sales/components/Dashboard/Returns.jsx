import React from 'react';
import { RotateCcw, AlertCircle, RefreshCw, BarChart2, TrendingDown, MapPin, CreditCard, Clock, PackageX } from 'lucide-react';
import { Pie, Bar, Doughnut, Line } from 'react-chartjs-2';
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

const Returns = () => {
    const returnReasons = {
        labels: ['Defective', 'Wrong Size', 'Not as Described', 'Changed Mind', 'Shipping Damage'],
        datasets: [{
            data: [35, 25, 20, 15, 5],
            backgroundColor: ['#f43f5e', '#6366f1', '#fbbf24', '#10b981', '#8b5cf6'],
            borderWidth: 0,
        }]
    };

    const returnRates = {
        labels: ['Electronics', 'Home', 'Apparel', 'Books', 'Toys'],
        datasets: [{
            label: 'Return Rate (%)',
            data: [8.5, 4.2, 12.8, 1.5, 3.4],
            backgroundColor: 'rgba(244, 63, 94, 0.6)',
            borderColor: '#f43f5e',
            borderWidth: 1,
            borderRadius: 8
        }]
    };

    const returnTrendData = {
        labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [{
            label: 'Avg. Return Rate (%)',
            data: [6.2, 5.8, 8.4, 12.5, 7.2, 5.4],
            borderColor: '#f43f5e',
            backgroundColor: 'rgba(244, 63, 94, 0.1)',
            fill: true,
            tension: 0.4,
        }]
    };

    const regionalReturnData = {
        labels: ['North America', 'Europe', 'Asia-Pacific', 'LATAM', 'Middle East'],
        datasets: [{
            label: 'Returns by Region',
            data: [320, 245, 180, 95, 45],
            backgroundColor: '#8b5cf6',
        }]
    };

    const refundMethodsData = {
        labels: ['Original Payment', 'Store Credit', 'Exchange'],
        datasets: [{
            data: [65, 25, 10],
            backgroundColor: ['#10b981', '#3b82f6', '#f59e0b'],
            borderWidth: 0,
        }]
    };

    const processingTimeData = {
        labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
        datasets: [{
            label: 'Avg Processing Days',
            data: [4.2, 4.5, 3.8, 5.5, 3.2, 2.8],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.2)',
            fill: true,
            tension: 0.4,
            borderWidth: 2
        }]
    };

    const topReturnedProductsData = {
        labels: ['Wireless Earbuds Pro', 'Smart Watch Series 5', 'Ergonomic Chair', 'Yoga Mat Max', 'Bluetooth Speaker'],
        datasets: [{
            label: 'Return Volume',
            data: [145, 120, 95, 80, 65],
            backgroundColor: '#f43f5e',
            borderRadius: 6,
        }]
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertCircle size={20} color="var(--accent-tertiary)" />
                        Return Reasons Breakdown
                    </h3>
                    <div style={{ height: '220px', display: 'flex', justifyContent: 'center' }}>
                        <Pie
                            data={returnReasons}
                            options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#a1a1aa', font: { size: 12 } } } } }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <RotateCcw size={20} color="var(--accent-quaternary)" />
                        Return Rate by Category
                    </h3>
                    <div style={{ height: '220px' }}>
                        <Bar
                            data={returnRates}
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
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Refund Summary</h3>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--border-subtle)' }}>
                    <div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Refunded (MTD)</p>
                        <h4 style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--accent-tertiary)' }}>$4,120.00</h4>
                    </div>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-secondary)', fontSize: '0.875rem', fontWeight: '600' }}>
                            <RefreshCw size={16} /> 15% Reduction
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>vs. Last Month</p>
                    </div>
                    <div style={{ width: '100px', height: '40px' }}>
                        <BarChart2 size={32} color="var(--border-bright)" />
                    </div>
                </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <TrendingDown size={20} color="var(--accent-tertiary)" />
                        Return Rate Trend (Last 6 Months)
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={returnTrendData}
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
                        <MapPin size={20} color="var(--accent-quaternary)" />
                        Regional Return Distribution
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={regionalReturnData}
                            options={{
                                indexAxis: 'y',
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } },
                                    y: { grid: { display: false }, ticks: { color: '#71717a' } }
                                }
                            }}
                        />
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <CreditCard size={20} color="var(--accent-primary)" />
                        Refund Methods
                    </h3>
                    <div style={{ height: '250px', display: 'flex', justifyContent: 'center' }}>
                        <Doughnut
                            data={refundMethodsData}
                            options={{ maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { color: '#a1a1aa' } } } }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={20} color="var(--accent-secondary)" />
                        Return Processing Time
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Line
                            data={processingTimeData}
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
                        <PackageX size={20} color="var(--accent-quaternary)" />
                        Top Returned Products
                    </h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={topReturnedProductsData}
                            options={{
                                indexAxis: 'y',
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } },
                                    y: { grid: { display: false }, ticks: { color: '#71717a' } }
                                }
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Returns;
