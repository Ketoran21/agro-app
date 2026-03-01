import React, { useState } from 'react'
import './UserProfile.css'

const UserProfile = () => {
  const [profile, setProfile] = useState({
    name: 'John Farmer',
    email: 'john.farmer@agroconnect.com',
    phone: '+1 (555) 123-4567',
    location: 'Iowa, USA',
    farmSize: '150 acres',
    cropTypes: ['Corn', 'Soybeans', 'Wheat'],
    joinDate: 'January 2023'
  })

  const [isEditing, setIsEditing] = useState(false)

  const handleInputChange = (field, value) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSave = () => {
    setIsEditing(false)
    // Here you would typically save to backend
    alert('Profile updated successfully!')
  }

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div className="profile-avatar">
          <span className="avatar-icon">👨‍🌾</span>
        </div>
        <div className="profile-info">
          <h1>{profile.name}</h1>
          <p className="profile-subtitle">Farmer since {profile.joinDate}</p>
        </div>
        <button 
          className="edit-btn"
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
        >
          {isEditing ? 'Save' : 'Edit Profile'}
        </button>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h2>Personal Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Full Name</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={profile.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              ) : (
                <span>{profile.name}</span>
              )}
            </div>
            <div className="info-item">
              <label>Email</label>
              {isEditing ? (
                <input 
                  type="email" 
                  value={profile.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
              ) : (
                <span>{profile.email}</span>
              )}
            </div>
            <div className="info-item">
              <label>Phone</label>
              {isEditing ? (
                <input 
                  type="tel" 
                  value={profile.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
              ) : (
                <span>{profile.phone}</span>
              )}
            </div>
            <div className="info-item">
              <label>Location</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={profile.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                />
              ) : (
                <span>{profile.location}</span>
              )}
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Farm Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <label>Farm Size</label>
              {isEditing ? (
                <input 
                  type="text" 
                  value={profile.farmSize}
                  onChange={(e) => handleInputChange('farmSize', e.target.value)}
                />
              ) : (
                <span>{profile.farmSize}</span>
              )}
            </div>
            <div className="info-item">
              <label>Crop Types</label>
              <div className="crop-tags">
                {profile.cropTypes.map((crop, index) => (
                  <span key={index} className="crop-tag">{crop}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Account Statistics</h2>
          <div className="stats-cards">
            <div className="stat-card">
              <h3>12</h3>
              <p>Active Crops</p>
            </div>
            <div className="stat-card">
              <h3>8</h3>
              <p>Harvests This Year</p>
            </div>
            <div className="stat-card">
              <h3>$45,000</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserProfile