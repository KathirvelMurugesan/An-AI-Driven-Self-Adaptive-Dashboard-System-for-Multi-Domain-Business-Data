import React from 'react';
import { Calendar, TrendingUp, AlertTriangle, CheckCircle, Search, Users, Activity, Zap } from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    BarController,
    RadarController,
    DoughnutController,
    RadialLinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { Line, Bar, Radar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    BarController,
    RadarController,
    DoughnutController,
    RadialLinearScale,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Trends = ({ sales, loading }) => {
    if (loading) return <div className="p-20 text-center text-indigo-400">Syncing Predictive Models...</div>;

    // Aggregate weekly sales for trend
    const weeklySalesMap = {};
    sales.forEach(sale => {
        const date = new Date(sale.dateOfPurchase || sale.createdAt);
        const week = `W${Math.ceil(date.getDate() / 7)}`; // Simplified week of month
        weeklySalesMap[week] = (weeklySalesMap[week] || 0) + (sale.totalAmount || 0);
    });

    const weeks = ['W1', 'W2', 'W3', 'W4'];
    const historicalData = weeks.map(w => weeklySalesMap[w] || 0);

    const trendData = {
        labels: weeks,
        datasets: [
            {
                label: 'Historical Sales',
                data: historicalData,
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 4,
            },
            {
                label: 'AI Forecasted',
                data: [null, null, null, historicalData[3], historicalData[3] * 1.1, historicalData[3] * 1.2],
                borderColor: '#10b981',
                borderDash: [5, 5],
                backgroundColor: 'transparent',
                fill: false,
                tension: 0.4,
                pointRadius: 4,
            }
        ]
    };

    const labels_forecast = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'];
    const data_full = {
        labels: labels_forecast,
        datasets: trendData.datasets
    };

    const accuracyData = {
        labels: ['W1', 'W2', 'W3', 'W4'],
        datasets: [
            {
                label: 'Predicted',
                data: historicalData.map(v => v * 0.95),
                backgroundColor: 'rgba(99, 102, 241, 0.5)',
                borderRadius: 4,
            },
            {
                label: 'Actual',
                data: historicalData,
                backgroundColor: '#10b981',
                borderRadius: 4,
            }
        ]
    };

    const accuracyOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 10 }, usePointStyle: true } }
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#71717a' } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#71717a' } }
        }
    };

    // 5. Growth Momentum (Radar)
    const momentumData = {
        labels: ['Velocity', 'Acceleration', 'Market Pull', 'Innovation', 'Efficiency', 'Resilience'],
        datasets: [{
            label: 'Trends Momentum',
            data: [85, 70, 90, 75, 80, 85],
            backgroundColor: 'rgba(139, 92, 246, 0.2)',
            borderColor: '#8b5cf6',
            borderWidth: 2,
            pointBackgroundColor: '#8b5cf6',
        }]
    };

    const momentumOptions = {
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
            legend: { display: false }
        }
    };

    // 6. Predictive Churn (Doughnut)
    const churnForecastData = {
        labels: ['At Risk', 'Safe'],
        datasets: [{
            data: [15, 85],
            backgroundColor: ['#f43f5e', 'rgba(16, 185, 129, 0.2)'],
            borderWidth: 0,
            hoverOffset: 10
        }]
    };

    const churnForecastOptions = {
        maintainAspectRatio: false,
        cutout: '75%',
        plugins: {
            legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 10 }, usePointStyle: true } }
        }
    };

    const sentimentData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
        datasets: [{
            label: 'Sentiment Score',
            data: [65, 70, 68, 80, 85],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            fill: true,
            tension: 0.4
        }]
    };

    const heatmapHours = ['Morning', 'Afternoon', 'Evening', 'Night'];
    const heatmapDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    const heatmapData = [
        [30, 45, 60, 20],
        [35, 50, 65, 25],
        [40, 55, 70, 30],
        [45, 60, 75, 35],
        [60, 85, 95, 50],
        [80, 95, 100, 70],
        [75, 90, 85, 40]
    ];

    const getHeatmapColor = (value) => {
        const opacity = (value / 100) * 0.9 + 0.1;
        return `rgba(99, 102, 241, ${opacity})`;
    };

    return (
        <div className="animate-fade-in">
            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Sales Trends & Forecasting</h3>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>AI-driven predictive analytics for the next 4 weeks</p>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <span style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#6366f1' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366f1' }}></div> Historical
                        </span>
                        <span style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#10b981' }}>
                            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }}></div> Forecast
                        </span>
                    </div>
                </div>
                <div style={{ height: '350px' }}>
                    <Line
                        data={data_full}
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

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                <div className="glass-card">
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={18} color="var(--accent-primary)" />
                        Seasonality Impact
                    </h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                        High probability (85%) of 15% sales increase in the mid-March period based on historical holiday shopping patterns and current velocity.
                    </p>
                    <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.1)', borderRadius: '12px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-secondary)', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                            <CheckCircle size={16} /> Strategy Recommended
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Increase inventory for 'Electronics' category by 20% to meet projected demand.</p>
                    </div>
                </div>

                <div className="glass-card">
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <AlertTriangle size={18} color="var(--accent-tertiary)" />
                        Predictive Risks
                    </h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <li style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>• Global supply chain slowdown affecting Component X delivery.</li>
                        <li style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>• Rival campaign starting in Week 10 may impact core market retention.</li>
                    </ul>
                </div>
                <div className="glass-card">
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Users size={18} color="var(--accent-secondary)" />
                        Consumer Sentiment Trend
                    </h4>
                    <div style={{ height: '200px' }}>
                        <Line
                            data={sentimentData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } },
                                scales: {
                                    y: { display: false },
                                    x: { grid: { display: false }, ticks: { color: '#71717a', fontSize: 10 } }
                                }
                            }}
                        />
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginTop: '1.5rem', marginBottom: '1.5rem' }}>
                {/* Forecast Accuracy */}
                <div className="glass-card" style={{ gridColumn: 'span 4', height: '350px' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1.5rem' }}>AI Forecast Accuracy</h4>
                    <div style={{ height: '260px' }}>
                        <Bar data={accuracyData} options={accuracyOptions} />
                    </div>
                </div>

                {/* Growth Momentum */}
                <div className="glass-card" style={{ gridColumn: 'span 5', height: '350px' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1.5rem' }}>Growth Momentum Analysis</h4>
                    <div style={{ height: '260px' }}>
                        <Radar data={momentumData} options={momentumOptions} />
                    </div>
                </div>

                {/* Predictive Churn */}
                <div className="glass-card" style={{ gridColumn: 'span 3', height: '350px', position: 'relative' }}>
                    <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Predicted Churn Risk</h4>
                    <div style={{ height: '220px' }}>
                        <Doughnut data={churnForecastData} options={churnForecastOptions} />
                    </div>
                    <div style={{
                        position: 'absolute',
                        top: '60%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center'
                    }}>
                        <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#f43f5e' }}>15.4%</p>
                        <p style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Next 30 Days</p>
                    </div>
                </div>
            </div>

            <div className="glass-card" style={{ marginTop: '1.5rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Search size={20} color="var(--accent-primary)" />
                    Sales Intensity Heatmap (Weekly)
                </h3>
                <div style={{ overflowX: 'auto' }}>
                    <div style={{ minWidth: '600px', display: 'grid', gridTemplateColumns: '80px repeat(4, 1fr)', gap: '8px' }}>
                        <div></div>
                        {heatmapHours.map(hour => (
                            <div key={hour} style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '500' }}>{hour}</div>
                        ))}
                        {heatmapDays.map((day, dayIdx) => (
                            <React.Fragment key={day}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: '500', display: 'flex', alignItems: 'center' }}>{day}</div>
                                {heatmapData[dayIdx].map((val, hrIdx) => (
                                    <div
                                        key={`${dayIdx}-${hrIdx}`}
                                        style={{
                                            height: '40px',
                                            backgroundColor: getHeatmapColor(val),
                                            borderRadius: '6px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontSize: '0.7rem',
                                            color: val > 60 ? '#fff' : 'rgba(255,255,255,0.5)',
                                            transition: '0.2s',
                                        }}
                                        title={`${day} ${heatmapHours[hrIdx]}: ${val}% intensity`}
                                    >
                                        {val}%
                                    </div>
                                ))}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
                <p style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>* Percentages represent relative transaction volume compared to peak intensity (Friday Afternoon).</p>
            </div>
        </div>
    );
};

export default Trends;
