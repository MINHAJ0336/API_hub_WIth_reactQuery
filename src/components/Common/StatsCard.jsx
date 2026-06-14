import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon, color, trend, trendValue }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="stats-card"
      style={{
        background: 'white',
        borderRadius: '20px',
        padding: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: color || 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px'
        }}>
          {icon}
        </div>
        {trend && (
          <span style={{
            color: trend > 0 ? '#10b981' : '#ef4444',
            background: trend > 0 ? '#d1fae5' : '#fee2e2',
            padding: '4px 8px',
            borderRadius: '20px',
            fontSize: '12px',
            fontWeight: '600'
          }}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <h3 style={{ fontSize: '14px', color: '#64748b', marginBottom: '8px' }}>{title}</h3>
      <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b' }}>{value}</p>
      {trendValue && <p style={{ fontSize: '12px', color: '#64748b', marginTop: '8px' }}>{trendValue}</p>}
    </motion.div>
  );
};

export default StatsCard;