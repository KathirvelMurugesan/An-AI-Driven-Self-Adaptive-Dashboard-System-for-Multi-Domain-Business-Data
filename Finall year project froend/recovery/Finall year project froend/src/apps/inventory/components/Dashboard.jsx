import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  TrendingUp,
  AlertTriangle,
  Truck,
  BarChart3,
  Layers,
  Zap,
  ShoppingCart,
  Search,
  Bell,
  ChevronUp,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  MapPin,
  Globe,
  PieChart as PieIcon,
  RotateCcw,
  MousePointer2,
  Filter,
  Download,
  MoreVertical,
  CheckCircle2,
  Clock,
  Activity,
  Calendar,
  DollarSign,
  HelpCircle,
  Settings as SettingsIcon,
  Box,
  Flame,
  MousePointerClick
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  RadialBarChart,
  RadialBar,
  LineChart,
  Line,
  ComposedChart,
  Legend,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';

// --- DATA MOCKS ---

const inventoryTurnoverData = [
  { name: 'Jan', ITR: 4.2, inflow: 4500, outflow: 4200 },
  { name: 'Feb', ITR: 3.8, inflow: 4100, outflow: 3900 },
  { name: 'Mar', ITR: 5.1, inflow: 5200, outflow: 5100 },
  { name: 'Apr', ITR: 4.9, inflow: 4800, outflow: 5000 },
  { name: 'May', ITR: 6.2, inflow: 6500, outflow: 6200 },
  { name: 'Jun', ITR: 7.1, inflow: 7500, outflow: 7100 },
];

const availabilityData = [
  { name: 'N. America', shortage: 12, surplus: 45 },
  { name: 'Europe', shortage: 18, surplus: 30 },
  { name: 'Asia', shortage: 25, surplus: 15 },
  { name: 'S. America', shortage: 8, surplus: 55 },
];

const optimizationData = [
  { name: 'Seasonal', value: 45, color: '#8B5CF6' },
  { name: 'Month End', value: 30, color: '#3B82F6' },
  { name: 'Weekend', value: 25, color: '#06B6D4' },
];

const reorderForecast = [
  { name: 'Aug', stock: 4000, safetyLevel: 2500, predicteddemand: 4200 },
  { name: 'Sep', stock: 3500, safetyLevel: 2500, predicteddemand: 4600 }, // Reorder point
  { name: 'Oct', stock: 4800, safetyLevel: 2500, predicteddemand: 5100 },
  { name: 'Nov', stock: 5200, safetyLevel: 3500, predicteddemand: 8500 }, // Seasonal Spike
  { name: 'Dec', stock: 3000, safetyLevel: 3500, predicteddemand: 9200 }, // Critical Low
  { name: 'Jan', stock: 6500, safetyLevel: 2500, predicteddemand: 5800 },
];

const deadStockData = [
  { name: 'Old Tech', value: 45, fill: '#F43F5E' },
  { name: 'Seasonal Leftover', value: 25, fill: '#F59E0B' },
  { name: 'Over-ordered', value: 20, fill: '#3B82F6' },
  { name: 'Damaged', value: 10, fill: '#9CA3AF' },
];

const liquidationList = [
  { item: 'Vintage Keyboards', unsold: 145, targetValue: '$12,400', risk: 'High' },
  { item: 'Legacy Monitors', unsold: 82, targetValue: '$8,200', risk: 'Medium' },
  { item: 'Bulk Cables', unsold: 950, targetValue: '$4,500', risk: 'Low' },
];

const stockHealthData = [
  { name: 'Healthy', value: 75, fill: '#10B981' },
  { name: 'Warning', value: 15, fill: '#F59E0B' },
  { name: 'Critical', value: 10, fill: '#EF4444' },
];

const leadTimeData = [
  { supplier: 'Global Log.', leadTime: 12, reliability: 95 },
  { supplier: 'Asia Tech', leadTime: 24, reliability: 82 },
  { supplier: 'Euro Parts', leadTime: 8, reliability: 98 },
  { supplier: 'Local Dist.', leadTime: 4, reliability: 90 },
];

const optimizationCostData = [
  { month: 'Jan', currentCost: 12500, optimizedCost: 9500 },
  { month: 'Feb', currentCost: 15200, optimizedCost: 11000 },
  { month: 'Mar', currentCost: 14800, optimizedCost: 10500 },
  { month: 'Apr', currentCost: 16500, optimizedCost: 12000 },
];

const recommendationAccuracyData = [
  { week: 'W1', accuracy: 85 },
  { week: 'W2', accuracy: 89 },
  { week: 'W3', accuracy: 93 },
  { week: 'W4', accuracy: 96 },
];


const safetyStockDepletionData = [
  { day: 'Mon', stockLevel: 3200, safetyLevel: 2500 },
  { day: 'Tue', stockLevel: 2900, safetyLevel: 2500 },
  { day: 'Wed', stockLevel: 2600, safetyLevel: 2500 },
  { day: 'Thu', stockLevel: 2350, safetyLevel: 2500 },
  { day: 'Fri', stockLevel: 2100, safetyLevel: 2500 },
  { day: 'Sat', stockLevel: 1800, safetyLevel: 2500 },
  { day: 'Sun', stockLevel: 1500, safetyLevel: 2500 },
];

const overstockValueData = [
  { category: 'Accessories', value: 45000, threshold: 30000 },
  { category: 'Old Models', value: 85000, threshold: 50000 },
  { category: 'Seasonal', value: 32000, threshold: 25000 },
];


const inTransitData = [
  { status: 'Air Freight', value: 45, fill: '#3b82f6' },
  { status: 'Sea Freight', value: 35, fill: '#8b5cf6' },
  { status: 'Local Courier', value: 20, fill: '#10b981' },
];

const regionalFulfillmentRateData = [
  { region: 'N. America', rate: 95 },
  { region: 'Europe', rate: 88 },
  { region: 'Asia', rate: 92 },
  { region: 'S. America', rate: 82 },
];



const agingStockImpactData = [
  { month: 'Jul', storageCost: 5000, valueDepreciation: 2000 },
  { month: 'Aug', storageCost: 5500, valueDepreciation: 2500 },
  { month: 'Sep', storageCost: 6200, valueDepreciation: 3100 },
  { month: 'Oct', storageCost: 7100, valueDepreciation: 4200 },
  { month: 'Nov', storageCost: 8500, valueDepreciation: 5800 },
];

const productLifecycleData = [
  { stage: 'Intro', activeSKUs: 120 },
  { stage: 'Growth', activeSKUs: 350 },
  { stage: 'Maturity', activeSKUs: 580 },
  { stage: 'Decline', activeSKUs: 210 },
  { stage: 'Dead', activeSKUs: 85 },
];

const capitalAllocationData = [
  { category: 'New Inventory', value: 45000, fill: '#8b5cf6' },
  { category: 'Marketing', value: 15000, fill: '#ec4899' },
  { category: 'Logistics', value: 12000, fill: '#3b82f6' },
  { category: 'Cash Reserve', value: 8000, fill: '#10b981' },
];

const acquisitionTimelineData = [
  { week: 'W1', projectedFunds: 8000, targetAcquisition: 5000 },
  { week: 'W2', projectedFunds: 15000, targetAcquisition: 12000 },
  { week: 'W3', projectedFunds: 24000, targetAcquisition: 18000 },
  { week: 'W4', projectedFunds: 32000, targetAcquisition: 25000 },
  { week: 'W5', projectedFunds: 45000, targetAcquisition: 45000 },
];

const optimizationFactors = [
  { subject: 'Profit Margin', A: 120, B: 110, fullMark: 150 },
  { subject: 'Demand Vol.', A: 98, B: 130, fullMark: 150 },
  { subject: 'Storage Cost', A: 86, B: 130, fullMark: 150 },
  { subject: 'Lead Time', A: 99, B: 100, fullMark: 150 },
  { subject: 'Seasonality', A: 85, B: 90, fullMark: 150 },
  { subject: 'Liquidity', A: 65, B: 85, fullMark: 150 },
];

const fundraisingProgressData = [
  { name: 'Raised', value: 32000, fill: '#10B981' },
  { name: 'Remaining', value: 13000, fill: '#1F2937' },
];

const reinvestmentTargets = [
  { item: 'Next-Gen Gaming GPUs', qty: 250, cost: '$85,000', priority: 'High', demand: 'Hot' },
  { item: 'Enterprise SSDs (4TB)', qty: 120, cost: '$32,000', priority: 'Medium', demand: 'Stable' },
  { item: '5G Mobile Handsets', qty: 45, cost: '$18,500', priority: 'High', demand: 'Rising' },
];

const categoryDistribution = [
  { name: 'Computing', value: 450000, color: '#6366f1' },
  { name: 'Mobile', value: 320000, color: '#8b5cf6' },
  { name: 'Accessories', value: 150000, color: '#ec4899' },
  { name: 'Storage', value: 280000, color: '#06b6d4' },
];

const stockToSalesData = [
  { name: 'Jan', ratio: 1.2 },
  { name: 'Feb', ratio: 1.4 },
  { name: 'Mar', ratio: 1.1 },
  { name: 'Apr', ratio: 1.5 },
  { name: 'May', ratio: 1.3 },
  { name: 'Jun', ratio: 1.2 },
];

const warehouseValueData = [
  { name: 'Warehouse A', value: 850000, fill: '#6366f1' },
  { name: 'Warehouse B', value: 650000, fill: '#8b5cf6' },
  { name: 'Warehouse C', value: 450000, fill: '#ec4899' },
  { name: 'Warehouse D', value: 450000, fill: '#06b6d4' },
];

const categoryTurnoverPerformance = [
  { subject: 'Computing', A: 120, B: 110, fullMark: 150 },
  { subject: 'Mobile', A: 98, B: 130, fullMark: 150 },
  { subject: 'Accessories', A: 86, B: 130, fullMark: 150 },
  { subject: 'Storage', A: 99, B: 100, fullMark: 150 },
];

const predictedStockData = [
  { name: 'W1', actual: 4000, predicted: 4200 },
  { name: 'W2', actual: 3500, predicted: 3800 },
  { name: 'W3', actual: 4800, predicted: 4600 },
  { name: 'W4', actual: 5200, predicted: 5100 },
];

const reorderRiskData = [
  { name: 'Critical', value: 15, fill: '#f43f5e' },
  { name: 'Moderate', value: 35, fill: '#f59e0b' },
  { name: 'Low', value: 50, fill: '#10b981' },
];

const globalFulfillmentData = [
  { name: 'N. America', value: 95, fill: '#6366f1' },
  { name: 'Europe', value: 88, fill: '#8b5cf6' },
  { name: 'Asia', value: 92, fill: '#ec4899' },
  { name: 'S. America', value: 82, fill: '#06b6d4' },
];

const deadStockByRisk = [
  { name: 'Retail', high: 45, medium: 25, low: 30 },
  { name: 'Online', high: 30, medium: 40, low: 30 },
  { name: 'B2B', high: 20, medium: 30, low: 50 },
];

const liquidationChannelPerformance = [
  { name: 'eBay', sales: 12400, target: 15000 },
  { name: 'Amazon', sales: 18200, target: 20000 },
  { name: 'Direct', sales: 8500, target: 10000 },
];

const daysToSellData = [
  { category: 'Computing', days: 45, target: 30 },
  { category: 'Mobile', days: 28, target: 30 },
  { category: 'Accessories', days: 65, target: 60 },
  { category: 'Storage', days: 42, target: 40 },
];

const regionalTurnoverData = [
  { region: 'N. America', rate: 6.5, fill: '#6366f1' },
  { region: 'Europe', rate: 5.2, fill: '#8b5cf6' },
  { region: 'Asia', rate: 7.8, fill: '#ec4899' },
  { region: 'S. America', rate: 4.1, fill: '#06b6d4' },
];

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
      {change}% <span className="text-gray-500 font-medium ml-1">increase</span>
    </div>
  </div>
);

// --- COMPONENT VIEWS ---

const InventoryOverview = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard title="Total Inventory Value" value="$2.4M" change="8.4" positive={true} icon={DollarSign} />
      <StatCard title="Active SKU Count" value="12,450" change="3.1" positive={true} icon={Box} />
      <StatCard title="Out of Stock" value="42" change="12.5" positive={false} icon={AlertTriangle} />
      <StatCard title="Low Stock Alerts" value="156" change="2.4" positive={false} icon={Activity} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="glass-card lg:col-span-2 overflow-hidden border-indigo-500/20 bg-indigo-500/5 relative">
        <div className="absolute top-0 right-0 p-6">
          <Zap size={40} className="text-indigo-500/10" />
        </div>
        <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-indigo-400">
          <Zap size={22} />
          AI Strategic Smart Inventory
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-2xl">
            <h4 className="text-[10px] font-black text-purple-400 uppercase tracking-widest mb-1">Seasonal & Peak Opt.</h4>
            <p className="text-lg font-black text-white uppercase italic">Active</p>
            <p className="text-[10px] text-gray-400 mt-2">Q4 pre-orders & weekend peaks matching historic trends.</p>
          </div>
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
            <h4 className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">Top & Best Sellers</h4>
            <p className="text-lg font-black text-white uppercase italic">Leading</p>
            <p className="text-[10px] text-gray-400 mt-2">Core tech items seeing 15%+ velocity increase.</p>
          </div>
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl">
            <h4 className="text-[10px] font-black text-cyan-400 uppercase tracking-widest mb-1">Fund-raising Goal</h4>
            <p className="text-lg font-black text-white uppercase italic">On Track</p>
            <p className="text-[10px] text-gray-400 mt-2">$32k raised for high-demand acquisitions.</p>
          </div>
        </div>
        <div className="mt-8 h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={inventoryTurnoverData}>
              <defs>
                <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#312e81" />
              <Tooltip contentStyle={{ backgroundColor: '#1e1b4b', border: 'none', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="inflow" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorInflow)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 text-indigo-400">Inventory Health Score</h3>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="30%" outerRadius="100%" data={stockHealthData} startAngle={180} endAngle={0}>
              <RadialBar minAngle={15} label={{ position: 'insideStart', fill: '#fff' }} background dataKey="value" cornerRadius={10} />
              <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
              <Tooltip />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-between">
          <span className="text-xs font-bold text-emerald-400">AI Health Index</span>
          <span className="text-xl font-black text-white">92%</span>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <PieIcon size={20} className="text-pink-400" />
          Category Value Distribution
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={categoryDistribution} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {categoryDistribution.map((entry, index) => <Cell key={index} fill={entry.color} cornerRadius={8} />)}
              </Pie>
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <BarChart3 size={20} className="text-indigo-400" />
          Inventory Value by Warehouse
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={warehouseValueData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    <div className="glass-card">
      <h3 className="text-xl font-black mb-8 flex items-center gap-3">
        <Activity size={20} className="text-cyan-400" />
        Stock-to-Sales Ratio Trend
      </h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={stockToSalesData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
            <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} domain={[0, 2]} />
            <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
            <Line type="step" dataKey="ratio" stroke="#06B6D4" strokeWidth={4} dot={{ r: 6, fill: '#06B6D4' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 flex justify-between items-center text-xs text-gray-500">
        <span>Operational Efficiency Threshold: 1.5</span>
        <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-full font-black">OPTIMAL</span>
      </div>
    </div>
  </div>
);

const AvailabilityHeatmap = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center justify-between">
          Stockout Intensity Heatmap
          <Globe size={20} className="text-cyan-400" />
        </h3>
        <div className="grid grid-cols-4 gap-4">
          {[...Array(16)].map((_, i) => (
            <div key={i} className={`h-16 rounded-2xl transition-all hover:scale-105 cursor-pointer ${i === 3 || i === 11 ? 'bg-rose-500 shadow-[0_0_20px_rgba(244,63,94,0.3)]' :
              i % 4 === 2 ? 'bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)]' :
                'bg-indigo-600 shadow-[0_0_20px_rgba(79,70,229,0.3)]'
              } border border-white/5 flex items-center justify-center font-black text-xs`} style={{ opacity: 0.4 + (i % 5) * 0.15 }}>
              {i % 4 === 0 ? 'Optimal' : i % 4 === 2 ? 'Low' : 'Critical'}
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-emerald-400">
          <Truck size={20} />
          Supplier Lead Time & Reliability
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={leadTimeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="supplier" stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Bar dataKey="leadTime" fill="#3B82F6" name="Lead Time (Days)" radius={[10, 10, 0, 0]} />
              <Bar dataKey="reliability" fill="#10B981" name="Reliability (%)" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3 text-indigo-400">
          <Globe size={20} />
          Global Fulfillment Rate
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="30%" outerRadius="100%" data={globalFulfillmentData} startAngle={180} endAngle={0}>
              <RadialBar minAngle={15} background dataKey="value" cornerRadius={10} />
              <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
              <Tooltip />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <Truck size={20} className="text-blue-400" />
          In-Transit Stock Breakdown
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={inTransitData} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" nameKey="status">
                {inTransitData.map((entry, index) => <Cell key={index} fill={entry.fill} cornerRadius={4} />)}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <MapPin size={20} className="text-rose-400" />
          Regional Fulfillment Efficiency
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={regionalFulfillmentRateData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1F2937" />
              <XAxis type="number" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
              <YAxis dataKey="region" type="category" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} width={80} />
              <Tooltip formatter={(value) => `${value}%`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Bar dataKey="rate" name="Fulfillment Rate (%)" fill="#ec4899" radius={[0, 4, 4, 0]} barSize={25} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

const ReorderInsights = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="glass-card bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border-indigo-500/30">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h3 className="text-2xl font-black flex items-center gap-3">
            <TrendingUp className="text-indigo-400" size={28} />
            AI Stock Demand Forecasting
          </h3>
          <p className="text-indigo-200/60 mt-2">Machine learning predictions for replenishment cycles</p>
        </div>
        <div className="bg-indigo-500/20 px-4 py-2 rounded-xl border border-indigo-500/30">
          <span className="text-xs font-bold text-indigo-300">Accuracy: 94.2%</span>
        </div>
      </div>
      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={reorderForecast}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#312e81" />
            <XAxis dataKey="name" stroke="#6366f1" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#6366f1" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#1e1b4b', border: '1px solid #4338ca', borderRadius: '16px' }} />
            <Legend verticalAlign="top" align="right" />
            <Bar dataKey="stock" barSize={40} fill="#4338ca" radius={[10, 10, 0, 0]} />
            <Line type="monotone" dataKey="predicteddemand" stroke="#c084fc" strokeWidth={5} dot={{ r: 6, fill: '#c084fc' }} />
            <Line type="monotone" dataKey="safetyLevel" stroke="#F43F5E" strokeDasharray="5 5" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <AlertTriangle size={20} className="text-rose-400" />
          Reorder Risk Distribution
        </h3>
        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={reorderRiskData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                {reorderRiskData.map((entry, index) => <Cell key={index} fill={entry.fill} cornerRadius={4} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        {[
          { tag: 'Critical Reorder', item: '4K Monitors', boost: 'Buy Now', color: 'rose' },
          { tag: 'Overstocked', item: 'Wireless Earbuds', boost: '-25% Price', color: 'blue' },
          { tag: 'Healthy', item: 'Laptop Sleeves', boost: 'Maintain', color: 'emerald' },
        ].map(card => (
          <div key={card.item} className={`glass-card border-${card.color}-500/20 bg-${card.color}-500/5`}>
            <span className={`text-[10px] uppercase font-black px-2 py-1 rounded bg-${card.color}-500/20 text-${card.color}-400 mb-4 self-start`}>
              {card.tag}
            </span>
            <h4 className="text-lg font-bold mb-1">{card.item}</h4>
            <div className="flex items-center gap-2 mt-auto">
              <Activity size={16} className={`text-${card.color}-400`} />
              <span className="text-xl font-black">{card.boost}</span>
              <span className="text-gray-500 text-xs text-right ml-auto">AI Recommendation</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <Activity size={20} className="text-rose-400" />
          Safety Stock Depletion Rate
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={safetyStockDepletionData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="day" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Area type="monotone" dataKey="stockLevel" name="Current Stock" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.2} />
              <Line type="step" dataKey="safetyLevel" name="Safety Level" stroke="#f59e0b" strokeWidth={3} strokeDasharray="5 5" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <DollarSign size={20} className="text-purple-400" />
          Overstock Value Impact
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={overstockValueData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1F2937" />
              <XAxis type="number" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis dataKey="category" type="category" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} width={80} />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Bar dataKey="value" name="Overstock Value" fill="#8B5CF6" radius={[0, 4, 4, 0]} barSize={20} />
              <Line dataKey="threshold" name="Healthy Threshold" stroke="#10B981" strokeWidth={3} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);


const DeadStockManagement = () => (
  <div className="space-y-8 animate-in fade-in duration-500">
    <div className="main-grid">
      <div className="glass-card">
        <h3 className="text-xl font-bold mb-8">Non-Moving Aging Trend</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={deadStockData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="name" stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Line type="monotone" dataKey="value" stroke="#F43F5E" strokeWidth={4} dot={{ r: 8, fill: '#F43F5E' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="glass-card">
        <h3 className="text-xl font-bold mb-8">Dead Stock Categories</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={deadStockData} innerRadius={0} outerRadius={80} dataKey="value">
                {deadStockData.map((entry, index) => <Cell key={index} fill={entry.fill} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-8 space-y-4">
          {deadStockData.map(r => (
            <div key={r.name} className="flex justify-between items-center text-sm">
              <span className="text-gray-400">{r.name}</span>
              <span className="font-bold">{r.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="glass-card">
      <h3 className="text-xl font-bold mb-8">Risk Breakdown by Segment</h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={deadStockByRisk}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
            <XAxis dataKey="name" stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#4B5563" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
            <Legend />
            <Bar dataKey="high" stackId="a" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="medium" stackId="a" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="low" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <DollarSign size={20} className="text-rose-400" />
          Aging Stock Financial Impact
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={agingStockImpactData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="month" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Bar dataKey="storageCost" name="Storage Cost" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Line type="monotone" dataKey="valueDepreciation" name="Value Depreciation" stroke="#f43f5e" strokeWidth={3} dot={{ r: 4, fill: '#f43f5e' }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <Activity size={20} className="text-purple-400" />
          Product Lifecycle Distribution
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={productLifecycleData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="stage" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Area type="monotone" dataKey="activeSKUs" name="Active SKUs" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);


const LiquidationTool = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="glass-card border-emerald-500/20 bg-emerald-500/5">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h3 className="text-2xl font-black text-emerald-400 flex items-center gap-3">
            <DollarSign size={28} />
            Fund-raising Liquidation
          </h3>
          <p className="text-gray-400 mt-2">Convert unsold stock into capital for high-demand acquisitions.</p>
        </div>
        <div className="text-right flex items-start gap-8">
          <div className="h-24 w-24 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={fundraisingProgressData} innerRadius={30} outerRadius={40} paddingAngle={0} dataKey="value" startAngle={90} endAngle={450}>
                  {fundraisingProgressData.map((entry, index) => <Cell key={index} fill={entry.fill} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-black">71%</div>
          </div>
          <div>
            <p className="text-xs font-black text-gray-500 uppercase">Target Capital Needed</p>
            <p className="text-3xl font-black text-white">$45,000</p>
            <p className="text-[10px] font-black text-emerald-400 mt-1">$32,000 RAISED</p>
          </div>
        </div>
      </div>
      <div className="space-y-6">
        {liquidationList.map((item, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-gray-900/50 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center font-black text-emerald-400">
                {item.item.charAt(0)}
              </div>
              <div>
                <p className="font-bold">{item.item}</p>
                <p className="text-xs text-gray-500">{item.unsold} units remaining</p>
              </div>
            </div>
            <div className="flex items-center gap-12 text-right">
              <div>
                <p className="text-[10px] font-black uppercase text-gray-500 mb-1">Potential Capital</p>
                <p className="font-bold text-emerald-400">{item.targetValue}</p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-gray-500 mb-1">Liquidity Risk</p>
                <span className={`px-2 py-0.5 rounded text-[10px] font-black ${item.risk === 'High' ? 'bg-rose-500/20 text-rose-400' :
                  item.risk === 'Medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                  {item.risk}
                </span>
              </div>
              <button className="px-6 py-2 bg-emerald-500 text-white rounded-xl font-black text-xs hover:bg-emerald-400 transition-colors shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                Initiate Sale
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="glass-card border-purple-500/20 bg-purple-500/5">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-purple-400">
        <ShoppingCart size={22} />
        Reinvestment Acquisition Targets
      </h3>
      <p className="text-sm text-gray-400 mb-8">High-demand items scheduled for purchase with the funds raised from liquidation.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {reinvestmentTargets.map((target, i) => (
          <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-purple-500/30 transition-all">
            <div className="absolute top-0 right-0 p-2">
              <span className={`text-[8px] font-black px-1.5 py-0.5 rounded ${target.demand === 'Hot' ? 'bg-rose-500 text-white animate-pulse' : 'bg-indigo-500 text-white'}`}>
                {target.demand}
              </span>
            </div>
            <h4 className="font-bold text-white mb-4">{target.item}</h4>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-black tracking-tighter">Budget Allocation</p>
                <p className="text-lg font-black text-white">{target.cost}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-gray-500 uppercase font-black tracking-tighter">AI Priority</p>
                <p className={`text-sm font-black ${target.priority === 'High' ? 'text-rose-400' : 'text-cyan-400'}`}>{target.priority}</p>
              </div>
            </div>
            <div className="mt-4 w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
              <div className={`h-full ${target.priority === 'High' ? 'bg-rose-500 w-[85%]' : 'bg-cyan-500 w-[60%]'}`}></div>
            </div>
          </div>
        ))}
      </div>
      <div className="h-[250px]">
        <h4 className="text-xs font-black uppercase text-gray-500 mb-4">Channel Liquidation Performance</h4>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={liquidationChannelPerformance} layout="vertical">
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
            <Bar dataKey="sales" fill="#10b981" radius={[0, 10, 10, 0]} barSize={20} />
            <Bar dataKey="target" fill="#1f2937" radius={[0, 10, 10, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <PieIcon size={20} className="text-pink-400" />
          Capital Reinvestment Allocation
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={capitalAllocationData} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value" nameKey="category">
                {capitalAllocationData.map((entry, index) => <Cell key={index} fill={entry.fill} cornerRadius={4} />)}
              </Pie>
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <TrendingUp size={20} className="text-blue-400" />
          Target Acquisition Timeline
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={acquisitionTimelineData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="week" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip formatter={(value) => `$${value.toLocaleString()}`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Line type="monotone" dataKey="projectedFunds" name="Projected Funds" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, fill: '#8b5cf6' }} />
              <Line type="step" dataKey="targetAcquisition" name="Acquisition Goal" stroke="#3b82f6" strokeWidth={3} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

const TurnoverTrends = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="glass-card">
      <h3 className="text-xl font-black mb-8 flex items-center gap-3">
        <Activity size={20} className="text-blue-400" />
        Inventory Turnover Rate (ITR) Trends
      </h3>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={inventoryTurnoverData}>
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
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={categoryTurnoverPerformance}>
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
              <Pie data={regionalTurnoverData} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="rate" nameKey="region">
                {regionalTurnoverData.map((entry, index) => <Cell key={index} fill={entry.fill} cornerRadius={4} />)}
              </Pie>
              <Tooltip formatter={(value) => `${value}x`} contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <Clock size={20} className="text-amber-400" />
          Average Days to Sell (vs Target)
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={daysToSellData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="category" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Bar dataKey="days" name="Actual Days" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              <Line type="step" dataKey="target" name="Target Days" stroke="#10b981" strokeWidth={3} dot={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <BarChart3 size={20} className="text-rose-400" />
          Stock Movement Analysis
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={inventoryTurnoverData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Bar dataKey="inflow" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="outflow" fill="#F43F5E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

const SmartStockOptimization = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="glass-card mb-8">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-indigo-400">
        <Activity size={20} />
        AI Optimization Factor Analysis
      </h3>
      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="80%" data={optimizationFactors}>
            <PolarGrid stroke="#374151" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 'bold' }} />
            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
            <Radar name="Recommended" dataKey="B" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.6} />
            <Radar name="Current" dataKey="A" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.4} />
            <Legend />
            <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '12px' }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-6 flex items-center gap-3">
          <Zap size={20} className="text-purple-400" />
          Seasonal Stock Adjustments
        </h3>
        <p className="text-sm text-gray-400 mb-8">AI-suggested adjustments based on historical seasonal peaks.</p>
        <div className="space-y-4">
          {[
            { label: 'Q4 Holiday Rush', status: 'Pre-order Now', type: 'High Priority' },
            { label: 'Summer Clearance', status: 'Decrease Stock', type: 'Normal' },
            { label: 'End of Financial Year', status: 'Liquidate', type: 'Active' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-purple-500/5 border border-purple-500/20 rounded-2xl">
              <span className="font-bold">{item.label}</span>
              <span className="text-xs font-black text-purple-400 uppercase">{item.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-6 flex items-center gap-3">
          <TrendingUp size={20} className="text-emerald-400" />
          Top & Best Sellers
        </h3>
        <div className="space-y-4">
          {[
            { name: 'Ultra-thin Laptop 15"', sales: '1,240 units', velocity: '+12%', color: 'emerald' },
            { name: 'Noise Cancelling Headphones', sales: '980 units', velocity: '+8%', color: 'blue' },
            { name: 'Mechanical Keyboard RGB', sales: '750 units', velocity: '+15%', color: 'purple' },
          ].map((product, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-black text-xs">
                  {i + 1}
                </div>
                <span className="text-sm font-bold">{product.name}</span>
              </div>
              <div className="text-right">
                <p className="text-xs font-black">{product.sales}</p>
                <p className="text-[10px] text-emerald-400 font-black">{product.velocity}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="glass-card">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3">
        <TrendingUp size={20} className="text-indigo-400" />
        Predicted vs Actual Stock Level
      </h3>
      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={predictedStockData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
            <XAxis dataKey="name" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
            <Area type="monotone" dataKey="predicted" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} />
            <Area type="monotone" dataKey="actual" stroke="#ec4899" fill="#ec4899" fillOpacity={0.2} />
            <Legend />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="glass-card">
      <h3 className="text-xl font-black mb-6 flex items-center gap-3">
        <Clock size={20} className="text-cyan-400" />
        Periodic Optimization
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-2xl">
          <h4 className="font-bold mb-2">Month-End Balancing</h4>
          <p className="text-xs text-gray-500">Auto-redistribute stock across Hub Hub Hub to minimize transport costs.</p>
          <div className="mt-4 w-full bg-gray-800 h-2 rounded-full overflow-hidden">
            <div className="w-[75%] h-full bg-cyan-500"></div>
          </div>
        </div>
        <div className="p-4 bg-indigo-500/5 border border-indigo-500/20 rounded-2xl">
          <h4 className="font-bold mb-2">Weekend Peak Matching</h4>
          <p className="text-xs text-gray-500">AI predictions show 12% higher demand for 'Wireless Accessories' this weekend.</p>
          <button className="mt-4 text-xs font-black text-indigo-400 uppercase">Apply Adjustment</button>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="glass-card">
        <h3 className="text-xl font-black mb-6 flex items-center gap-3">
          <DollarSign size={20} className="text-emerald-400" />
          Optimization Cost Impact
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={optimizationCostData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="month" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Bar dataKey="currentCost" name="Current Cost" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="optimizedCost" name="Optimized Cost" fill="#10b981" radius={[4, 4, 0, 0]} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-xl font-black mb-6 flex items-center gap-3">
          <Activity size={20} className="text-blue-400" />
          AI Recommendation Accuracy
        </h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={recommendationAccuracyData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1F2937" />
              <XAxis dataKey="week" stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="#4B5563" fontSize={11} tickLine={false} axisLine={false} domain={[80, 100]} />
              <Tooltip contentStyle={{ backgroundColor: '#111827', border: 'none', borderRadius: '12px' }} />
              <Legend />
              <Line type="monotone" dataKey="accuracy" name="Accuracy (%)" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6, fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

// --- MAIN DASHBOARD ---

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Inventory Overview');

  const navItems = [
    { name: 'Inventory Overview', icon: LayoutDashboard },
    { name: 'Turnover & Trends', icon: Activity },
    { name: 'Smart Stock Optimization', icon: Zap },
    { name: 'Reorder & Overstock', icon: TrendingUp },
    { name: 'Availability Heatmap', icon: Globe },
    { name: 'Dead Stock ID', icon: Flame },
    { name: 'Fund-raising Liquidation', icon: DollarSign },
  ];

  const renderView = () => {
    switch (activeTab) {
      case 'Inventory Overview': return <InventoryOverview />;
      case 'Turnover & Trends': return <TurnoverTrends />;
      case 'Smart Stock Optimization': return <SmartStockOptimization />;
      case 'Reorder & Overstock': return <ReorderInsights />;
      case 'Availability Heatmap': return <AvailabilityHeatmap />;
      case 'Dead Stock ID': return <DeadStockManagement />;
      case 'Fund-raising Liquidation': return <LiquidationTool />;
      default: return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-gray-500 space-y-4">
          <Clock size={48} className="animate-pulse" />
          <p className="text-xl font-bold tracking-tight uppercase">Quantizing Neural Data...</p>
          <p className="text-sm">Populating "{activeTab}" with deep-learning insights.</p>
        </div>
      );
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

        <div className="mt-auto border-t border-gray-800 pt-8 space-y-2">
          <div className="nav-item opacity-60 hover:opacity-100">
            <SettingsIcon size={20} />
            <span className="nav-text font-bold text-sm">Settings</span>
          </div>
          <div className="nav-item opacity-60 hover:opacity-100">
            <HelpCircle size={20} />
            <span className="nav-text font-bold text-sm">Tech Support</span>
          </div>
          <div className="mt-6 glass-card p-4 bg-indigo-600/10 border-indigo-500/20">
            <p className="text-[10px] font-black uppercase text-indigo-400 mb-2">Cloud Synced</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-bold">Stable v7.4.2</span>
            </div>
          </div>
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
            <div className="flex items-center gap-3">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-10 h-10 rounded-xl border-4 border-[#0B1120] bg-gray-800 flex items-center justify-center font-bold text-xs ring-1 ring-white/5`}>
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-700">
                <ChevronDown size={20} />
              </div>
            </div>

            <div className="h-12 w-[1px] bg-gray-800"></div>

            <div className="flex items-center gap-5">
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

export default Dashboard;
