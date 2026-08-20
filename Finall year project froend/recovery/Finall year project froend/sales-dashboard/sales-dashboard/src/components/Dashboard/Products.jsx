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
    Filler
} from 'chart.js';
import { Bar, Line, Radar, PolarArea } from 'react-chartjs-2';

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
    Filler
);

const Products = () => {
    const products = [
        { name: 'UltraFlow Smartphone', category: 'Mobile', sales: 450, growth: '+15.4%', price: '$899', color: '#6366f1' },
        { name: 'CloudBook Alpha', category: 'Laptop', sales: 320, growth: '+12.8%', price: '$1299', color: '#10b981' },
        { name: 'NeonGlow 4K TV', category: 'Home', sales: 215, growth: '+8.2%', price: '$749', color: '#f43f5e' },
        { name: 'PureSound ANC', category: 'Audio', sales: 184, growth: '-2.1%', price: '$249', color: '#fbbf24' },
        { name: 'WatchPro Series 2', category: 'Wearable', sales: 156, growth: '+22.5%', price: '$399', color: '#8b5cf6' },
    ];

    const categoryBarData = {
        labels: ['Mobile', 'Laptops', 'Home', 'Audio', 'Wearables'],
        datasets: [
            {
                label: 'Sales Revenue ($k)',
                data: [420.5, 315.2, 192.8, 110.4, 85.6],
                backgroundColor: 'rgba(99, 102, 241, 0.6)',
                borderColor: '#6366f1',
                borderWidth: 1,
                borderRadius: 8,
            }
        ]
    };

    const marginData = {
        labels: ['Smartphone', 'Laptop', 'TV', 'Audio', 'Wearable'],
        datasets: [
            {
                label: 'Revenue',
                data: [899, 1299, 749, 249, 399],
                backgroundColor: 'rgba(99, 102, 241, 0.5)',
                borderColor: '#6366f1',
                borderWidth: 1,
            },
            {
                label: 'Profit Margin',
                data: [320, 450, 210, 85, 140],
                backgroundColor: 'rgba(16, 185, 129, 0.5)',
                borderColor: '#10b981',
                borderWidth: 1,
            }
        ]
    };

    const inventoryData = {
        labels: ['In Stock', 'Reserved', 'Reorder Point'],
        datasets: [{
            data: [65, 25, 10],
            backgroundColor: ['#10b981', '#6366f1', '#f43f5e'],
            borderWidth: 0,
        }]
    };

    // 4. Product Satisfaction (Radar)
    const satisfactionData = {
        labels: ['Quality', 'Value', 'Design', 'Features', 'Support', 'Reliability'],
        datasets: [
            {
                label: 'UltraFlow Smartphone',
                data: [95, 80, 98, 92, 85, 90],
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                borderColor: '#6366f1',
                borderWidth: 2,
                pointBackgroundColor: '#6366f1',
            },
            {
                label: 'CloudBook Alpha',
                data: [88, 92, 85, 88, 90, 85],
                backgroundColor: 'rgba(16, 185, 129, 0.2)',
                borderColor: '#10b981',
                borderWidth: 2,
                pointBackgroundColor: '#10b981',
            }
        ]
    };

    const satisfactionOptions = {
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

    // 5. Category Churn Rate (Polar Area)
    const churnData = {
        labels: ['Mobile', 'Laptop', 'Home', 'Audio', 'Wearables'],
        datasets: [{
            data: [12, 8, 15, 22, 10],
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

    const churnOptions = {
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 10 }, usePointStyle: true } }
        },
        scales: {
            r: {
                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                ticks: { display: false }
            }
        }
    };

    // 6. Top Product Revenue Trend (Line)
    const trendData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'UltraFlow Smartphone Revenue',
            data: [380, 420, 450, 410, 480, 520],
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#6366f1',
        }]
    };

    const trendOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#94a3b8' } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' }, title: { display: true, text: 'Revenue ($k)', color: '#94a3b8', font: { size: 10 } } }
        }
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Top Selling Products</h3>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                                    <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500' }}>Product Name</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500' }}>Category</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500' }}>Units Sold</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500' }}>Growth</th>
                                    <th style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem', fontWeight: '500' }}>Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((p, idx) => (
                                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-subtle)', transition: '0.2s' }}>
                                        <td style={{ padding: '1rem', fontSize: '0.9rem', fontWeight: '500' }}>{p.name}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--border-bright)' }}>
                                                {p.category}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', fontSize: '0.9rem' }}>{p.sales}</td>
                                        <td style={{ padding: '1rem', fontSize: '0.9rem', color: p.growth.startsWith('+') ? 'var(--accent-secondary)' : 'var(--accent-tertiary)' }}>{p.growth}</td>
                                        <td style={{ padding: '1rem', fontSize: '0.9rem', fontWeight: '600' }}>{p.price}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Category Performance</h3>
                    <div style={{ height: '300px' }}>
                        <Bar
                            data={categoryBarData}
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
                    <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>* Mobile revenue accounts for 38% of total current quarter sales.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Margin Analysis (per Unit)</h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={marginData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { position: 'bottom', labels: { color: '#a1a1aa' } } },
                                scales: {
                                    x: { grid: { display: false }, ticks: { color: '#71717a' } },
                                    y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } }
                                }
                            }}
                        />
                    </div>
                </div>

                <div className="glass-card">
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Inventory Health</h3>
                    <div style={{ height: '250px' }}>
                        <Bar
                            data={{
                                labels: ['Overall Stock Level'],
                                datasets: [
                                    { label: 'Current', data: [78], backgroundColor: '#10b981', borderRadius: 10 },
                                    { label: 'Target', data: [100], backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 10 }
                                ]
                            }}
                            options={{
                                indexAxis: 'y',
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    x: { display: false, max: 100 },
                                    y: { grid: { display: false }, ticks: { color: '#71717a' } }
                                }
                            }}
                        />
                        <div style={{ marginTop: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Supply Chain Risk</span>
                                <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'var(--accent-secondary)' }}>Low</span>
                            </div>
                            <div style={{ height: '6px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: '3px' }}>
                                <div style={{ width: '20%', height: '100%', background: 'var(--accent-secondary)', borderRadius: '3px' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginTop: '2rem' }}>
                {/* Product Satisfaction (Radar) */}
                <div className="glass-card" style={{ gridColumn: 'span 4', height: '400px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Product Satisfaction Index</h3>
                    <div style={{ height: '320px' }}>
                        <Radar data={satisfactionData} options={satisfactionOptions} />
                    </div>
                </div>

                {/* Top Product Trend (Line) */}
                <div className="glass-card" style={{ gridColumn: 'span 5', height: '400px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Flagship Performance Trend</h3>
                    <div style={{ height: '320px' }}>
                        <Line data={trendData} options={trendOptions} />
                    </div>
                </div>

                {/* Category Churn (Polar Area) */}
                <div className="glass-card" style={{ gridColumn: 'span 3', height: '400px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Category Returns Rate</h3>
                    <div style={{ height: '320px' }}>
                        <PolarArea data={churnData} options={churnOptions} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
