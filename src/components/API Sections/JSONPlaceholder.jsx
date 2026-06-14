import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { usePosts, useUsers } from '../../hooks/useJSONPlaceholder';
import LoadingSpinner from '../Common/LoadingSpinner';
import { useTheme } from '../../context/ThemeContext';

const JSONPlaceholder = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { data: posts, isLoading, isError, refetch } = usePosts(12);
  const { data: users } = useUsers();
  const { darkMode, colors } = useTheme();

  if (isLoading) return <LoadingSpinner message="Loading posts..." />;
  if (isError) return <div style={{ textAlign: 'center', padding: '40px', color: '#ef4444' }}>Error loading data</div>;

  const filteredPosts = posts?.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.body.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getUserName = (userId) => {
    const user = users?.find(u => u.id === userId);
    return user?.name || 'Unknown User';
  };

  return (
    <div>
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: colors.gradient,
          borderRadius: '30px',
          padding: '50px',
          marginBottom: '40px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
          animation: 'rotate 20s linear infinite'
        }} />
        <h1 style={{
          fontSize: '2.5rem',
          marginBottom: '10px',
          color: 'white',
          position: 'relative',
          zIndex: 1
        }}>
          📝 JSONPlaceholder
        </h1>
        <p style={{
          fontSize: '1.1rem',
          opacity: 0.9,
          color: 'white',
          position: 'relative',
          zIndex: 1
        }}>
          Real-time posts with user information
        </p>
        <button
          onClick={() => refetch()}
          style={{
            marginTop: '20px',
            padding: '12px 30px',
            background: 'rgba(255,255,255,0.2)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '50px',
            color: 'white',
            cursor: 'pointer',
            fontWeight: 'bold',
            backdropFilter: 'blur(10px)',
            position: 'relative',
            zIndex: 1
          }}
        >
          🔄 Refresh Posts
        </button>
      </motion.div>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="🔍 Search posts by title or content..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: '100%',
          padding: '15px 20px',
          border: `2px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
          borderRadius: '15px',
          fontSize: '16px',
          marginBottom: '30px',
          background: darkMode ? '#1e293b' : 'white',
          color: darkMode ? 'white' : '#1e293b',
          transition: 'all 0.3s ease'
        }}
      />

      {/* Posts Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
        gap: '25px'
      }}>
        {filteredPosts?.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -8 }}
            style={{
              background: darkMode ? '#1e293b' : 'white',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: darkMode 
                ? '0 4px 6px rgba(0,0,0,0.3)'
                : '0 4px 6px rgba(0,0,0,0.07)',
              transition: 'all 0.3s ease'
            }}
          >
            {/* Card Header */}
            <div style={{
              padding: '15px 20px',
              background: colors.gradient,
              color: 'white'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{
                  background: 'rgba(255,255,255,0.2)',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontSize: '0.75rem'
                }}>
                  Post #{post.id}
                </span>
                <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                  🕒 2 hours ago
                </span>
              </div>
            </div>

            {/* Author Info */}
            <div style={{
              padding: '15px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              borderBottom: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`
            }}>
              <div style={{
                width: '45px',
                height: '45px',
                background: colors.gradient,
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1.2rem'
              }}>
                {getUserName(post.userId).charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-primary)' }}>
                  {getUserName(post.userId)}
                </h4>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Community Member
                </p>
              </div>
            </div>

            {/* Content */}
            <div style={{ padding: '20px' }}>
              <h3 style={{
                fontSize: '1.2rem',
                marginBottom: '12px',
                color: 'var(--text-primary)'
              }}>
                {post.title}
              </h3>
              <p style={{
                color: 'var(--text-secondary)',
                lineHeight: '1.6',
                marginBottom: '20px'
              }}>
                {post.body.substring(0, 150)}...
              </p>

              {/* Actions */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '15px',
                borderTop: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`
              }}>
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    ❤️ 1.2k
                  </button>
                  <button style={{
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    💬 89
                  </button>
                </div>
                <button style={{
                  background: colors.gradient,
                  border: 'none',
                  padding: '8px 20px',
                  borderRadius: '25px',
                  color: 'white',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}>
                  Read More →
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <style>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default JSONPlaceholder;