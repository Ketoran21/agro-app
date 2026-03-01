import React, { useState } from 'react'
import './AdminDashboard.css'

const AdminDashboard = () => {
  const [dashboardData] = useState({
    totalUsers: 1250,
    totalProducts: 89,
    totalRevenue: 125000,
    activeOrders: 45
  })

  const recentActivities = [
    { id: 1, action: 'New user registered', user: 'Sarah Johnson', time: '2 hours ago' },
    { id: 2, action: 'Product updated', user: 'Admin', time: '4 hours ago' },
    { id: 3, action: 'Order completed', user: 'Mike Wilson', time: '6 hours ago' },
    { id: 4, action: 'New product added', user: 'Admin', time: '1 day ago' },
    { id: 5, action: 'User profile updated', user: 'Emma Davis', time: '2 days ago' }
  ]

  const topProducts = [
    { name: 'Organic Fertilizer', sales: 245, revenue: '$12,250' },
    { name: 'Corn Seeds', sales: 189, revenue: '$9,450' },
    { name: 'Irrigation System', sales: 67, revenue: '$33,500' },
    { name: 'Pesticide Spray', sales: 156, revenue: '$7,800' }
  ]

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back! Here's what's happening with AgroConnect today.</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{dashboardData.totalUsers.toLocaleString()}</h3>
            <p>Total Users</p>
          </div>
          <div className="stat-change positive">+12%</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>{dashboardData.totalProducts}</h3>
            <p>Total Products</p>
          </div>
          <div className="stat-change positive">+5%</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>${dashboardData.totalRevenue.toLocaleString()}</h3>
            <p>Total Revenue</p>
          </div>
          <div className="stat-change positive">+18%</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-info">
            <h3>{dashboardData.activeOrders}</h3>
            <p>Active Orders</p>
          </div>
          <div className="stat-change negative">-3%</div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <h2>Recent Activities</h2>
          <div className="activities-list">
            {recentActivities.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-info">
                  <p className="activity-action">{activity.action}</p>
                  <p className="activity-user">by {activity.user}</p>
                </div>
                <span className="activity-time">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-section">
          <h2>Top Selling Products</h2>
          <div className="products-table">
            <div className="table-header">
              <span>Product</span>
              <span>Sales</span>
              <span>Revenue</span>
            </div>
            {topProducts.map((product, index) => (
              <div key={index} className="table-row">
                <span className="product-name">{product.name}</span>
                <span className="product-sales">{product.sales}</span>
                <span className="product-revenue">{product.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-btn">Add New Product</button>
          <button className="action-btn">View All Users</button>
          <button className="action-btn">Generate Report</button>
          <button className="action-btn">System Settings</button>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard