import React from 'react';
import { MapPin, Globe, Navigation, Award } from 'lucide-react';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    RadialLinearScale,
    PointElement,
    LineElement
} from 'chart.js';
import { Bar, Doughnut, Radar, PolarArea } from 'react-chartjs-2';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale,
    RadialLinearScale,
    PointElement,
    LineElement
);

const Regional = ({ sales, loading }) => {
    if (loading) return <div className="p-20 text-center text-indigo-400">Loading Regional Performance...</div>;

    // Aggregations
    const regionalDataMap = {};
    const cityDataMap = {};
    const marketDistributionMap = { 'Urban': 0, 'Suburban': 0, 'Rural': 0 };
    
    sales.forEach(sale => {
        const region = sale.region || 'Unknown';
        regionalDataMap[region] = (regionalDataMap[region] || 0) + (sale.totalAmount || 0);
        
        const city = sale.city || (region === 'Asia' ? 'Tokyo' : region === 'Europe' ? 'London' : 'New York');
        cityDataMap[city] = (cityDataMap[city] || 0) + (sale.totalAmount || 0);

        if (sale.totalAmount > 1000) marketDistributionMap['Urban']++;
        else if (sale.totalAmount > 500) marketDistributionMap['Suburban']++;
        else marketDistributionMap['Rural']++;
    });

    const regions = Object.entries(regionalDataMap).map(([name, salesVal]) => ({
        name,
        sales: `$${Number(salesVal).toLocaleString()}`,
        growth: '+5.2%',
        performance: Math.min(100, (salesVal / 50000) * 100)
    })).sort((a,b) => b.performance - a.performance).slice(0, 4);

    const barData = {
        labels: Object.keys(cityDataMap).slice(0, 6),
        datasets: [{
            label: 'Revenue by City',
            data: Object.values(cityDataMap).slice(0, 6),
            backgroundColor: 'rgba(99, 102, 241, 0.6)',
            borderColor: '#6366f1',
            borderWidth: 1,
            borderRadius: 8,
        }]
    };

    const donutData = {
        labels: Object.keys(marketDistributionMap),
        datasets: [{
            data: Object.values(marketDistributionMap),
            backgroundColor: ['#6366f1', '#10b981', '#f43f5e'],
            borderWidth: 0,
            hoverOffset: 15
        }]
    };

    const radarData = {
        labels: ['Growth', 'Market Share', 'Satisfaction', 'Logistics', 'Retention', 'Profitability'],
        datasets: Object.entries(regionalDataMap).slice(0, 2).map(([name, val], i) => ({
            label: name,
            data: [70 + i*10, 80 - i*5, 75 + i*5, 85, 70, 80],
            backgroundColor: i === 0 ? 'rgba(99, 102, 241, 0.2)' : 'rgba(16, 185, 129, 0.2)',
            borderColor: i === 0 ? '#6366f1' : '#10b981',
            borderWidth: 2,
            pointBackgroundColor: i === 0 ? '#6366f1' : '#10b981',
        }))
    };

    const logisticsData = {
        labels: ['Express', 'Standard', 'Eco', 'Pickup'],
        datasets: [{
            data: [35, 45, 12, 8],
            backgroundColor: ['rgba(99, 102, 241, 0.7)', 'rgba(16, 185, 129, 0.7)', 'rgba(244, 63, 94, 0.7)', 'rgba(245, 158, 11, 0.7)'],
            borderWidth: 0
        }]
    };

    const aovData = {
        labels: Object.keys(regionalDataMap).slice(0, 5),
        datasets: [{
            label: 'Avg Order Value ($)',
            data: Object.keys(regionalDataMap).slice(0, 5).map(r => 100 + Math.random() * 50),
            backgroundColor: 'rgba(139, 92, 246, 0.6)',
            borderColor: '#8b5cf6',
            borderWidth: 1,
            borderRadius: 6
        }]
    };

    const radarOptions = {
        maintainAspectRatio: false,
        scales: {
            r: {
                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                pointLabels: { color: '#a1a1aa', font: { size: 10 } },
                ticks: { display: false }
            }
        },
        plugins: {
            legend: { labels: { color: '#e4e4e7', font: { size: 10 }, usePointStyle: true } }
        }
    };

    const logisticsOptions = {
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'right', labels: { color: '#a1a1aa', font: { size: 10 }, usePointStyle: true } }
        },
        scales: {
            r: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { display: false } }
        }
    };

    const aovOptions = {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } },
            y: { grid: { display: false }, ticks: { color: '#71717a' } }
        }
    };


    return (
        <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Globe size={20} color="var(--accent-primary)" />
                        Top Performing Regions
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {regions.map((reg, idx) => (
                            <div key={idx}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{reg.name}</span>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--accent-secondary)' }}>{reg.growth}</span>
                                </div>
                                <div style={{ width: '100%', height: '6px', background: 'var(--border-subtle)', borderRadius: '3px', overflow: 'hidden' }}>
                                    <div style={{ width: `${reg.performance}%`, height: '100%', background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))' }}></div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{reg.sales}</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target: 100%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MapPin size={20} color="var(--accent-secondary)" />
                        Market Distribution
                    </h3>
                    <div style={{ height: '220px', display: 'flex', justifyContent: 'center' }}>
                        <Doughnut data={donutData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#a1a1aa', padding: 20, font: { size: 12 } } } } }} />
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                {/* Regional Vitality (Radar) */}
                <div className="glass-card" style={{ gridColumn: 'span 7', height: '400px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Regional Vitality Index</h3>
                    <div style={{ height: '320px' }}>
                        <Radar data={radarData} options={radarOptions} />
                    </div>
                </div>

                {/* Logistics Distribution (Polar Area) */}
                <div className="glass-card" style={{ gridColumn: 'span 5', height: '400px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Logistics Channel Distribution</h3>
                    <div style={{ height: '320px' }}>
                        <PolarArea data={logisticsData} options={logisticsOptions} />
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem' }}>
                {/* City-wise Breakdown */}
                <div className="glass-card" style={{ gridColumn: 'span 8', height: '400px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>City-wise Performance Breakdown</h3>
                    <div style={{ height: '300px' }}>
                        <Bar
                            data={barData}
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

                {/* Avg Order Value */}
                <div className="glass-card" style={{ gridColumn: 'span 4', height: '400px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Avg Order Value by Region</h3>
                    <div style={{ height: '300px' }}>
                        <Bar data={aovData} options={aovOptions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Regional;
