import React from 'react';
import {
    UserPlus,
    FileText,
    Lock,
    MessageSquare,
    ChevronDown,
    MoreVertical
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler,
    ArcElement,
    RadialLinearScale
} from 'chart.js';
import { Line, Doughnut, Bar, PolarArea } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler,
    ArcElement,
    RadialLinearScale
);

const Overview = () => {
    // 1. Revenue Chart Data (Multi-series Area)
    const revenueData = {
        labels: ['1', '2', '3', '4', '5'], // Week days or points
        datasets: [
            {
                label: 'Week-1',
                data: [20, 45, 30, 60, 40],
                borderColor: '#a78bfa',
                backgroundColor: 'rgba(167, 139, 250, 0.2)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#a78bfa',
            },
            {
                label: 'Week-2',
                data: [40, 20, 80, 40, 90],
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#3b82f6',
            },
            {
                label: 'Week-3',
                data: [60, 90, 40, 110, 70],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#10b981',
            },
            {
                label: 'Week-4',
                data: [80, 50, 120, 80, 150],
                borderColor: '#f43f5e',
                backgroundColor: 'rgba(244, 63, 94, 0.2)',
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointBackgroundColor: '#f43f5e',
            }
        ]
    };

    const revenueOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(21, 25, 43, 0.9)',
                padding: 10,
                cornerRadius: 8,
                titleColor: '#fff',
                bodyColor: '#cbd5e1',
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#94a3b8', font: { size: 10 } }
            },
            y: {
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { color: '#94a3b8', font: { size: 10 }, stepSize: 50 }
            }
        }
    };

    // 2. Sales Distribution Data (Donut)
    const distributionData = {
        labels: ['Spain', 'Germany', 'France', 'Italy'],
        datasets: [{
            data: [4260, 3970, 3454, 2390],
            backgroundColor: ['#3b82f6', '#f97316', '#fbbf24', '#8b5cf6'],
            borderWidth: 0,
            hoverOffset: 10,
        }]
    };

    const distributionOptions = {
        cutout: '70%',
        plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
        },
        maintainAspectRatio: false
    };

    // 3. Net Income Data (Bar Chart)
    const incomeData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [{
            data: [3500, 2000, -2500, 1500, 4800, -1800, 1200],
            backgroundColor: (context) => {
                const val = context.raw;
                return val > 0 ? '#3b82f6' : '#8b5cf6';
            },
            borderRadius: 6,
        }]
    };

    const incomeOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 10 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } }
        }
    };

    // 4. Trends Data (Mixed Bar/Line)
    const trendsData = {
        labels: Array.from({ length: 40 }, (_, i) => i),
        datasets: [
            {
                type: 'line',
                label: 'Products sold',
                data: Array.from({ length: 40 }, () => Math.random() * 10000 + 5000),
                borderColor: '#f43f5e',
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0,
                fill: false,
            },
            {
                type: 'bar',
                label: 'Total views',
                data: Array.from({ length: 40 }, () => Math.random() * 15000 + 5000),
                backgroundColor: 'rgba(59, 130, 246, 0.4)',
                borderRadius: 4,
                barPercentage: 0.6,
            }
        ]
    };

    const trendsOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'top',
                align: 'start',
                labels: { color: '#fff', boxWidth: 10, usePointStyle: true, pointStyle: 'circle' }
            }
        },
        scales: {
            x: {
                display: false,
                grid: { display: false }
            },
            y: {
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: {
                    color: '#94a3b8',
                    font: { size: 10 },
                    callback: (value) => `$${value / 1000}k`
                }
            }
        }
    };

    // 5. Top Products Data (Horizontal Bar)
    const topProductsData = {
        labels: ['MacBook Pro', 'iPhone 15', 'iPad Air', 'Watch Series 9', 'AirPods Pro'],
        datasets: [{
            label: 'Sales ($)',
            data: [45000, 38000, 25000, 18000, 12000],
            backgroundColor: [
                'rgba(59, 130, 246, 0.8)',
                'rgba(167, 139, 250, 0.8)',
                'rgba(16, 185, 129, 0.8)',
                'rgba(244, 63, 94, 0.8)',
                'rgba(251, 191, 36, 0.8)'
            ],
            borderRadius: 6,
        }]
    };

    const topProductsOptions = {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } },
            y: { grid: { display: false }, ticks: { color: '#cbd5e1', font: { size: 11 } } }
        }
    };

    // 6. Customer Growth Data (Line with Gradient)
    const growthData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'New Customers',
            data: [120, 250, 180, 420, 380, 560],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#10b981',
        }]
    };

    const growthOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } }
        }
    };

    // 7. Category Revenue (Polar Area)
    const categoryData = {
        labels: ['Electronics', 'Home', 'Fashion', 'Sports', 'Other'],
        datasets: [{
            data: [45, 25, 15, 10, 5],
            backgroundColor: [
                'rgba(59, 130, 246, 0.6)',
                'rgba(167, 139, 250, 0.6)',
                'rgba(16, 185, 129, 0.6)',
                'rgba(244, 63, 94, 0.6)',
                'rgba(251, 191, 36, 0.6)'
            ],
            borderWidth: 0,
        }]
    };

    const categoryOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'right',
                labels: { color: '#94a3b8', font: { size: 10 }, padding: 10, usePointStyle: true }
            }
        },
        scales: {
            r: {
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                ticks: { display: false }
            }
        }
    };

    const timelineItems = [
        { id: 1, user: 'Tyler Boyd', action: 'started following you on X', time: '4 hours ago', icon: UserPlus, color: 'emerald' },
        { id: 2, user: 'Invoice for 30 hours', action: 'of calls has paid', time: '8 hours ago', icon: FileText, color: 'rose' },
        { id: 3, user: 'You\'ve logged in', action: 'on a new device', time: '2 days ago', icon: Lock, color: 'blue' },
        { id: 4, user: 'You\'ve a new message', action: 'on Facebook', time: '3 days ago', icon: MessageSquare, color: 'amber' },
    ];

    return (
        <div className="animate-fade-in" style={{ padding: '0.5rem' }}>
            {/* Top Row: Revenue, Sales Distribution, Net Income */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>

                {/* Revenue Area Chart */}
                <div className="glass-card" style={{ gridColumn: 'span 5', height: '320px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Revenue</h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button className="dropdown-btn">November <ChevronDown size={14} /></button>
                        </div>
                    </div>
                    <div style={{ height: '230px' }}>
                        <Line data={revenueData} options={revenueOptions} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: '#94a3b8', fontSize: '10px' }}>
                        <span>50k</span><span>80k</span><span>90k</span><span>100k</span><span>200k</span>
                    </div>
                </div>

                {/* Sales Distribution Donut */}
                <div className="glass-card" style={{ gridColumn: 'span 4', height: '320px', position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Sales Distribution</h3>
                        <button className="dropdown-btn">Europe <ChevronDown size={14} /></button>
                    </div>
                    <div style={{ display: 'flex', height: '220px', alignItems: 'center' }}>
                        <div style={{ width: '180px', height: '180px', position: 'relative' }}>
                            <Doughnut data={distributionData} options={distributionOptions} />
                            <div style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                textAlign: 'center'
                            }}>
                                <p style={{ fontSize: '1.25rem', fontWeight: '700' }}>230,900</p>
                                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Sales</p>
                            </div>
                        </div>
                        <div style={{ flex: 1, paddingLeft: '1rem' }}>
                            {distributionData.labels.map((label, i) => (
                                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: `2px solid ${distributionData.datasets[0].backgroundColor[i]}` }}></div>
                                        <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{label}</span>
                                    </div>
                                    <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>{distributionData.datasets[0].data[i]} Sales</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Net Income Bar Chart */}
                <div className="glass-card" style={{ gridColumn: 'span 3', height: '320px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Net Income</h3>
                        <button className="dropdown-btn">Monthly <ChevronDown size={14} /></button>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '1rem' }}>Avg. <span style={{ color: '#fff' }}>$5,309</span></p>
                    <div style={{ height: '200px' }}>
                        <Bar data={incomeData} options={incomeOptions} />
                    </div>
                </div>
            </div>

            {/* Bottom Row: Trends and Timeline */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>

                {/* Trends Mixed Chart */}
                <div className="glass-card" style={{ gridColumn: 'span 9', height: '380px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Trends</h3>
                        <button className="dropdown-btn">Last 30 Days <ChevronDown size={14} /></button>
                    </div>
                    <div style={{ height: '280px' }}>
                        <Bar data={trendsData} options={trendsOptions} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: '#94a3b8', fontSize: '10px' }}>
                        <span>Nov 10, 2019</span>
                        <span>Dec 10, 2019</span>
                    </div>
                </div>

                {/* Timeline Activity Feed */}
                <div className="glass-card" style={{ gridColumn: 'span 3', height: '380px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Timeline</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
                        {/* Thread line */}
                        <div style={{
                            position: 'absolute',
                            top: '10px',
                            left: '16px',
                            bottom: '40px',
                            width: '2px',
                            background: 'rgba(255, 255, 255, 0.1)'
                        }}></div>

                        {timelineItems.map((item) => (
                            <div key={item.id} style={{ display: 'flex', gap: '1.25rem', position: 'relative', zIndex: 1 }}>
                                <div style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    background: item.color === 'emerald' ? '#10b981' : item.color === 'rose' ? '#f43f5e' : item.color === 'blue' ? '#3b82f6' : '#fbbf24',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    boxShadow: '0 0 10px rgba(0,0,0,0.3)'
                                }}>
                                    <item.icon size={16} color="white" />
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.9rem', color: '#fff' }}>
                                        <span style={{ fontWeight: '600' }}>{item.user}</span>, {item.action}
                                    </p>
                                    <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.25rem' }}>{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Third Row: New Charts (Top Products, Growth, Category) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginTop: '1.5rem' }}>

                {/* Top Products */}
                <div className="glass-card" style={{ gridColumn: 'span 4', height: '320px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Top Products</h3>
                        <MoreVertical size={16} style={{ color: '#94a3b8' }} />
                    </div>
                    <div style={{ height: '240px' }}>
                        <Bar data={topProductsData} options={topProductsOptions} />
                    </div>
                </div>

                {/* Customer Growth */}
                <div className="glass-card" style={{ gridColumn: 'span 5', height: '320px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Customer Growth</h3>
                            <p style={{ fontSize: '0.75rem', color: '#10b981' }}>+24% from last month</p>
                        </div>
                        <button className="dropdown-btn">H1 2024 <ChevronDown size={14} /></button>
                    </div>
                    <div style={{ height: '220px' }}>
                        <Line data={growthData} options={growthOptions} />
                    </div>
                </div>

                {/* Revenue by Category */}
                <div className="glass-card" style={{ gridColumn: 'span 3', height: '320px' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Revenue by Category</h3>
                    <div style={{ height: '240px' }}>
                        <PolarArea data={categoryData} options={categoryOptions} />
                    </div>
                </div>
            </div>

            <style>{`
        .dropdown-btn {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: #fff;
          padding: 0.4rem 0.75rem;
          font-size: 0.75rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.2s;
        }
        .dropdown-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: var(--accent-primary);
        }
      `}</style>
        </div>
    );
};

export default Overview;
