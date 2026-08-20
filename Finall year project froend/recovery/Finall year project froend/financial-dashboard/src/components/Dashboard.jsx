import React from 'react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell, PieChart, Pie, Legend, ComposedChart, Line, LineChart
} from 'recharts';
import {
    TrendingUp, TrendingDown, DollarSign, Users, Briefcase, Calendar,
    ArrowUpRight, ArrowDownLeft, AlertCircle, Info, Zap, Clock, CreditCard
} from 'lucide-react';
import { motion } from 'framer-motion';

// --- MOCK DATA ---
const cashflowData = [
    { name: '08:00', value: 45000 }, { name: '10:00', value: 52000 },
    { name: '12:00', value: 48000 }, { name: '14:00', value: 61000 },
    { name: '16:00', value: 55000 }, { name: '18:00', value: 67000 },
    { name: '20:00', value: 72000 },
];

const revenueExpenseData = [
    { month: 'Jan', revenue: 4000, expense: 2400 }, { month: 'Feb', revenue: 3000, expense: 1398 },
    { month: 'Mar', revenue: 2000, expense: 9800 }, { month: 'Apr', revenue: 2780, expense: 3908 },
    { month: 'May', revenue: 1890, expense: 4800 }, { month: 'Jun', revenue: 2390, expense: 3800 },
    { month: 'Jul', revenue: 3490, expense: 4300 },
];

const forecastingData = [
    { month: 'Jul', actual: 3490, forecast: 3490 }, { month: 'Aug', actual: null, forecast: 4200 },
    { month: 'Sep', actual: null, forecast: 4800 }, { month: 'Oct', actual: null, forecast: 5100 },
    { month: 'Nov', actual: null, forecast: 5900 }, { month: 'Dec', actual: null, forecast: 6500 },
];

const pnlData = [
    { month: 'Jul', grossProfit: 80000, netProfit: 45000 }, { month: 'Aug', grossProfit: 85000, netProfit: 49000 },
    { month: 'Sep', grossProfit: 82000, netProfit: 41000 }, { month: 'Oct', grossProfit: 95000, netProfit: 55000 },
    { month: 'Nov', grossProfit: 105000, netProfit: 62000 }, { month: 'Dec', grossProfit: 120000, netProfit: 78000 },
];

const budgetVsActualData = [
    { category: 'Marketing', budget: 15000, actual: 18000 }, { category: 'R&D', budget: 25000, actual: 22000 },
    { category: 'Ops', budget: 30000, actual: 31500 }, { category: 'Sales', budget: 20000, actual: 19500 },
];

const arAgingData = [
    { name: '0-30 Days', value: 45000, color: '#10B981' },
    { name: '31-60 Days', value: 25000, color: '#F59E0B' },
    { name: '61-90 Days', value: 12000, color: '#F97316' },
    { name: '90+ Days', value: 8500, color: '#EF4444' }
];

const expenseBreakdownData = [
    { name: 'Payroll', value: 45000, color: '#8B5CF6' },
    { name: 'Marketing', value: 25000, color: '#10B981' },
    { name: 'Software', value: 15000, color: '#F59E0B' },
    { name: 'Operations', value: 10000, color: '#EF4444' },
    { name: 'Travel', value: 5000, color: '#3B82F6' },
];

const revenueChannelData = [
    { channel: 'Direct Sales', value: 125000, color: '#8B5CF6' },
    { channel: 'Partners', value: 85000, color: '#10B981' },
    { channel: 'Online Store', value: 210000, color: '#3B82F6' },
    { channel: 'Referral', value: 45000, color: '#F59E0B' },
];

const monthlyCashflowData = [
    { month: 'Jan', cashIn: 120000, cashOut: 90000 },
    { month: 'Feb', cashIn: 135000, cashOut: 95000 },
    { month: 'Mar', cashIn: 140000, cashOut: 110000 },
    { month: 'Apr', cashIn: 130000, cashOut: 105000 },
    { month: 'May', cashIn: 155000, cashOut: 120000 },
    { month: 'Jun', cashIn: 160000, cashOut: 115000 }
];

const profitLossBreakdownData = [
    { month: 'Jan', cogs: 40000, opEx: 35000, netProfit: 45000 },
    { month: 'Feb', cogs: 42000, opEx: 40000, netProfit: 53000 },
    { month: 'Mar', cogs: 45000, opEx: 42000, netProfit: 53000 },
    { month: 'Apr', cogs: 41000, opEx: 39000, netProfit: 50000 },
];

const scenarioForecastingData = [
    { month: 'Jul', baseCase: 3490, bestCase: 3490, worstCase: 3490 },
    { month: 'Aug', baseCase: 4200, bestCase: 4500, worstCase: 3800 },
    { month: 'Sep', baseCase: 4800, bestCase: 5300, worstCase: 4100 },
    { month: 'Oct', baseCase: 5100, bestCase: 5900, worstCase: 4300 },
    { month: 'Nov', baseCase: 5900, bestCase: 6800, worstCase: 4900 },
    { month: 'Dec', baseCase: 6500, bestCase: 7800, worstCase: 5200 },
];

const dsoData = [
    { month: 'Jan', dso: 32 }, { month: 'Feb', dso: 35 },
    { month: 'Mar', dso: 31 }, { month: 'Apr', dso: 28 },
    { month: 'May', dso: 25 }, { month: 'Jun', dso: 22 },
];

const apAgingData = [
    { name: '0-30 Days', value: 35000, color: '#10B981' },
    { name: '31-60 Days', value: 15000, color: '#F59E0B' },
    { name: '61-90 Days', value: 8000, color: '#F97316' },
    { name: '90+ Days', value: 6200, color: '#EF4444' }
];

const marginData = [
    { month: 'Jan', margin: 15 }, { month: 'Feb', margin: 18 },
    { month: 'Mar', margin: 16 }, { month: 'Apr', margin: 19 },
    { month: 'May', margin: 22 }, { month: 'Jun', margin: 25 },
    { month: 'Jul', margin: 28 },
];

const cashBalanceData = [
    { month: 'Jan', balance: 250000 }, { month: 'Feb', balance: 290000 },
    { month: 'Mar', balance: 320000 }, { month: 'Apr', balance: 345000 },
    { month: 'May', balance: 380000 }, { month: 'Jun', balance: 425000 }
];

const revenueProductData = [
    { name: 'SaaS Subs', value: 350000, color: '#8B5CF6' },
    { name: 'Consulting', value: 120000, color: '#10B981' },
    { name: 'Training', value: 80000, color: '#F59E0B' },
    { name: 'Other', value: 30000, color: '#6366F1' },
];

const ebitdaData = [
    { month: 'Jan', ebitda: 60000, netIncome: 45000 },
    { month: 'Feb', ebitda: 70000, netIncome: 53000 },
    { month: 'Mar', ebitda: 72000, netIncome: 53000 },
    { month: 'Apr', ebitda: 68000, netIncome: 50000 },
];

const varianceData = [
    { category: 'Q1', variance: 5.2 }, { category: 'Q2', variance: -2.1 },
    { category: 'Q3', variance: 4.8 }, { category: 'Q4', variance: 8.5 }
];

const topCustomersData = [
    { name: 'Acme Corp', value: 45000 },
    { name: 'Global Tech', value: 28000 },
    { name: 'Stark Ind.', value: 15000 },
    { name: 'Wayne Ent.', value: 12000 },
    { name: 'Oscp', value: 8500 }
];

const topSuppliersData = [
    { name: 'Cloud Services', value: 22000 },
    { name: 'Marketing Agency', value: 15000 },
    { name: 'Office Leasing', value: 12000 },
    { name: 'Legal Firm', value: 8000 },
    { name: 'Logistics', value: 5000 }
];

const runwayData = [
    { month: 'Jan', runway: 12.5, burn: 45000 }, { month: 'Feb', runway: 11.8, burn: 48000 },
    { month: 'Mar', runway: 11.2, burn: 52000 }, { month: 'Apr', runway: 10.5, burn: 55000 },
    { month: 'May', runway: 14.2, burn: 46000 }, { month: 'Jun', runway: 13.8, burn: 49000 }
];

const cacLtvData = [
    { month: 'Jan', cac: 120, ltv: 1800 }, { month: 'Feb', cac: 115, ltv: 1850 },
    { month: 'Mar', cac: 130, ltv: 1900 }, { month: 'Apr', cac: 125, ltv: 1950 },
    { month: 'May', cac: 110, ltv: 2100 }, { month: 'Jun', cac: 105, ltv: 2200 }
];

const opLeverageData = [
    { quarter: 'Q1', revenueGrowth: 15, opIncomeGrowth: 22 },
    { quarter: 'Q2', revenueGrowth: 18, opIncomeGrowth: 28 },
    { quarter: 'Q3', revenueGrowth: 20, opIncomeGrowth: 35 },
    { quarter: 'Q4', revenueGrowth: 25, opIncomeGrowth: 45 }
];

const pipelineData = [
    { stage: 'Leads', value: 1000, fill: '#8B5CF6' },
    { stage: 'Qualified', value: 800, fill: '#3B82F6' },
    { stage: 'Proposals', value: 600, fill: '#10B981' },
    { stage: 'Negotiation', value: 400, fill: '#F59E0B' },
    { stage: 'Closed Won', value: 250, fill: '#EF4444' }
];

const discountCaptureData = [
    { month: 'Jan', captured: 3500, lost: 500 }, { month: 'Feb', captured: 3800, lost: 400 },
    { month: 'Mar', captured: 4100, lost: 300 }, { month: 'Apr', captured: 4200, lost: 250 },
    { month: 'May', captured: 4500, lost: 200 }, { month: 'Jun', captured: 4800, lost: 150 }
];

const badDebtData = [
    { month: 'Jan', provision: 2000, actual: 1800 }, { month: 'Feb', provision: 2200, actual: 2100 },
    { month: 'Mar', provision: 2100, actual: 1500 }, { month: 'Apr', provision: 2300, actual: 2400 },
    { month: 'May', provision: 2500, actual: 2000 }, { month: 'Jun', provision: 2400, actual: 1900 }
];

const Dashboard = ({ activeTab = 'Overview' }) => {
    return (
        <div className="dashboard-grid">
            {/* 1. Financial Overview */}
            {activeTab === 'Overview' && (
                <>
                    <KPICard title="Total Revenue" value="$845,230" trend="+12.5%" up icon={<DollarSign color="var(--secondary)" />} className="col-3" />
                    <KPICard title="Net Profit" value="$212,400" trend="+8.2%" up icon={<TrendingUp color="var(--primary)" />} className="col-3" />
                    <KPICard title="Operating Costs" value="$180,200" trend="+5.1%" icon={<TrendingDown color="var(--danger)" />} className="col-3" />
                    <KPICard title="Cash on Hand" value="$350,100" trend="+2.4%" up icon={<Briefcase color="var(--accent)" />} className="col-3" />
                </>
            )}

            {/* 2. Realtime Cashflow */}
            {(activeTab === 'Overview' || activeTab === 'Cashflow') && (
                <section className={`glass-card ${activeTab === 'Overview' ? 'col-8' : 'col-12'}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>Real-time Cashflow</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Live monitoring of liquidity over the day</p>
                        </div>
                        <span style={{ padding: '0.25rem 0.75rem', borderRadius: '20px', background: 'var(--bg-main)', fontSize: '0.75rem', border: '1px solid var(--glass-border)' }}>Today</span>
                    </div>
                    <div style={{ height: activeTab === 'Overview' ? '300px' : '500px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={cashflowData}>
                                <defs>
                                    <linearGradient id="colorCashflow" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorCashflow)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* Alerts & Insights Panel */}
            {activeTab === 'Overview' && (
                <section className="glass-card col-4">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Zap size={20} color="var(--primary)" /> AI Strategic Insights
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <InsightItem type="warning" message="Sales dropped 12% this week compared to last month average." time="2 mins ago" />
                        <InsightItem type="info" message="Marketing expenses increased by 20% due to the new product launch campaign." time="1 hour ago" />
                        <InsightItem type="success" message="Product A demand rising. Predicted stock out in 14 days based on current velocity." time="3 hours ago" />
                        <InsightItem type="warning" message="Overdue payments from 3 key clients require immediate follow-up." time="5 hours ago" />
                    </div>
                </section>
            )}

            {/* 3. Revenue & Expense Analysis */}
            {(activeTab === 'Overview' || activeTab === 'Revenue & Exp') && (
                <section className={`glass-card ${activeTab === 'Overview' ? 'col-6' : 'col-8'}`}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Revenue & Expense Analysis</h3>
                    <div style={{ height: activeTab === 'Overview' ? '300px' : '400px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={revenueExpenseData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="revenue" name="Revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="expense" name="Expense" fill="var(--danger)" radius={[4, 4, 0, 0]} opacity={0.6} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* Expense Breakdown Pie Chart */}
            {(activeTab === 'Overview' || activeTab === 'Revenue & Exp') && (
                <section className={`glass-card ${activeTab === 'Overview' ? 'col-6' : 'col-4'}`}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Expense Breakdown</h3>
                    <div style={{ height: activeTab === 'Overview' ? '300px' : '400px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={expenseBreakdownData}
                                    cx="50%"
                                    cy="45%"
                                    innerRadius={activeTab === 'Overview' ? 60 : 80}
                                    outerRadius={activeTab === 'Overview' ? 80 : 110}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {expenseBreakdownData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} itemStyle={{ color: 'var(--text-primary)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* Revenue By Channel Bar Chart */}
            {(activeTab === 'Revenue & Exp') && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Revenue by Channel</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={revenueChannelData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="channel" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                    {revenueChannelData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* 4. Profit and Loss Trend */}
            {(activeTab === 'Overview' || activeTab === 'P&L Reports') && (
                <section className={`glass-card ${activeTab === 'Overview' ? 'col-6' : 'col-12'}`}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Profit & Loss Trend</h3>
                    <div style={{ height: activeTab === 'Overview' ? '300px' : '500px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={pnlData}>
                                <defs>
                                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Area type="monotone" dataKey="grossProfit" name="Gross Profit" stroke="var(--text-secondary)" fillOpacity={0} strokeDasharray="4 4" />
                                <Area type="monotone" dataKey="netProfit" name="Net Profit" stroke="var(--secondary)" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* 6. Budget vs Actual */}
            {(activeTab === 'Overview' || activeTab === 'Revenue & Exp' || activeTab === 'P&L Reports') && (
                <section className={`glass-card ${activeTab === 'Overview' ? 'col-6' : 'col-12'}`}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Budget vs Actual</h3>
                    <div style={{ height: activeTab === 'Overview' ? '300px' : '500px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={budgetVsActualData} layout="vertical" margin={{ left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                                <XAxis type="number" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis type="category" dataKey="category" stroke="var(--text-primary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="budget" name="Budget allocated" fill="rgba(255,255,255,0.1)" radius={[0, 4, 4, 0]} barSize={20} />
                                <Bar dataKey="actual" name="Actual spent" fill="var(--accent)" radius={[0, 4, 4, 0]} barSize={20} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* 5. Financial Forecasting */}
            {(activeTab === 'Overview' || activeTab === 'Forecasting') && (
                <section className={`glass-card ${activeTab === 'Overview' ? 'col-6' : 'col-12'}`}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Predictive Forecasting</h3>
                    <div style={{ height: activeTab === 'Overview' ? '300px' : '500px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={forecastingData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Line type="monotone" dataKey="actual" name="Actual Performance" stroke="var(--secondary)" strokeWidth={3} dot={{ r: 4 }} />
                                <Area type="monotone" dataKey="forecast" name="AI Forecast" stroke="var(--primary)" fill="var(--primary-glow)" strokeDasharray="5 5" strokeWidth={3} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* 7. Accounts Receivable */}
            {(activeTab === 'Overview' || activeTab === 'Accounts Rec') && (
                <section className={`glass-card ${activeTab === 'Overview' ? 'col-8' : 'col-12'}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.25rem' }}>Accounts Receivable</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Money owed by customers</p>
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
                        <div className="metric-box">
                            <p className="metric-title">Pending Invoices</p>
                            <p className="metric-value">142</p>
                        </div>
                        <div className="metric-box">
                            <p className="metric-title">Average Payment Time</p>
                            <p className="metric-value">18 Days</p>
                        </div>
                        <div className="metric-box">
                            <p className="metric-title">Outstanding Balance</p>
                            <p className="metric-value" style={{ color: 'var(--accent)' }}>$90,500</p>
                        </div>
                    </div>

                    {/* AR Aging Report Chart */}
                    <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Aging Report</h4>
                    <div style={{ height: activeTab === 'Overview' ? '220px' : '400px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={arAgingData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                    {arAgingData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* 8. Accounts Payable */}
            {(activeTab === 'Overview' || activeTab === 'Accounts Pay') && (
                <section className={`glass-card ${activeTab === 'Overview' ? 'col-4' : 'col-12'}`}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.25rem' }}>Accounts Payable</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Money owed to suppliers</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="metric-box">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <p className="metric-title">Total Payables</p>
                                <Briefcase size={16} color="var(--primary)" />
                            </div>
                            <p className="metric-value">$64,200</p>
                        </div>
                        <div className="metric-box">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <p className="metric-title">Supplier Payments Due (Next 7 days)</p>
                                <Clock size={16} color="var(--accent)" />
                            </div>
                            <p className="metric-value">$18,450</p>
                        </div>
                        <div className="metric-box" style={{ borderColor: 'rgba(239, 68, 68, 0.3)', background: 'rgba(239, 68, 68, 0.05)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <p className="metric-title" style={{ color: 'var(--danger)' }}>Overdue Payments</p>
                                <AlertCircle size={16} color="var(--danger)" />
                            </div>
                            <p className="metric-value" style={{ color: 'var(--danger)' }}>$4,100</p>
                        </div>
                    </div>

                    <button className="btn-primary" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center' }}>
                        Review AP Schedule
                    </button>
                </section>
            )}

            {/* --- EXTRA DETAILED CHARTS (Only in specific tabs) --- */}
            {activeTab === 'Cashflow' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>6-Month Cash In vs Cash Out</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyCashflowData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="cashIn" name="Cash In" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={30} />
                                <Bar dataKey="cashOut" name="Cash Out" fill="var(--accent)" radius={[4, 4, 0, 0]} barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Revenue & Exp' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Operating Margin Trend (%)</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={marginData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Line type="monotone" dataKey="margin" name="Operating Margin" stroke="var(--primary)" strokeWidth={3} dot={{ r: 5, fill: 'var(--primary)', stroke: 'var(--bg-card)' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'P&L Reports' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Monthly Income Statement Stack</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={profitLossBreakdownData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="cogs" stackId="a" name="COGS" fill="var(--danger)" opacity={0.8} />
                                <Bar dataKey="opEx" stackId="a" name="Operating Expenses" fill="var(--accent)" />
                                <Bar dataKey="netProfit" stackId="a" name="Net Profit" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Forecasting' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Scenario Analysis (Best vs Base vs Worst)</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={scenarioForecastingData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Line type="monotone" dataKey="bestCase" name="Best Case" stroke="var(--secondary)" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                                <Line type="monotone" dataKey="baseCase" name="Base Case" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4 }} />
                                <Line type="monotone" dataKey="worstCase" name="Worst Case" stroke="var(--danger)" strokeWidth={2} strokeDasharray="4 4" dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Accounts Rec' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Days Sales Outstanding (DSO) Trend</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={dsoData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Line type="monotone" dataKey="dso" name="DSO (Days)" stroke="#F59E0B" strokeWidth={3} dot={{ r: 5, fill: '#F59E0B' }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Accounts Pay' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Accounts Payable Aging</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={apAgingData} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                                <XAxis type="number" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <YAxis type="category" dataKey="name" stroke="var(--text-primary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="value" name="Value" radius={[0, 4, 4, 0]} barSize={25}>
                                    {apAgingData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* --- EVEN MORE CHARTS --- */}
            {activeTab === 'Cashflow' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Cumulative Cash Balance Trend</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={cashBalanceData}>
                                <defs>
                                    <linearGradient id="colorCashBal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Area type="monotone" dataKey="balance" name="Cash Balance" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorCashBal)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Revenue & Exp' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Revenue by Product/Service</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={revenueProductData}
                                    cx="50%" cy="50%"
                                    innerRadius={80} outerRadius={120}
                                    paddingAngle={5} dataKey="value"
                                >
                                    {revenueProductData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'P&L Reports' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>EBITDA vs Net Income</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={ebitdaData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="ebitda" name="EBITDA" fill="var(--primary)" opacity={0.8} radius={[4, 4, 0, 0]} />
                                <Line type="monotone" dataKey="netIncome" name="Net Income" stroke="var(--accent)" strokeWidth={3} dot={{ r: 4 }} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Forecasting' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Forecast Variance (%)</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={varianceData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="category" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="variance" name="Variance %" radius={[4, 4, 0, 0]}>
                                    {varianceData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.variance >= 0 ? 'var(--primary)' : 'var(--danger)'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Accounts Rec' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Top 5 Customers by Outstanding Balance</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topCustomersData} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                                <XAxis type="number" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <YAxis type="category" dataKey="name" stroke="var(--text-primary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="value" name="Outstanding Balance" fill="#3B82F6" radius={[0, 4, 4, 0]} barSize={25} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Accounts Pay' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Top 5 Suppliers by Payable Balance</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topSuppliersData} layout="vertical" margin={{ top: 0, right: 30, left: 30, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                                <XAxis type="number" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <YAxis type="category" dataKey="name" stroke="var(--text-primary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="value" name="Payable Balance" fill="#8B5CF6" radius={[0, 4, 4, 0]} barSize={25} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {/* --- LEVEL 4 ULTIMATE CHARTS --- */}
            {activeTab === 'Cashflow' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Cash Runway vs Burn Rate</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={runwayData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis yAxisId="left" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}m`} />
                                <YAxis yAxisId="right" orientation="right" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar yAxisId="right" dataKey="burn" name="Burn Rate" fill="var(--danger)" opacity={0.7} barSize={30} radius={[4, 4, 0, 0]} />
                                <Line yAxisId="left" type="monotone" dataKey="runway" name="Runway (Months)" stroke="var(--secondary)" strokeWidth={4} dot={{ r: 6 }} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Revenue & Exp' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>CAC vs LTV Ratio Growth</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={cacLtvData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="ltv" name="Lifetime Value (LTV)" fill="var(--primary)" barSize={40} radius={[4, 4, 0, 0]} />
                                <Line type="monotone" dataKey="cac" name="Acquisition Cost (CAC)" stroke="var(--danger)" strokeWidth={3} dot={{ r: 5 }} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'P&L Reports' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Operating Leverage</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={opLeverageData}>
                                <defs>
                                    <linearGradient id="colorRevGr" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="quarter" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Area type="monotone" dataKey="opIncomeGrowth" name="Op Income Growth %" stroke="var(--primary)" fill="transparent" strokeWidth={3} strokeDasharray="5 5" />
                                <Area type="monotone" dataKey="revenueGrowth" name="Revenue Growth %" stroke="var(--secondary)" fill="url(#colorRevGr)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Forecasting' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Sales Pipeline Conversion</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={pipelineData} layout="vertical" margin={{ left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                                <XAxis type="number" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis type="category" dataKey="stage" stroke="var(--text-primary)" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Bar dataKey="value" name="Volume" radius={[0, 4, 4, 0]} barSize={30}>
                                    {pipelineData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Accounts Pay' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Early Payment Discount Capture</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={discountCaptureData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Bar dataKey="captured" stackId="a" name="Discounts Captured" fill="var(--primary)" />
                                <Bar dataKey="lost" stackId="a" name="Discounts Lost (Missed Date)" fill="rgba(239, 68, 68, 0.4)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

            {activeTab === 'Accounts Rec' && (
                <section className="glass-card col-12">
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Bad Debt Provision vs Actual Write-offs</h3>
                    <div style={{ height: '350px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={badDebtData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                                <XAxis dataKey="month" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                                <Tooltip contentStyle={{ background: 'var(--bg-sidebar)', border: '1px solid var(--glass-border)', borderRadius: '10px' }} />
                                <Legend wrapperStyle={{ fontSize: '12px' }} />
                                <Line type="step" dataKey="provision" name="Provisioned Allowance" stroke="var(--accent)" strokeWidth={2} dot={false} strokeDasharray="5 5" />
                                <Line type="monotone" dataKey="actual" name="Actual Written-Off" stroke="var(--danger)" strokeWidth={3} dot={{ r: 5 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </section>
            )}

        </div>
    );
};

// Subcomponents
const KPICard = ({ title, value, trend, up, icon, className }) => (
    <motion.div whileHover={{ y: -5 }} className={`glass-card ${className} kpi-card`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{ background: 'var(--bg-main)', padding: '0.5rem', borderRadius: '10px', border: '1px solid var(--glass-border)' }}>
                {icon}
            </div>
            <div className={`kpi-trend ${up ? 'trend-up' : 'trend-down'}`}>
                {up ? <ArrowUpRight size={16} /> : <ArrowDownLeft size={16} />}
                {trend}
            </div>
        </div>
        <div style={{ marginTop: '1rem' }}>
            <p className="kpi-label">{title}</p>
            <p className="kpi-value">{value}</p>
        </div>
    </motion.div>
);

const InsightItem = ({ type, message, time }) => {
    const getColors = () => {
        if (type === 'warning') return { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.2)', icon: <AlertCircle color="#EF4444" size={18} /> };
        if (type === 'success') return { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.2)', icon: <TrendingUp color="#10B981" size={18} /> };
        return { bg: 'rgba(139, 92, 246, 0.1)', border: 'rgba(139, 92, 246, 0.2)', icon: <Info color="#8B5CF6" size={18} /> };
    };
    const colors = getColors();

    return (
        <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', background: colors.bg, border: `1px solid ${colors.border}`, display: 'flex', gap: '0.75rem' }}>
            <div style={{ marginTop: '2px' }}>{colors.icon}</div>
            <div>
                <p style={{ fontSize: '0.875rem', lineHeight: 1.4, color: 'var(--text-primary)' }}>{message}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{time}</p>
            </div>
        </div>
    );
};

export default Dashboard;

