import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BarcodeScanner from './views/BarcodeScanner';
import {
  LayoutDashboard, Package, TrendingUp, AlertTriangle, Truck, BarChart3, Layers, Zap, ShoppingCart, Search, Bell,
  ChevronUp, ChevronDown, ArrowUpRight, ArrowDownRight, MapPin, Globe, PieChart as PieIcon, RotateCcw,
  MousePointer2, Filter, Download, MoreVertical, CheckCircle2, Clock, Activity, Calendar, DollarSign,
  HelpCircle, Settings as SettingsIcon, Box, Flame, MousePointerClick, ScanBarcode
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar,
  PieChart, Pie, Cell, RadialBarChart, RadialBar, LineChart, Line, ComposedChart, Legend,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';

// --- STAT CARD ---
const StatCard = ({ title, value, change, positive, icon: Icon }) => (
  <div className="glass-card hover:scale-[1.02] transition-transform duration-300">
    <div className="flex justify-between items-start mb-4">
      <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{title}</span>
      <div className="p-2 bg-gray-800/50 rounded-xl text-blue-400 border border-gray-700/30">
        <Icon size={18} />
      </div>
    </div>
    <div className="text-3xl font-black mb-2 tracking-tight">{value}</div>
    <div className={`flex items-center gap-1.5 text-xs font-bold ${positive ? 'text-emerald-400' : 'text-rose-400'}`}>
      <div className={`p-1 rounded-full ${positive ? 'bg-emerald-400/10' : 'bg-rose-400/10'}`}>
        {positive ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </div>
      {change}% <span className="text-gray-500 font-medium ml-1">{positive ? 'increase' : 'decrease'}</span>
    </div>
  </div>
);

const KPICard = ({ title, value, icon: Icon, color }) => {
    const colors = {
        indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
        purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
        emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
        rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20'
    };
    return (
        <div className={`p-6 rounded-[24px] border ${colors[color]} glass-card`}>
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 rounded-xl bg-black/20">
                    <Icon size={20} />
                </div>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-1">{title}</p>
            <p className="text-2xl font-black tracking-tight">{value}</p>
        </div>
    );
};

// --- COMPONENT VIEWS ---

const InventoryOverview = ({ inventory, turnoverStats }) => {
  const stockLevels = {
    'Healthy': inventory.filter(i => i.quantity > 50).length,
    'Warning': inventory.filter(i => i.quantity > 10 && i.quantity <= 50).length,
    'Critical': inventory.filter(i => i.quantity <= 10 && i.quantity > 0).length,
    'Out': inventory.filter(i => i.quantity === 0).length
  };

  const inventorySummaryData = Object.entries(stockLevels).map(([name, value], i) => ({
    name,
    value,
    fill: ['#10b981', '#f59e0b', '#f43f5e', '#ef4444'][i]
  }));

  const valueDistribution = {};
  inventory.forEach(item => {
    const cat = item.category || 'Other';
    valueDistribution[cat] = (valueDistribution[cat] || 0) + (item.quantity * (item.purchasePrice || 0));
  });
  const categoryValueData = Object.entries(valueDistribution).map(([name, value], i) => ({
    category: name,
    value,
    fill: ['#8b5cf6', '#3b82f6', '#ec4899', '#f59e0b', '#10b981'][i % 5]
  }));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Total Inventory Value" value={`$${((turnoverStats.totalInventoryValue || 0) / 1000).toFixed(1)}k`} icon={DollarSign} color="indigo" />
        <KPICard title="Active SKUs" value={inventory.length} icon={Package} color="purple" />
        <KPICard title="Turnover Rate" value={`${(turnoverStats.turnoverRate || 0).toFixed(2)}x`} icon={Activity} color="emerald" />
        <KPICard title="Low Stock Items" value={stockLevels.Critical + stockLevels.Out} icon={AlertTriangle} color="rose" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-card lg:col-span-2">
          <h3 className="text-xl font-black mb-8 flex items-center gap-3">
            <BarChart3 size={20} className="text-indigo-400" />
            Stock Level Status
          </h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={inventorySummaryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
                <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={60}>
                  {inventorySummaryData.map((entry, index) => <Cell key={index} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card">
          <h3 className="text-xl font-black mb-8 flex items-center gap-3">
            <PieIcon size={20} className="text-purple-400" />
            Category Value Distribution
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryValueData} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" nameKey="category">
                  {categoryValueData.map((entry, index) => <Cell key={index} fill={entry.fill} cornerRadius={4} />)}
                </Pie>
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="glass-card overflow-hidden">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <Clock size={20} className="text-amber-400" />
          Critical Reorder List
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-black text-gray-500 uppercase tracking-widest border-b border-white/5">
                <th className="pb-4 px-4">Item Name</th>
                <th className="pb-4 px-4">Category</th>
                <th className="pb-4 px-4">Current Stock</th>
                <th className="pb-4 px-4">Velocity</th>
                <th className="pb-4 px-4">Status</th>
                <th className="pb-4 px-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {inventory.filter(i => i.quantity < 20).slice(0, 8).map((item, i) => (
                <tr key={i} className="group hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-bold">{item.name}</td>
                  <td className="py-4 px-4 text-xs text-gray-500">{item.category}</td>
                  <td className="py-4 px-4 font-black">{item.quantity}</td>
                  <td className="py-4 px-4 text-emerald-400 text-xs font-black">HIGH</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black ${item.quantity === 0 ? 'bg-rose-500/20 text-rose-400' : 'bg-amber-500/20 text-amber-400'}`}>
                      {item.quantity === 0 ? 'OUT OF STOCK' : 'LOW STOCK'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <button className="px-3 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-lg text-[10px] font-black hover:bg-indigo-500 hover:text-white transition-all">REORDER</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const TurnoverTrends = ({ inventory, sales, turnoverStats }) => {
  // 1. Calculate Monthly ITR
  const monthlySales = {};
  sales.forEach(sale => {
    const month = new Date(sale.dateOfPurchase || sale.createdAt).toLocaleString('default', { month: 'short' });
    monthlySales[month] = (monthlySales[month] || 0) + sale.totalAmount;
  });

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const currentMonthIdx = new Date().getMonth();
  const displayMonths = months.slice(Math.max(0, currentMonthIdx - 5), currentMonthIdx + 1);

  const itrTrendData = displayMonths.map(month => {
    const monthSales = monthlySales[month] || 0;
    const avgInventoryValue = turnoverStats.totalInventoryValue || 1;
    return {
      name: month,
      ITR: (monthSales / (avgInventoryValue / 12)).toFixed(2),
      inflow: monthSales * 1.1,
      outflow: monthSales
    };
  });

  // 2. Category Performance
  const categorySales = {};
  sales.forEach(sale => {
    const cat = sale.category || 'Other';
    categorySales[cat] = (categorySales[cat] || 0) + sale.totalAmount;
  });
  const categoryTurnoverPerformance = Object.entries(categorySales).map(([name, value]) => ({
    subject: name,
    B: Math.min(150, (value / (turnoverStats.totalInventoryValue / 5 || 1)) * 100),
    fullMark: 150
  })).slice(0, 6);

  // 3. Regional Turnover
  const regionalSales = {};
  sales.forEach(sale => {
    const region = sale.region || 'Default';
    regionalSales[region] = (regionalSales[region] || 0) + sale.totalAmount;
  });
  const regionalTurnoverData = Object.entries(regionalSales).map(([name, value], i) => ({
    region: name,
    rate: (value / (turnoverStats.totalInventoryValue / 4 || 1)).toFixed(1),
    fill: ['#6366f1', '#8b5cf6', '#ec4899', '#06b6d4'][i % 4]
  }));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <Activity size={20} className="text-blue-400" />
          Inventory Turnover Rate (ITR) Trends
        </h3>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={itrTrendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }} />
              <Legend />
              <Line type="monotone" dataKey="ITR" stroke="#8B5CF6" strokeWidth={4} dot={{ r: 6, fill: '#8B5CF6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card">
          <h3 className="text-xl font-black mb-8 flex items-center gap-3">
            <Layers size={20} className="text-purple-400" />
            Category Turnover Performance
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={categoryTurnoverPerformance.length ? categoryTurnoverPerformance : [{subject: 'No Data', B: 0}]}>
                <PolarGrid stroke="#374151" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 'bold' }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar name="Performance" dataKey="B" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} />
                <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card">
          <h3 className="text-xl font-black mb-8 flex items-center gap-3">
            <Globe size={20} className="text-emerald-400" />
            Turnover by Region
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={regionalTurnoverData.length ? regionalTurnoverData : [{region: 'N/A', rate: 1, fill: '#333'}]} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="rate" nameKey="region">
                  {regionalTurnoverData.map((entry, index) => <Cell key={index} fill={entry.fill} cornerRadius={4} />)}
                </Pie>
                <Tooltip formatter={(value) => `${value}x`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const SmartStockOptimization = ({ inventory, sales }) => {
    // 1. Calculate Velocity
    const velocityMap = {};
    sales.forEach(s => {
        velocityMap[s.productName] = (velocityMap[s.productName] || 0) + s.quantity;
    });

    const topSellers = inventory
        .map(i => ({
            name: i.name,
            sales: velocityMap[i.name] || 0,
            velocity: velocityMap[i.name] > 5 ? '+15%' : '+5%',
            color: 'emerald'
        }))
        .sort((a,b) => b.sales - a.sales)
        .slice(0, 5);

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-card">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                        <TrendingUp size={20} className="text-emerald-400" />
                        Top & Best Sellers (Live Data)
                    </h3>
                    <div className="space-y-4">
                        {topSellers.map((product, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-black text-xs">
                                        {i + 1}
                                    </div>
                                    <span className="text-sm font-bold">{product.name}</span>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs font-black">{product.sales} units</p>
                                    <p className="text-[10px] text-emerald-400 font-black">{product.velocity}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass-card">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                        <Zap size={20} className="text-purple-400" />
                        AI Stock Adjustments
                    </h3>
                    <div className="space-y-4">
                        {inventory.filter(i => i.quantity < 10).slice(0, 3).map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-purple-500/5 border border-purple-500/20 rounded-2xl">
                                <span className="font-bold">{item.name}</span>
                                <span className="text-xs font-black text-purple-400 uppercase">Increase Stock</span>
                            </div>
                        ))}
                        {inventory.filter(i => i.quantity > 100).slice(0, 1).map((item, i) => (
                             <div key={i} className="flex items-center justify-between p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
                                <span className="font-bold">{item.name}</span>
                                <span className="text-xs font-black text-amber-400 uppercase">Clearance Possible</span>
                             </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const AvailabilityHeatmap = ({ inventory }) => {
    const states = {};
    inventory.forEach(i => {
        states[i.state || 'Unknown'] = (states[i.state || 'Unknown'] || 0) + i.quantity;
    });

    const availabilityData = Object.entries(states).map(([name, qty]) => ({
        name,
        surplus: Math.max(0, qty - 50),
        shortage: Math.max(0, 20 - qty)
    })).slice(0, 5);

    return (
        <div className="glass-card">
            <h3 className="text-xl font-black mb-8">Regional Stock Balance</h3>
            <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={availabilityData} layout="vertical">
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" stroke="#9CA3AF" fontSize={12} width={100} tickLine={false} axisLine={false} />
                        <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
                        <Bar dataKey="surplus" fill="#8B5CF6" radius={[0, 10, 10, 0]} barSize={20} />
                        <Bar dataKey="shortage" fill="#F43F5E" radius={[0, 10, 10, 0]} barSize={20} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

// Placeholder for missing components to ensure they compile
const ReorderInsights = () => <div className="p-10 text-center opacity-50">Reorder Intelligence Analysis Active</div>;
const DeadStockManagement = () => <div className="p-10 text-center opacity-50">Non-Moving Stock Identification Mode</div>;
const LiquidationTool = () => <div className="p-10 text-center opacity-50">Fundraising Liquidation Interface</div>;

// --- MAIN DASHBOARD ---

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Inventory Overview');

  const navItems = [
    { name: 'Inventory Overview', icon: LayoutDashboard },
    { name: 'Turnover & Trends', icon: Activity },
    { name: 'Smart Stock Optimization', icon: Zap },
    { name: 'Reorder & Overstock', icon: TrendingUp },
    { name: 'Availability Heatmap', icon: Globe },
    { name: 'Barcode Scanner', icon: ScanBarcode },
    { name: 'Dead Stock ID', icon: Flame },
    { name: 'Fund-raising Liquidation', icon: DollarSign },
  ];

  const [inventory, setInventory] = useState([]);
  const [sales, setSales] = useState([]);
  const [turnoverStats, setTurnoverStats] = useState({
    totalInventoryValue: 0,
    totalCOGS: 0,
    turnoverRate: 0,
    itemCount: 0,
    salesCount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const authStr = localStorage.getItem('admin_auth');
        const token = authStr ? JSON.parse(authStr).token : '';
        const headers = { 'Authorization': `Bearer ${token}` };

        const [invRes, turnoverRes, salesRes] = await Promise.all([
          fetch('http://localhost:8001/api/inventory/', { headers }),
          fetch('http://localhost:8001/api/inventory/turnover', { headers }),
          fetch('http://localhost:8001/api/sales/', { headers })
        ]);

        if (invRes.ok) setInventory(await invRes.json());
        if (turnoverRes.ok) setTurnoverStats(await turnoverRes.json());
        if (salesRes.ok) setSales(await salesRes.json());
      } catch (error) {
        console.error("Error fetching inventory data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const renderView = () => {
    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-indigo-400 space-y-4">
            <Loader2 className="animate-spin" size={48} />
            <p className="text-xl font-black uppercase tracking-tighter">Quantizing Neural Data...</p>
        </div>
    );

    const props = { inventory, sales, turnoverStats };

    switch (activeTab) {
      case 'Inventory Overview': return <InventoryOverview {...props} />;
      case 'Turnover & Trends': return <TurnoverTrends {...props} />;
      case 'Smart Stock Optimization': return <SmartStockOptimization {...props} />;
      case 'Reorder & Overstock': return <ReorderInsights {...props} />;
      case 'Availability Heatmap': return <AvailabilityHeatmap {...props} />;
      case 'Barcode Scanner': return <BarcodeScanner {...props} />;
      case 'Dead Stock ID': return <DeadStockManagement {...props} />;
      case 'Fund-raising Liquidation': return <LiquidationTool {...props} />;
      default: return <div className="p-20 text-center">Select a view</div>;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-100 flex overflow-hidden">
      {/* SIDEBAR */}
      <aside className="sidebar group">
        <div className="flex items-center gap-4 mb-12 px-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-500/30 transform group-hover:rotate-12 transition-transform duration-500">
            <Package className="text-white" size={28} />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter leading-none">Inventry</span>
            <span className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.2em] mt-1">Smart System</span>
          </div>
        </div>

        <nav className="flex-grow space-y-1">
          {navItems.map((item) => (
            <div
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`nav-item group/item ${activeTab === item.name ? 'active' : ''}`}
            >
              <div className={`p-2 rounded-lg transition-colors ${activeTab === item.name ? 'bg-purple-500/20' : 'bg-transparent group-hover/item:bg-gray-800'}`}>
                <item.icon className="icon" size={20} />
              </div>
              <span className="nav-text font-bold text-sm">{item.name}</span>
              {activeTab === item.name && <div className="absolute right-0 w-1 h-8 bg-purple-500 rounded-l-full shadow-[0_0_10px_#8b5cf6]"></div>}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer mt-auto pt-6 border-t border-white/10">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-3 w-full px-4 py-3 text-rose-400 hover:bg-rose-500/10 rounded-xl transition-all font-bold text-sm"
          >
            <LayoutDashboard size={20} />
            <span>Exit to Dashboard</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content flex-grow overflow-y-auto">
        {/* HEADER */}
        <header className="flex justify-between items-center mb-12">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-1 bg-indigo-500 rounded-full"></div>
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Enterprise Suite</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight">{activeTab}</h1>
          </div>

          <div className="flex items-center gap-6">
            <div className="p-3 bg-gray-800/50 border border-gray-700/50 rounded-2xl text-gray-400 hover:text-white transition-all cursor-pointer relative">
              <Bell size={22} />
              <span className="absolute top-2 right-2 w-3 h-3 bg-rose-500 border-4 border-[#0B1120] rounded-full"></span>
            </div>
            <div className="flex items-center gap-4 py-2 pl-2 pr-6 bg-gray-800/30 border border-white/5 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center font-black text-white shadow-xl shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                JD
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-black leading-none mb-1">John Doe</p>
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Chief Logistics</p>
              </div>
            </div>
          </div>
        </header>

        {/* DYNAMIC VIEW */}
        <div className="relative">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

const Loader2 = ({ className, size = 24 }) => (
  <div className={`animate-spin ${className}`} style={{ width: size, height: size }}>
    <RotateCcw size={size} />
  </div>
);

export default Dashboard;
