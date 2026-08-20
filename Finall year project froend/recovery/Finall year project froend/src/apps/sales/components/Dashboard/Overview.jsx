import React, { useState, useEffect } from 'react';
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
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSales = async () => {
            try {
                const authStr = localStorage.getItem('admin_auth');
                const token = authStr ? JSON.parse(authStr).token : '';
                const response = await fetch('http://localhost:8000/api/sales/', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (response.ok) {
                    const data = await response.json();
                    setSales(data);
                }
            } catch (error) {
                console.error("Error fetching sales:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchSales();
    }, []);

    // Aggregations based on DB data
    const productRevenues = {};
    const monthlyIncome = Array(12).fill(0);
    const categoryRevenues = { 'Electronics': 0, 'Home': 0, 'Fashion': 0, 'Sports': 0, 'Other': 0 };
    let totalRevenueSum = 0;
    const paymentMethods = {}; // For Sales Distribution

    sales.forEach(sale => {
        // Handle dates accurately from $date wrapper if present, otherwise raw value
        let dateVal = sale.dateOfPurchase;
        if (dateVal && dateVal.$date) {
            dateVal = dateVal.$date;
        }
        const date = new Date(dateVal || sale.createdAt);

        // Core Aggregation
        productRevenues[sale.productName] = (productRevenues[sale.productName] || 0) + sale.totalAmount;
        totalRevenueSum += sale.totalAmount;

        // Payment Method Aggregation
        const method = sale.paymentMethod || 'Other';
        paymentMethods[method] = (paymentMethods[method] || 0) + sale.totalAmount;

        // Income by month (sellingPrice - costPrice) * quantitySold
        const monthIndex = date.getMonth();
        if (monthIndex >= 0 && monthIndex < 12) {
            const cost = sale.costPriceAtSale || sale.costPrice || 0;
            const sell = sale.sellingPriceAtSale || sale.sellingPrice || 0;
            const qty = sale.quantitySold || 1;
            monthlyIncome[monthIndex] += (sell - cost) * qty;
        }

        // Categorize roughly by product name string matching
        const pName = (sale.productName || '').toLowerCase();
        if(pName.includes('phone') || pName.includes('laptop') || pName.includes('tv')) categoryRevenues['Electronics'] += sale.totalAmount;
        else if(pName.includes('chair') || pName.includes('table') || pName.includes('wood')) categoryRevenues['Home'] += sale.totalAmount;
        else if(pName.includes('shirt') || pName.includes('shoe')) categoryRevenues['Fashion'] += sale.totalAmount;
        else if(pName.includes('ball') || pName.includes('bat')) categoryRevenues['Sports'] += sale.totalAmount;
        else categoryRevenues['Other'] += sale.totalAmount;
    });

    // Determine Top Products dynamically
    const sortedProducts = Object.entries(productRevenues).sort((a,b) => b[1] - a[1]);
    const top5ProductLabels = sortedProducts.slice(0, 5).map(p => p[0]);
    const top5ProductData = sortedProducts.slice(0, 5).map(p => p[1]);

    // Payment Methods Array
    const paymentMethodEntries = Object.entries(paymentMethods).sort((a,b) => b[1] - a[1]);
    const topPaymentLabels = paymentMethodEntries.map(p => p[0]);
    const topPaymentData = paymentMethodEntries.map(p => p[1]);

    // Format Number Helper
    const formatNum = (num) => Number(num || 0).toLocaleString();

    // 1. Revenue Chart Data (Multi-series Area - Mocking week distribution based on total Volume since API only has basic dates)
    const revenueData = {
        labels: ['1', '2', '3', '4', '5'],
        datasets: [
            {
                label: 'Week-1',
                data: [totalRevenueSum*0.05, totalRevenueSum*0.08, totalRevenueSum*0.04, totalRevenueSum*0.09, totalRevenueSum*0.06],
                borderColor: '#a78bfa', backgroundColor: 'rgba(167, 139, 250, 0.2)', fill: true, tension: 0.4, pointRadius: 6, pointBackgroundColor: '#a78bfa',
            },
            {
                label: 'Week-2',
                data: [totalRevenueSum*0.07, totalRevenueSum*0.05, totalRevenueSum*0.11, totalRevenueSum*0.06, totalRevenueSum*0.12],
                borderColor: '#3b82f6', backgroundColor: 'rgba(59, 130, 246, 0.2)', fill: true, tension: 0.4, pointRadius: 6, pointBackgroundColor: '#3b82f6',
            },
            {
                label: 'Week-3',
                data: [totalRevenueSum*0.1, totalRevenueSum*0.12, totalRevenueSum*0.06, totalRevenueSum*0.15, totalRevenueSum*0.11],
                borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.2)', fill: true, tension: 0.4, pointRadius: 6, pointBackgroundColor: '#10b981',
            },
            {
                label: 'Week-4',
                data: [totalRevenueSum*0.12, totalRevenueSum*0.08, totalRevenueSum*0.17, totalRevenueSum*0.1, totalRevenueSum*0.2],
                borderColor: '#f43f5e', backgroundColor: 'rgba(244, 63, 94, 0.2)', fill: true, tension: 0.4, pointRadius: 6, pointBackgroundColor: '#f43f5e',
            }
        ]
    };

    const revenueOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: 'rgba(21, 25, 43, 0.9)', padding: 10, cornerRadius: 8, titleColor: '#fff', bodyColor: '#cbd5e1' }
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#94a3b8', font: { size: 10 } } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 }, stepSize: 50 } }
        }
    };

    // 2. Sales Distribution Data (Donut - Using Payment Methods or Top Regions)
    const distributionData = {
        labels: topPaymentLabels.length ? topPaymentLabels : ['No Data'],
        datasets: [{
            data: topPaymentData.length ? topPaymentData : [1],
            backgroundColor: ['#3b82f6', '#f97316', '#fbbf24', '#8b5cf6', '#10b981'],
            borderWidth: 0, hoverOffset: 10,
        }]
    };

    const distributionOptions = {
        cutout: '70%',
        plugins: { legend: { display: false }, tooltip: { enabled: true } },
        maintainAspectRatio: false
    };

    // 3. Net Income Data (Bar Chart)
    const currentMonth = new Date().getMonth();
    const incomeLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    // Shift the view to show past 7 months roughly
    const displayIndexStart = Math.max(0, currentMonth - 6);
    const displayIndexEnd = currentMonth + 1;
    
    const incomeData = {
        labels: incomeLabels.slice(displayIndexStart, displayIndexEnd),
        datasets: [{
            data: monthlyIncome.slice(displayIndexStart, displayIndexEnd),
            backgroundColor: (context) => context.raw > 0 ? '#3b82f6' : '#8b5cf6',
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
                type: 'line', label: 'Products sold',
                data: Array.from({ length: 40 }, () => Math.random() * (sales.length + 50) + 10),
                borderColor: '#f43f5e', borderWidth: 2, tension: 0.4, pointRadius: 0, fill: false,
            },
            {
                type: 'bar', label: 'Total views',
                data: Array.from({ length: 40 }, () => Math.random() * (sales.length + 100) + 10),
                backgroundColor: 'rgba(59, 130, 246, 0.4)', borderRadius: 4, barPercentage: 0.6,
            }
        ]
    };

    const trendsOptions = {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: true, position: 'top', align: 'start', labels: { color: '#fff', boxWidth: 10, usePointStyle: true, pointStyle: 'circle' } } },
        scales: {
            x: { display: false, grid: { display: false } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 }, callback: (value) => `$${value / 1000}k` } }
        }
    };

    // 5. Top Products Data (Horizontal Bar)
    const topProductsData = {
        labels: top5ProductLabels.length ? top5ProductLabels : ['No Data'],
        datasets: [{
            label: 'Sales ($)',
            data: top5ProductData.length ? top5ProductData : [1],
            backgroundColor: ['rgba(59, 130, 246, 0.8)', 'rgba(167, 139, 250, 0.8)', 'rgba(16, 185, 129, 0.8)', 'rgba(244, 63, 94, 0.8)', 'rgba(251, 191, 36, 0.8)'],
            borderRadius: 6,
        }]
    };

    const topProductsOptions = {
        indexAxis: 'y', responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8', font: { size: 10 } } },
            y: { grid: { display: false }, ticks: { color: '#cbd5e1', font: { size: 11 } } }
        }
    };

    // 6. Customer Growth Data (Line with Gradient)
    const growthData = {
        labels: incomeLabels.slice(displayIndexStart, displayIndexEnd),
        datasets: [{
            label: 'Monthly Growth Volume',
            data: monthlyIncome.slice(displayIndexStart, displayIndexEnd),
            borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', fill: true, tension: 0.4, pointRadius: 4, pointBackgroundColor: '#10b981',
        }]
    };

    const growthOptions = {
        responsive: true, maintainAspectRatio: false,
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
            data: [
                categoryRevenues['Electronics'],
                categoryRevenues['Home'],
                categoryRevenues['Fashion'],
                categoryRevenues['Sports'],
                categoryRevenues['Other']
            ],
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
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { position: 'right', labels: { color: '#94a3b8', font: { size: 10 }, padding: 10, usePointStyle: true } } },
        scales: {
            r: { grid: { color: 'rgba(255, 255, 255, 0.1)' }, angleLines: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { display: false } }
        }
    };

    const timelineItems = [
        { id: 1, user: 'Tyler Boyd', action: 'started following you on X', time: '4 hours ago', icon: UserPlus, color: 'emerald' },
        { id: 2, user: 'Invoice for 30 hours', action: 'of calls has paid', time: '8 hours ago', icon: FileText, color: 'rose' },
        { id: 3, user: 'You\'ve logged in', action: 'on a new device', time: '2 days ago', icon: Lock, color: 'blue' },
        { id: 4, user: 'You\'ve a new message', action: 'on Facebook', time: '3 days ago', icon: MessageSquare, color: 'amber' },
    ];

    if(loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading Sales Data...</div>;

    const navColors = distributionData.datasets[0].backgroundColor;

    return (
        <div className="animate-fade-in" style={{ padding: '0.5rem' }}>
            {/* Top Row: Revenue, Sales Distribution, Net Income */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>

                {/* Revenue Area Chart */}
                <div className="glass-card" style={{ gridColumn: 'span 5', height: '320px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Overall Revenue Velocity</h3>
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
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Sales by Payment</h3>
                        <button className="dropdown-btn">Filter <ChevronDown size={14} /></button>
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
                                <p style={{ fontSize: '1.25rem', fontWeight: '700' }}>${formatNum(totalRevenueSum)}</p>
                                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Revenue</p>
                            </div>
                        </div>
                        <div style={{ flex: 1, paddingLeft: '1rem' }}>
                            {distributionData.labels.map((label, i) => (
                                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: `2px solid ${navColors[i]}` }}></div>
                                        <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{label}</span>
                                    </div>
                                    <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>${formatNum(distributionData.datasets[0].data[i])}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Net Income Bar Chart */}
                <div className="glass-card" style={{ gridColumn: 'span 3', height: '320px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Net Profit Margin</h3>
                        <button className="dropdown-btn">Monthly <ChevronDown size={14} /></button>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '1rem' }}>Total Margin <span style={{ color: '#fff' }}>${formatNum(monthlyIncome.reduce((a,b)=>a+b,0))}</span></p>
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
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Engagement Trends</h3>
                        <button className="dropdown-btn">Last 30 Days <ChevronDown size={14} /></button>
                    </div>
                    <div style={{ height: '280px' }}>
                        <Bar data={trendsData} options={trendsOptions} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: '#94a3b8', fontSize: '10px' }}>
                        <span>Nov 10</span>
                        <span>Dec 10</span>
                    </div>
                </div>

                {/* Timeline Activity Feed */}
                <div className="glass-card" style={{ gridColumn: 'span 3', height: '380px' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>Timeline</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative' }}>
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
                                    width: '32px', height: '32px', borderRadius: '50%',
                                    background: item.color === 'emerald' ? '#10b981' : item.color === 'rose' ? '#f43f5e' : item.color === 'blue' ? '#3b82f6' : '#fbbf24',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 10px rgba(0,0,0,0.3)'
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
                        <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Top Products by DB</h3>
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
                            <h3 style={{ fontSize: '1rem', fontWeight: '600' }}>Historical Growth Margin</h3>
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
                    <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Revenue by Local Category</h3>
                    <div style={{ height: '240px' }}>
                        <PolarArea data={categoryData} options={categoryOptions} />
                    </div>
                </div>
            </div>

            <style>{`
                .glass-card {
                    background: rgba(30, 41, 59, 0.4);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                    border-radius: 12px;
                    padding: 1.5rem;
                    backdrop-filter: blur(10px);
                    display: flex;
                    flex-direction: column;
                }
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
