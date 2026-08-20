import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SalesApp from './apps/sales/App'
import InventoryApp from './apps/inventory/App'
import CustomerApp from './apps/customer/App'
import FinancialApp from './apps/financial/App'

import Login from './pages/Login'
import MainDashboard from './pages/MainDashboard'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<MainDashboard />} />
            
            <Route path="sales/*" element={<SalesApp />} />
            <Route path="inventory/*" element={<InventoryApp />} />
            <Route path="customer/*" element={<CustomerApp />} />
            <Route path="customers/*" element={<Navigate to="/customer" replace />} />
            <Route path="financial/*" element={<FinancialApp />} />
            <Route path="finance/*" element={<Navigate to="/financial" replace />} />
        </Routes>
    )
}

export default App
