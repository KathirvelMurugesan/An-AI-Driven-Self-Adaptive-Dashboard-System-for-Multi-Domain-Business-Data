import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SalesApp from './apps/sales/App'
import InventoryApp from './apps/inventory/App'
import CustomerApp from './apps/customer/App'
import FinancialApp from './apps/financial/App'

import Login from './pages/Login'
import Register from './pages/Register'
import MainDashboard from './pages/MainDashboard'
import Settings from './pages/Settings'

import ChatBotWidget from './components/ChatBotWidget'

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<MainDashboard />} />
                <Route path="/settings" element={<Settings />} />
                
                <Route path="sales/*" element={<SalesApp />} />
                <Route path="inventory/*" element={<InventoryApp />} />
                <Route path="customer/*" element={<CustomerApp />} />
                <Route path="customers/*" element={<Navigate to="/customer" replace />} />
                <Route path="financial/*" element={<FinancialApp />} />
                <Route path="finance/*" element={<Navigate to="/financial" replace />} />
            </Routes>
            <ChatBotWidget />
        </>
    )
}

export default App
