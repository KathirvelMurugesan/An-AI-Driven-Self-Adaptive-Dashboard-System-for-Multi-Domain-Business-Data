import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

import SegmentsPage from './pages/SegmentsPage';
import RetentionPage from './pages/RetentionPage';
import LifetimeValuePage from './pages/LifetimeValuePage';
import ProductAffinityPage from './pages/ProductAffinityPage';
import AiOffersPage from './pages/AiOffersPage';

// Styles are now handled by the root index.css or encapsulated

function App() {
  return (
    <div className="flex h-full overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="overview" element={<Dashboard />} />
            <Route path="segments" element={<SegmentsPage />} />
            <Route path="retention" element={<RetentionPage />} />
            <Route path="lifetime-value" element={<LifetimeValuePage />} />
            <Route path="product-affinity" element={<ProductAffinityPage />} />
            <Route path="ai-offers" element={<AiOffersPage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
