import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDummyUsers } from '../../hooks/useDummyJSON';
import LoadingSpinner from '../Common/LoadingSpinner';
import { useTheme } from '../../context/ThemeContext';
import '../../styles/dummyjson.css';

const DummyJSON = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [filterGender, setFilterGender] = useState('all');
  const { data: users, isLoading, isError, refetch } = useDummyUsers(12);
  const { darkMode, colors } = useTheme();

  if (isLoading) return <LoadingSpinner message="Loading amazing users..." />;
  if (isError) return <div style={{ textAlign: 'center', padding: '40px', color: '#ef4444' }}>Error loading users</div>;

  let filteredUsers = users || [];
  
  if (searchTerm) {
    filteredUsers = filteredUsers.filter(user =>
      `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm)
    );
  }
  
  if (filterGender !== 'all') {
    filteredUsers = filteredUsers.filter(user => user.gender === filterGender);
  }

  return (
    <div className="dummyjson-container">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="users-hero"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}20 0%, ${colors.secondary}20 100%)`,
          borderBottom: `3px solid ${colors.primary}`
        }}
      >
        <div className="hero-content">
          <div className="hero-icon">👥</div>
          <div>
            <h1 className="hero-title">User<span className="gradient-text">Directory</span></h1>
            <p className="hero-subtitle">Complete user profiles and professional details</p>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="stat-number">{users?.length || 0}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">
              {users?.filter(u => u.gender === 'male').length || 0}
            </div>
            <div className="stat-label">Male</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">
              {users?.filter(u => u.gender === 'female').length || 0}
            </div>
            <div className="stat-label">Female</div>
          </div>
        </div>
      </motion.div>

      {/* Controls Bar */}
      <div className="users-controls">
        <div className="search-section">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search users by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input-modern"
            />
            {searchTerm && (
              <button className="clear-search" onClick={() => setSearchTerm('')}>
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="controls-right">
          <div className="filter-chips">
            <button
              className={`filter-chip ${filterGender === 'all' ? 'active' : ''}`}
              onClick={() => setFilterGender('all')}
            >
              <span>🌐</span> All
            </button>
            <button
              className={`filter-chip ${filterGender === 'male' ? 'active' : ''}`}
              onClick={() => setFilterGender('male')}
            >
              <span>👨</span> Male
            </button>
            <button
              className={`filter-chip ${filterGender === 'female' ? 'active' : ''}`}
              onClick={() => setFilterGender('female')}
            >
              <span>👩</span> Female
            </button>
          </div>

          <button onClick={() => refetch()} className="refresh-btn-premium">
            <span>🔄</span> Refresh
          </button>
        </div>
      </div>

      {/* Users Display */}
      {filteredUsers.length === 0 ? (
        <div className="no-users">
          <div className="no-users-icon">🔍</div>
          <h3>No users found</h3>
          <p>Try adjusting your search or filter criteria</p>
          <button onClick={() => { setSearchTerm(''); setFilterGender('all'); }} className="reset-btn">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="users-grid-premium">
          <AnimatePresence>
            {filteredUsers.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ delay: index * 0.05 }}
                className="user-card-premium"
                onClick={() => setSelectedUser(user)}
              >
                {/* Cover Image */}
                <div className="user-cover"></div>
                
                {/* Avatar */}
                <div className="user-avatar-premium">
                  <div className="avatar-wrapper">
                    <div className="avatar-inner">
                      {user.firstName[0]}{user.lastName[0]}
                    </div>
                  </div>
                  <div className={`user-status-badge ${index % 2 === 0 ? 'online' : 'offline'}`}></div>
                </div>
                
                {/* User Info */}
                <div className="user-info-premium">
                  <h3 className="user-name-premium">{user.firstName} {user.lastName}</h3>
                  <p className="user-username-premium">@{user.username || `${user.firstName}${user.lastName}`.toLowerCase()}</p>
                  
                  {/* Stats Row */}
                  <div className="user-stats-row">
                    <div className="user-stat">
                      <div className="stat-value">{Math.floor(Math.random() * 1000)}</div>
                      <div className="stat-label-small">Followers</div>
                    </div>
                    <div className="user-stat">
                      <div className="stat-value">{Math.floor(Math.random() * 500)}</div>
                      <div className="stat-label-small">Following</div>
                    </div>
                    <div className="user-stat">
                      <div className="stat-value">{user.age || 25}</div>
                      <div className="stat-label-small">Age</div>
                    </div>
                  </div>
                  
                  {/* User Details */}
                  <div className="user-details-premium">
                    <div className="detail-item-premium">
                      <span className="detail-icon">📧</span>
                      <div className="detail-text">
                        <span className="detail-label">Email:</span> {user.email}
                      </div>
                    </div>
                    <div className="detail-item-premium">
                      <span className="detail-icon">📱</span>
                      <div className="detail-text">
                        <span className="detail-label">Phone:</span> {user.phone}
                      </div>
                    </div>
                    <div className="detail-item-premium">
                      <span className="detail-icon">📍</span>
                      <div className="detail-text">
                        <span className="detail-label">Location:</span> {user.address?.city}, {user.address?.country}
                      </div>
                    </div>
                  </div>
                  
                  {/* Tags */}
                  <div className="user-tags">
                    <span className="user-tag">#{user.gender}</span>
                    <span className="user-tag">#{user.age} years</span>
                    <span className="user-tag">#verified</span>
                    <span className="user-tag">#active</span>
                  </div>
                  
                  {/* Actions */}
                  <div className="user-actions-premium">
                    <button className="btn-message-premium">
                      <span>💬</span> Message
                    </button>
                    <button className="btn-follow-premium">
                      <span>👥</span> Follow
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* User Detail Modal */}
      <AnimatePresence>
        {selectedUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="user-modal-overlay"
            onClick={() => setSelectedUser(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="user-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="user-modal-close" onClick={() => setSelectedUser(null)}>✕</button>
              
              <div className="user-modal-body">
                <div className="user-modal-header">
                  <div className="user-modal-avatar">
                    {selectedUser.firstName[0]}{selectedUser.lastName[0]}
                  </div>
                  <div className="user-modal-info">
                    <h2 className="user-modal-name">{selectedUser.firstName} {selectedUser.lastName}</h2>
                    <p className="user-modal-bio">@{selectedUser.username || `${selectedUser.firstName}${selectedUser.lastName}`.toLowerCase()}</p>
                    <div className="user-modal-stats">
                      <div className="modal-stat">
                        <div className="modal-stat-value">1,234</div>
                        <div className="modal-stat-label">Followers</div>
                      </div>
                      <div className="modal-stat">
                        <div className="modal-stat-value">567</div>
                        <div className="modal-stat-label">Following</div>
                      </div>
                      <div className="modal-stat">
                        <div className="modal-stat-value">89</div>
                        <div className="modal-stat-label">Posts</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="user-modal-details">
                  <div className="detail-card">
                    <h4>Personal Information</h4>
                    <p>📧 {selectedUser.email}</p>
                    <p>📱 {selectedUser.phone}</p>
                    <p>🎂 Age: {selectedUser.age} years</p>
                    <p>⚥ Gender: {selectedUser.gender}</p>
                  </div>
                  <div className="detail-card">
                    <h4>Address</h4>
                    <p>📍 {selectedUser.address?.street}</p>
                    <p>🏙️ {selectedUser.address?.city}</p>
                    <p>📮 {selectedUser.address?.zipcode}</p>
                    <p>🌍 {selectedUser.address?.country}</p>
                  </div>
                  <div className="detail-card">
                    <h4>Company</h4>
                    <p>🏢 {selectedUser.company?.name || 'Freelancer'}</p>
                    <p>💼 {selectedUser.company?.title || 'Professional'}</p>
                    <p>📝 "{selectedUser.company?.catchPhrase || 'Making the world better'}"</p>
                  </div>
                  <div className="detail-card">
                    <h4>Social & More</h4>
                    <p>🌐 Portfolio: {selectedUser.domain || 'example.com'}</p>
                    <p>🐦 Twitter: @{selectedUser.username}</p>
                    <p>📧 Joined: 2024</p>
                  </div>
                </div>
                
                <div className="user-modal-actions">
                  <button className="btn-message-premium">💬 Send Message</button>
                  <button className="btn-connect-premium">🔗 Connect</button>
                  <button className="btn-follow-premium">👥 Follow</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DummyJSON;