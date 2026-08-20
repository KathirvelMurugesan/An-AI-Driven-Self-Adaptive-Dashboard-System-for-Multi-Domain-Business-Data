import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Overview from './components/Dashboard/Overview';
import Regional from './components/Dashboard/Regional';
import Products from './components/Dashboard/Products';
import Trends from './components/Dashboard/Trends';
import Channels from './components/Dashboard/Channels';
import Promotions from './components/Dashboard/Promotions';
import Returns from './components/Dashboard/Returns';
import AIInsights from './components/Dashboard/AIInsights';
import { ErrorBoundary } from '../../components/ErrorBoundary';

function App() {
    const [activeTab, setActiveTab] = useState('overview');
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSales = async () => {
            try {
                const authStr = localStorage.getItem('admin_auth');
                const token = authStr ? JSON.parse(authStr).token : '';
                const response = await fetch('http://localhost:8001/api/sales/', {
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

    const renderContent = () => {
        const props = { sales, loading };
        switch (activeTab) {
            case 'overview': return <Overview {...props} />;
            case 'regional': return <Regional {...props} />;
            case 'products': return <Products {...props} />;
            case 'trends': return <Trends {...props} />;
            case 'channels': return <Channels {...props} />;
            case 'promotions': return <Promotions {...props} />;
            case 'returns': return <Returns {...props} />;
            case 'ai-insights': return <AIInsights {...props} />;
            default: return <Overview {...props} />;
        }
    };

    const activeTabLabel = {
        'overview': 'Sales Overview',
        'regional': 'Regional Performance',
        'products': 'Product Analytics',
        'trends': 'Trends & Forecasting',
        'channels': 'Channel Breakdown',
        'promotions': 'Promotions & Discounts',
        'returns': 'Returns & Refunds',
        'ai-insights': 'AI Sales Boost'
    }[activeTab];

    return (
        <ErrorBoundary>
            <div className="flex h-screen w-full overflow-hidden bg-[#0B1120] text-slate-200">
                <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                <div className="flex-1 flex flex-col overflow-hidden">
                    <Navbar activeTabLabel={activeTabLabel} />
                    <main className="flex-1 overflow-y-auto p-8">
                        {renderContent()}
                    </main>
                </div>
            </div>
        </ErrorBoundary>
    );
}

export default App;
