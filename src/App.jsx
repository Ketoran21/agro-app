import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import UserLayout from './layouts/UserLayout'
import AdminLayout from './layouts/AdminLayout'
import UserHome from './pages/user/UserHome'
import UserProfile from './pages/user/UserProfile'
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageProducts from './pages/admin/ManageProducts'
import './App.css'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Navigate to="/user" replace />} />
        
        {/* User Routes */}
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<UserHome />} />
          <Route path="profile" element={<UserProfile />} />
        </Route>
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<ManageProducts />} />
        </Route>
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/user" replace />} />
      </Routes>
    </div>
  )
}

export default App