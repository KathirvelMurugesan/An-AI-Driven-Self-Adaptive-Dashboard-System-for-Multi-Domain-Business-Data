import React, { useState } from 'react';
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

function App() {
    const [activeTab, setActiveTab] = useState('overview');

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return <Overview />;
            case 'regional': return <Regional />;
            case 'products': return <Products />;
            case 'trends': return <Trends />;
            case 'channels': return <Channels />;
            case 'promotions': return <Promotions />;
            case 'returns': return <Returns />;
            case 'ai-insights': return <AIInsights />;
            default: return <Overview />;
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
        <div className="flex h-screen w-full overflow-hidden bg-[#0B1120] text-slate-200">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar activeTabLabel={activeTabLabel} />
                <main className="flex-1 overflow-y-auto p-8">
                    {renderContent()}
                </main>
            </div>
        </div>
    );
}

export default App;
