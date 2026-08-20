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

import './index.css';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/overview" element={<Dashboard />} />
          <Route path="/segments" element={<SegmentsPage />} />
          <Route path="/retention" element={<RetentionPage />} />
          <Route path="/lifetime-value" element={<LifetimeValuePage />} />
          <Route path="/product-affinity" element={<ProductAffinityPage />} />
          <Route path="/ai-offers" element={<AiOffersPage />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
