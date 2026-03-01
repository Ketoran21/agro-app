import React from 'react'
import './UserHome.css'

const UserHome = () => {
  const features = [
    {
      icon: '🌱',
      title: 'Crop Management',
      description: 'Track and manage your crops with our advanced monitoring system'
    },
    {
      icon: '📊',
      title: 'Analytics',
      description: 'Get insights into your farming data and optimize your yield'
    },
    {
      icon: '🌤️',
      title: 'Weather Updates',
      description: 'Stay updated with real-time weather information for better planning'
    },
    {
      icon: '💰',
      title: 'Market Prices',
      description: 'Access current market prices to make informed selling decisions'
    }
  ]

  return (
    <div className="user-home">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to AgroConnect</h1>
          <p>Your digital farming companion for modern agriculture</p>
          <button className="cta-button">Get Started</button>
        </div>
        <div className="hero-image">
          <span className="hero-emoji">🚜</span>
        </div>
      </section>

      <section className="features-section">
        <h2>Our Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="stats-section">
        <h2>Platform Statistics</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <h3>1,250+</h3>
            <p>Active Farmers</p>
          </div>
          <div className="stat-item">
            <h3>50,000+</h3>
            <p>Acres Managed</p>
          </div>
          <div className="stat-item">
            <h3>95%</h3>
            <p>Satisfaction Rate</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Support Available</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default UserHome