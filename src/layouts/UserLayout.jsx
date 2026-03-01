import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import './UserLayout.css'

const UserLayout = () => {
  const location = useLocation()

  return (
    <div className="user-layout">
      <nav className="user-navbar">
        <div className="nav-brand">
          <h2>🌾 AgroConnect</h2>
          <span className="user-badge">User Portal</span>
        </div>
        
        <div className="nav-links">
          <Link 
            to="/user" 
            className={`nav-link ${location.pathname === '/user' ? 'active' : ''}`}
          >
            Home
          </Link>
          <Link 
            to="/user/profile" 
            className={`nav-link ${location.pathname === '/user/profile' ? 'active' : ''}`}
          >
            Profile
          </Link>
        </div>

        <div className="nav-actions">
          <Link to="/admin" className="admin-link-btn">
            Admin Portal →
          </Link>
        </div>
      </nav>

      <main className="user-main-content">
        <Outlet />
      </main>

      <footer className="user-footer">
        <p>&copy; 2024 AgroConnect. Empowering farmers with technology.</p>
      </footer>
    </div>
  )
}

export default UserLayout