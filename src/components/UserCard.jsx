import React from 'react';

const UserCard = ({ user }) => {
  return (
    <div className="card user-card">
      <div className="user-avatar">
        {user.firstName[0]}{user.lastName[0]}
      </div>
      <h3>{user.firstName} {user.lastName}</h3>
      <div className="user-info">
        <p>📧 {user.email}</p>
        <p>📱 {user.phone}</p>
        <p>📍 {user.address?.city}, {user.address?.country}</p>
        <p>🏢 {user.company?.name || 'No company'}</p>
      </div>
    </div>
  );
};

export default UserCard;