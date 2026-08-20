import React from 'react';
import './Dashboard.css';
import StatCard from './StatCard';
import SegmentChart from './SegmentChart';
import LifetimeValueChart from './LifetimeValueChart';
import TopSegmentsList from './TopSegmentsList';
import AiOffers from './AiOffers';
import ProductAffinity from './ProductAffinity';
import { Users, Repeat, Clock, DollarSign } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="dashboard-layout animate-fade-in">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1>Customer Insights</h1>
                    <p className="text-muted">Analyze your customer base to drive loyalty and revenue</p>
                </div>
                <div className="flex gap-3">
                    <select className="glass-select">
                        <option>Last 30 Days</option>
                        <option>Last Quarter</option>
                        <option>This Year</option>
                        <option>All Time</option>
                    </select>
                    <button className="primary-btn">Download Report</button>
                </div>
            </div>

            <div className="grid grid-cols-4 mb-6">
                <StatCard
                    title="Total Customers"
                    value="24,592"
                    trend="+12.5%"
                    isPositive={true}
                    icon={Users}
                    colorClass="text-blue"
                />
                <StatCard
                    title="Repeat Purchase Rate"
                    value="42.8%"
                    trend="+5.2%"
                    isPositive={true}
                    icon={Repeat}
                    colorClass="text-purple"
                />
                <StatCard
                    title="Avg Order Frequency"
                    value="2.4x/mo"
                    trend="-0.3%"
                    isPositive={false}
                    icon={Clock}
                    colorClass="text-orange"
                />
                <StatCard
                    title="Avg Lifetime Value"
                    value="$1,240"
                    trend="+18.4%"
                    isPositive={true}
                    icon={DollarSign}
                    colorClass="text-green"
                />
            </div>

            <div className="grid grid-cols-3 mb-6 gap-6">
                <div className="glass-card col-span-2 relative group overflow-hidden">
                    {/* Decorative background element */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full opacity-5 group-hover:opacity-10 filter blur-3xl transition-opacity duration-500 pointer-events-none -mr-32 -mt-32"></div>
                    <h2 className="mb-2 relative z-10">Customer Lifetime Value & CAC Trend</h2>
                    <p className="text-muted text-sm mb-4 relative z-10">Monitoring the cost of acquiring a customer vs their long-term value.</p>
                    <div className="relative z-10">
                        <LifetimeValueChart />
                    </div>
                </div>
                <div className="glass-card relative group overflow-hidden flex flex-col">
                    {/* Decorative background element */}
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500 rounded-full opacity-5 group-hover:opacity-10 filter blur-3xl transition-opacity duration-500 pointer-events-none -ml-24 -mb-24"></div>
                    <h2 className="mb-2 relative z-10">Segments by Demographics</h2>
                    <p className="text-muted text-sm mb-4 relative z-10">Distribution of customers by age groups.</p>
                    <div className="flex-1 flex flex-col justify-center relative z-10">
                        <SegmentChart />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-3 mb-6 gap-6">
                <div className="glass-card flex flex-col">
                    <h2 className="mb-4">Top Performing Segments</h2>
                    <div className="flex-1 overflow-y-auto pr-2 custom-scroll">
                        <TopSegmentsList />
                    </div>
                </div>

                <div className="glass-card flex flex-col" style={{ background: 'linear-gradient(145deg, rgba(19, 25, 37, 0.9), rgba(19, 25, 37, 0.7))', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="m-0 flex items-center gap-2">
                            <span className="text-gradient">AI Generated Offers</span>
                        </h2>
                        <span className="badge ai-badge-sm">✨ Active</span>
                    </div>
                    <p className="text-muted text-sm mb-4">Smart promotions targeting specific high-value segments.</p>
                    <div className="flex-1 overflow-y-auto pr-2 custom-scroll">
                        <AiOffers />
                    </div>
                </div>

                <div className="glass-card flex flex-col">
                    <h2 className="mb-4">Frequently Bought Together</h2>
                    <div className="flex-1 overflow-y-auto pr-2 custom-scroll">
                        <ProductAffinity />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
