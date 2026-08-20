import React, { useState, useEffect } from 'react';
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
    { name: '12:00', value: 48001 }, { name: '14:00', value: 61000 },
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
    { month: 'Jul', grossProfit: 80010, netProfit: 45000 }, { month: 'Aug', grossProfit: 85000, netProfit: 49000 },
    { month: 'Sep', grossProfit: 82000, netProfit: 41000 }, { month: 'Oct', grossProfit: 95000, netProfit: 55000 },
    { month: 'Nov', grossProfit: 105000, netProfit: 62000 }, { month: 'Dec', grossProfit: 120000, netProfit: 78001 },
];

const budgetVsActualData = [
    { category: 'Marketing', budget: 15000, actual: 18001 }, { category: 'R&D', budget: 25000, actual: 22000 },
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
    { name: '61-90 Days', value: 8001, color: '#F97316' },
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
    { month: 'May', balance: 380010 }, { month: 'Jun', balance: 425000 }
];

const revenueProductData = [
    { name: 'SaaS Subs', value: 350000, color: '#8B5CF6' },
    { name: 'Consulting', value: 120000, color: '#10B981' },
    { name: 'Training', value: 80010, color: '#F59E0B' },
    { name: 'Other', value: 30000, color: '#6366F1' },
];

const ebitdaData = [
    { month: 'Jan', ebitda: 60000, netIncome: 45000 },
    { month: 'Feb', ebitda: 70000, netIncome: 53000 },
    { month: 'Mar', ebitda: 72000, netIncome: 53000 },
    { month: 'Apr', ebitda: 68001, netIncome: 50000 },
];

const varianceData = [
    { category: 'Q1', variance: 5.2 }, { category: 'Q2', variance: -2.1 },
    { category: 'Q3', variance: 4.8 }, { category: 'Q4', variance: 8.5 }
];

const topCustomersData = [
    { name: 'Acme Corp', value: 45000 },
    { name: 'Global Tech', value: 28001 },
    { name: 'Stark Ind.', value: 15000 },
    { name: 'Wayne Ent.', value: 12000 },
    { name: 'Oscp', value: 8500 }
];

const topSuppliersData = [
    { name: 'Cloud Services', value: 22000 },
    { name: 'Marketing Agency', value: 15000 },
    { name: 'Office Leasing', value: 12000 },
    { name: 'Legal Firm', value: 8001 },
    { name: 'Logistics', value: 5000 }
];

const runwayData = [
    { month: 'Jan', runway: 12.5, burn: 45000 }, { month: 'Feb', runway: 11.8, burn: 48001 },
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
  const [finances, setFinances] = useState([]);
  const [stats, setStats] = useState({ income: 0, expense: 0, asset: 0, liability: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFinance = async () => {
      try {
        const authStr = localStorage.getItem('admin_auth');
        const token = authStr ? JSON.parse(authStr).token : '';
        if (!token) {
            setError("Authentication required. Please log in.");
            setLoading(false);
            return;
        }
        const headers = { 'Authorization': `Bearer ${token}` };

        const [finRes, statsRes] = await Promise.all([
          fetch('http://localhost:8001/api/finance/', { headers }),
          fetch('http://localhost:8001/api/finance/dashboard/stats', { headers })
        ]);

        if (finRes.status === 401 || statsRes.status === 401) {
            setError("Session expired. Please log in again.");
        } else {
            if (finRes.ok) setFinances(await finRes.json());
            if (statsRes.ok) setStats(await statsRes.json());
        }
      } catch (error) {
        console.error("Error fetching finance data:", error);
        setError("Network error. Please check if the backend is running.");
      } finally {
        setLoading(false);
      }
    };
    fetchFinance();
  }, []);

  if (loading) return <div className="p-20 text-center text-gray-500">Syncing Ledger...</div>;
  if (error) return (
    <div className="p-20 text-center text-rose-400">
        <AlertCircle className="mx-auto mb-4" size={48} />
        <p className="text-xl font-bold">{error}</p>
        <button 
            onClick={() => window.location.href = '/login'}
            className="mt-6 px-6 py-2 bg-indigo-500 text-white rounded-xl font-bold hover:bg-indigo-600 transition-colors"
        >
            Go to Login
        </button>
    </div>
  );

    // --- Dynamic Aggregation Logic ---
    const monthlyData = {}; // For Revenue & Expense, P&L, Forecasting
    const categoryTotals = {}; // For Expense Breakdown
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    const hourlyCashflow = Array(7).fill(0).map((_, i) => ({
        name: `${8 + i * 2}:00`,
        value: 0
    }));

    finances.forEach(item => {
        const date = new Date(item.transactionDate || item.createdAt);
        const month = date.toLocaleString('default', { month: 'short' });
        const type = (item.type || '').toLowerCase();
        
        // 1. Monthly Revenue & Expense
        if (!monthlyData[month]) {
            monthlyData[month] = { month, revenue: 0, expense: 0, netProfit: 0, cashIn: 0, cashOut: 0 };
        }
        if (type === 'income' || type === 'revenue') {
            monthlyData[month].revenue += item.amount;
            monthlyData[month].cashIn += item.amount;
        } else if (type === 'expense') {
            monthlyData[month].expense += item.amount;
            monthlyData[month].cashOut += item.amount;
            
            // 2. Expense Breakdown
            const cat = item.category || 'Other';
            categoryTotals[cat] = (categoryTotals[cat] || 0) + item.amount;
        }
        monthlyData[month].netProfit = monthlyData[month].revenue - monthlyData[month].expense;

        // 3. Hourly Cashflow (Today)
        const itemDateStr = date.toISOString().split('T')[0];
        if (itemDateStr === todayStr) {
            const hour = date.getHours();
            const index = Math.floor((hour - 8) / 2);
            if (index >= 0 && index < 7) {
                hourlyCashflow[index].value += (type === 'income' ? item.amount : -item.amount);
            }
        }
    });

    // Convert objects to arrays for charts
    const sortedMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const revenueExpenseData = Object.values(monthlyData).sort((a, b) => sortedMonths.indexOf(a.month) - sortedMonths.indexOf(b.month));
    const pnlData = revenueExpenseData.map(m => ({ month: m.month, grossProfit: m.revenue, netProfit: m.netProfit }));
    const monthlyCashflowData = revenueExpenseData.map(m => ({ month: m.month, cashIn: m.cashIn, cashOut: m.cashOut }));
    
    const expenseBreakdownData = Object.entries(categoryTotals).map(([name, value], i) => ({
        name,
        value,
        color: ['#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#3B82F6'][i % 5]
    }));

    // Cumulative value for area chart
    let cumulative = stats.asset - stats.liability; // Starting balance
    hourlyCashflow.forEach(h => {
        cumulative += h.value;
        h.value = cumulative;
    });

    // Fallbacks for empty data to avoid broken charts
    const finalRevenueExpenseData = revenueExpenseData.length ? revenueExpenseData : [{ month: 'No Data', revenue: 0, expense: 0 }];
    const finalExpenseBreakdownData = expenseBreakdownData.length ? expenseBreakdownData : [{ name: 'No Data', value: 1, color: '#333' }];
    const finalMonthlyCashflowData = monthlyCashflowData.length ? monthlyCashflowData : [{ month: 'No Data', cashIn: 0, cashOut: 0 }];


    if (loading) return <div className="p-20 text-center text-gray-500">Syncing Ledger...</div>;

    return (
        <div className="space-y-8">
            {/* 1. Financial Overview Metrics */}
            {activeTab === 'Overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <KPICard title="TOTAL REVENUE" value={`$${stats.income.toLocaleString()}`} trend="+12.5%" up icon={<DollarSign size={20} className="text-emerald-400" />} />
                    <KPICard title="NET PROFIT" value={`$${(stats.income - stats.expense).toLocaleString()}`} trend="+8.2%" up icon={<TrendingUp size={20} className="text-indigo-400" />} />
                    <KPICard title="OPERATING COSTS" value={`$${stats.expense.toLocaleString()}`} trend="+5.1%" icon={<TrendingDown size={20} className="text-rose-400" />} />
                    <KPICard title="LIQUIDITY" value={`$${(stats.income - stats.expense + stats.asset - stats.liability).toLocaleString()}`} trend="+2.4%" up icon={<Briefcase size={20} className="text-amber-400" />} />
                </div>
            )}

            {/* 2. Main Analytics Row (Side-by-Side in Overview) */}
            {activeTab === 'Overview' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Real-time Cashflow (2/3) */}
                    <div className="lg:col-span-2 bg-[#15181E] border border-white/5 rounded-[32px] p-8 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="flex justify-between items-center mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1">Real-time Cashflow</h3>
                                <p className="text-slate-500 text-sm">Live monitoring of liquidity over the day</p>
                            </div>
                            <span className="px-4 py-1.5 rounded-full bg-[#0B0F13] text-slate-400 text-xs font-medium border border-white/5 shadow-inner">Today</span>
                        </div>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={hourlyCashflow}>
                                    <defs>
                                        <linearGradient id="colorCashflow" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#818CF8" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                    <XAxis dataKey="name" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} dy={10} />
                                    <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} dx={-10} />
                                    <Tooltip
                                        contentStyle={{ background: '#15181E', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.3)' }}
                                        itemStyle={{ color: '#818CF8' }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#818CF8" strokeWidth={3} fillOpacity={1} fill="url(#colorCashflow)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* AI Strategic Insights (1/3) */}
                    <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-8 shadow-2xl overflow-hidden flex flex-col">
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
                            <Zap size={22} className="text-indigo-400" fill="currentColor" /> AI Strategic Insights
                        </h3>
                        <div className="space-y-5 overflow-y-auto custom-scrollbar pr-2 flex-1">
                            <InsightItem type="warning" message="Sales dropped 12% this week compared to last month average." time="2 mins ago" />
                            <InsightItem type="info" message="Marketing expenses increased by 20% due to the new product launch campaign." time="1 hour ago" />
                            <InsightItem type="success" message="Product A demand rising. Predicted stock out in 14 days based on current velocity." time="3 hours ago" />
                            <InsightItem type="warning" message="Overdue payments from 3 key clients require immediate follow-up." time="5 hours ago" />
                        </div>
                    </div>
                </div>
            ) : (
                /* Focused Section Views for other tabs */
                <div className="grid grid-cols-1 gap-8">
                    {/* Re-use existing components logic but with modernized cards */}
                    {activeTab === 'Cashflow' && (
                        <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-8">
                            <h3 className="text-xl font-bold text-white mb-8">6-Month Cash In vs Cash Out</h3>
                            <div className="h-[450px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={finalMonthlyCashflowData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                        <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                        <Tooltip contentStyle={{ background: '#15181E', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }} />
                                        <Legend wrapperStyle={{ paddingTop: '20px' }} />
                                        <Bar dataKey="cashIn" name="Cash In" fill="#818CF8" radius={[6, 6, 0, 0]} barSize={24} />
                                        <Bar dataKey="cashOut" name="Cash Out" fill="#F472B6" radius={[6, 6, 0, 0]} barSize={24} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Revenue & Exp' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-8">
                                <h3 className="text-xl font-bold text-white mb-8">Revenue & Expense Analysis</h3>
                                <div className="h-[350px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <ComposedChart data={finalRevenueExpenseData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                            <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                            <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                            <Tooltip contentStyle={{ background: '#15181E', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }} />
                                            <Legend wrapperStyle={{ fontSize: '12px' }} />
                                            <Bar dataKey="revenue" name="Revenue" fill="#818CF8" radius={[4, 4, 0, 0]} />
                                            <Bar dataKey="expense" name="Expense" fill="#F472B6" radius={[4, 4, 0, 0]} opacity={0.6} />
                                        </ComposedChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-8">
                                <h3 className="text-xl font-bold text-white mb-8">Expense Breakdown</h3>
                                <div className="h-[350px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie data={finalExpenseBreakdownData} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={5} dataKey="value">
                                                {finalExpenseBreakdownData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                            </Pie>
                                            <Tooltip contentStyle={{ background: '#15181E', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }} />
                                            <Legend wrapperStyle={{ fontSize: '12px' }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'P&L Reports' && (
                        <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-8">
                            <h3 className="text-xl font-bold text-white mb-8">Profit & Loss Trend</h3>
                            <div className="h-[450px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={pnlData}>
                                        <defs>
                                            <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#818CF8" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#818CF8" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                        <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                        <Tooltip contentStyle={{ background: '#15181E', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }} />
                                        <Area type="monotone" dataKey="netProfit" name="Net Profit" stroke="#818CF8" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Forecasting' && (
                        <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-8">
                            <h3 className="text-xl font-bold text-white mb-8">AI Predictive Forecasting</h3>
                            <div className="h-[450px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <ComposedChart data={forecastingData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                        <XAxis dataKey="month" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                        <Tooltip contentStyle={{ background: '#15181E', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }} />
                                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                                        <Line type="monotone" dataKey="actual" name="Actual Performance" stroke="#818CF8" strokeWidth={3} dot={{ r: 4 }} />
                                        <Area type="monotone" dataKey="forecast" name="AI Forecast" stroke="#C084FC" fill="#C084FC" fillOpacity={0.1} strokeDasharray="5 5" strokeWidth={3} />
                                    </ComposedChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Accounts Rec' && (
                        <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-8">
                            <h3 className="text-xl font-bold text-white mb-8">Accounts Receivable Aging</h3>
                            <div className="h-[450px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={arAgingData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                                        <XAxis dataKey="name" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis stroke="#475569" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val / 1000}k`} />
                                        <Tooltip contentStyle={{ background: '#15181E', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }} />
                                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                            {arAgingData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Accounts Pay' && (
                        <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-8">
                            <h3 className="text-xl font-bold text-white mb-8">Accounts Payable Overview</h3>
                            <div className="h-[450px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={apAgingData} layout="vertical" margin={{ left: 30 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" horizontal={false} />
                                        <XAxis type="number" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} />
                                        <YAxis type="category" dataKey="name" stroke="#cbd5e1" fontSize={11} tickLine={false} axisLine={false} />
                                        <Tooltip contentStyle={{ background: '#15181E', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '16px' }} />
                                        <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={25}>
                                            {apAgingData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Functional visibility for missing tabs when not in Overview */}
            {!['Overview', 'Cashflow', 'Revenue & Exp', 'P&L Reports', 'Forecasting', 'Accounts Rec', 'Accounts Pay'].includes(activeTab) && (
                <div className="bg-[#15181E] border border-white/5 rounded-[32px] p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
                    <div className="bg-indigo-500/10 p-4 rounded-2xl mb-6">
                        <PieChart className="text-indigo-400" size={48} />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">{activeTab} Analytics</h2>
                    <p className="text-slate-400 max-w-md">Detailed financial breakdown for {activeTab} is being processed. Comprehensive reports and deep insights available in real-time.</p>
                </div>
            )}
        </div>
    );
};

// Subcomponents
const KPICard = ({ title, value, trend, up, icon }) => (
    <motion.div
        whileHover={{ y: -5, scale: 1.02 }}
        className="bg-[#15181E] border border-white/5 p-7 rounded-[32px] shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 relative group overflow-hidden"
    >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            {icon}
        </div>
        <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-[#0B0F13] rounded-2xl border border-white/5 shadow-inner">
                {icon}
            </div>
            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-tight ${up ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {up ? <ArrowUpRight size={14} /> : <ArrowDownLeft size={14} />}
                {trend}
            </div>
        </div>
        <div>
            <p className="text-slate-500 text-[11px] font-bold tracking-[0.1em] uppercase mb-1.5">{title}</p>
            <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
        </div>
    </motion.div>
);

const InsightItem = ({ type, message, time }) => {
    const getColors = () => {
        if (type === 'warning') return { bg: 'bg-rose-500/5', border: 'border-rose-500/10', icon: <AlertCircle className="text-rose-500" size={18} />, iconBg: 'bg-rose-500/10' };
        if (type === 'success') return { bg: 'bg-emerald-500/5', border: 'border-emerald-500/10', icon: <TrendingUp className="text-emerald-500" size={18} />, iconBg: 'bg-emerald-500/10' };
        return { bg: 'bg-indigo-500/5', border: 'border-indigo-500/10', icon: <Info className="text-indigo-500" size={18} />, iconBg: 'bg-indigo-500/10' };
    };
    const colors = getColors();

    return (
        <div className={`p-5 rounded-2xl ${colors.bg} border ${colors.border} flex gap-4 hover:scale-[1.02] transition-transform duration-300 cursor-default group`}>
            <div className={`flex-shrink-0 w-10 h-10 rounded-xl ${colors.iconBg} flex items-center justify-center transition-transform group-hover:rotate-12`}>
                {colors.icon}
            </div>
            <div className="flex flex-col">
                <p className="text-sm leading-relaxed text-slate-300 font-medium">{message}</p>
                <p className="text-[11px] text-slate-500 mt-2 font-medium">{time}</p>
            </div>
        </div>
    );
};

export default Dashboard;
