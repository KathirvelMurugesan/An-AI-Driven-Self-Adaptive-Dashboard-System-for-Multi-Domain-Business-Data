import re
import os

file_path = r"c:\Users\balasakthi\Downloads\Finall year project froend\Finall year project froend\inventory-dashboard\src\components\Dashboard.jsx"

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Dashboard
dashboard_pattern = r"const Dashboard = \(\) => {.*?const renderView = \(\) => {.*?default: return \("
dashboard_replacement = """const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Inventory Overview');
  const [inventoryData, setInventoryData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    const fetchInventory = async () => {
      try {
        const authStr = localStorage.getItem('admin_auth');
        const token = authStr ? JSON.parse(authStr).token : '';
        const response = await fetch('http://localhost:8000/api/inventory/', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await response.json();
        if (Array.isArray(data)) {
            console.log("Fetched Real-Time Inventory Data from DB:", data);
            setInventoryData(data);
        } else {
            console.warn("Inventory API returned non-array:", data);
            setInventoryData([]);
        }
      } catch (err) {
        console.error("Failed to fetch inventory data:", err);
        setInventoryData([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchInventory();
  }, []);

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
    if (isLoading && inventoryData.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-indigo-400 space-y-4">
          <Activity size={48} className="animate-spin" />
          <p className="text-xl font-bold uppercase tracking-tighter">Syncing Warehouse Data...</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'Inventory Overview': return <InventoryOverview inventoryData={inventoryData} />;
      case 'Turnover & Trends': return <TurnoverTrends inventoryData={inventoryData} />;
      case 'Smart Stock Optimization': return <SmartStockOptimization inventoryData={inventoryData} />;
      case 'Reorder & Overstock': return <ReorderInsights inventoryData={inventoryData} />;
      case 'Availability Heatmap': return <AvailabilityHeatmap inventoryData={inventoryData} />;
      case 'Dead Stock ID': return <DeadStockManagement inventoryData={inventoryData} />;
      case 'Fund-raising Liquidation': return <LiquidationTool inventoryData={inventoryData} />;
      default: return ("""

content = re.sub(dashboard_pattern, dashboard_replacement, content, flags=re.DOTALL)

# 2. Update InventoryOverview
overview_pattern = r"const InventoryOverview = \(\) => \((.*?)\n\);"
def overview_replacer(match):
    body = match.group(1)
    body = body.replace('value="$2.4M"', 'value={`$${(totalValue / 1000000).toFixed(1)}M`}')
    body = body.replace('value="12,450"', 'value={activeSKUs.toLocaleString()}')
    body = body.replace('value="42"', 'value={outOfStock.toString()}')
    body = body.replace('value="156"', 'value={lowStock.toString()}')
    body = body.replace('data={categoryDistribution}', 'data={realCategoryDistribution.length > 0 ? realCategoryDistribution : categoryDistribution}')
    body = body.replace('data={warehouseValueData}', 'data={realWarehouseValueData.length > 0 ? realWarehouseValueData : warehouseValueData}')
    
    return f"""const InventoryOverview = ({{ inventoryData = [] }}) => {{
  const totalValue = inventoryData.reduce((sum, item) => sum + ((item.quantity || 0) * (item.price || 0)), 0);
  const activeSKUs = new Set(inventoryData.map(item => item.skuId)).size;
  const outOfStock = inventoryData.filter(item => item.quantity === 0).length;
  const lowStock = inventoryData.filter(item => item.quantity > 0 && item.quantity < 10).length;

  const realCategoryDistribution = Object.entries(inventoryData.reduce((acc, item) => {{
    const cat = item.manufacturer || 'Uncategorized';
    acc[cat] = (acc[cat] || 0) + ((item.quantity || 0) * (item.price || 0));
    return acc;
  }}, {{}})).map(([name, value], i) => ({{ name, value, color: ['#6366f1', '#8b5cf6', '#ec4899', '#06b6d4'][i % 4] }}));

  const realWarehouseValueData = Object.entries(inventoryData.reduce((acc, item) => {{
    const mfr = item.manufacturer || 'Unknown';
    acc[mfr] = (acc[mfr] || 0) + ((item.quantity || 0) * (item.price || 0));
    return acc;
  }}, {{}})).map(([name, value]) => ({{ name, value }}));

  return ({body}
  );
}};"""

content = re.sub(overview_pattern, overview_replacer, content, flags=re.DOTALL)

# 3. Add inventoryData prop to all other components
components = [
    "AvailabilityHeatmap",
    "ReorderInsights",
    "DeadStockManagement",
    "LiquidationTool",
    "TurnoverTrends",
    "SmartStockOptimization"
]

for comp in components:
    # We replace `const CompName = () => (` with `const CompName = ({ inventoryData = [] }) => (`
    content = content.replace(f"const {comp} = () => (", f"const {comp} = ({{ inventoryData = [] }}) => (")

# For DeadStockManagement, replace data map
dead_stock_pattern = r"const DeadStockManagement = \(\{ inventoryData = \[\] \}\) => \((.*?)\n\);"
def dead_stock_replacer(match):
    body = match.group(1)
    return f"""const DeadStockManagement = ({{ inventoryData = [] }}) => {{
  const deadStockItems = inventoryData.filter(i => i.quantity > 0 && (new Date() - new Date(i.createdAt)) > 90 * 24 * 60 * 60 * 1000);
  const realDeadStockData = inventoryData.length > 0 ? [
    {{ name: 'Aging > 90d', value: deadStockItems.length, fill: '#F43F5E' }},
    {{ name: 'Active', value: inventoryData.length - deadStockItems.length, fill: '#10B981' }}
  ] : deadStockData;

  return ({body.replace('data={deadStockData}', 'data={realDeadStockData}')}
  );
}};"""

content = re.sub(dead_stock_pattern, dead_stock_replacer, content, flags=re.DOTALL)

with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)
print("Updated successfully")
