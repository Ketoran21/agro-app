import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import './AdminLayout.css'

const AdminLayout = () => {
  const location = useLocation()

  return (
    <div className="admin-layout">
      <nav className="admin-navbar">
        <div className="nav-brand">
          <h2>🌾 AgroConnect</h2>
          <span className="admin-badge">Admin Panel</span>
        </div>
        
        <div className="nav-links">
          <Link 
            to="/admin" 
            className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
          >
            Dashboard
          </Link>
          <Link 
            to="/admin/products" 
            className={`nav-link ${location.pathname === '/admin/products' ? 'active' : ''}`}
          >
            Manage Products
          </Link>
        </div>

        <div className="nav-actions">
          <div className="admin-info">
            <span className="admin-name">Admin User</span>
            <span className="admin-role">Administrator</span>
          </div>
          <Link to="/user" className="user-link-btn">
            User Portal →
          </Link>
        </div>
      </nav>

      <main className="admin-main-content">
        <Outlet />
      </main>

      <footer className="admin-footer">
        <p>&copy; 2024 AgroConnect Admin Panel. Manage your agricultural platform.</p>
      </footer>
    </div>
  )
}

export default AdminLayout