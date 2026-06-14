import React, { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';

const Navbar = ({ activeApi, setActiveApi }) => {
  const { darkMode, toggleDarkMode, accentColor, changeAccentColor, allColors } = useTheme();
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  const apis = [
    { id: 'jsonplaceholder', name: 'Posts', icon: '📝' },
    { id: 'fakestore', name: 'Products', icon: '🛍️' },
    { id: 'dummyjson', name: 'Users', icon: '👥' },
  ];

  const colorOptions = [
    { name: 'purple', color: '#8b5cf6', label: '💜 Purple' },
    { name: 'blue', color: '#3b82f6', label: '💙 Blue' },
    { name: 'green', color: '#10b981', label: '💚 Green' },
    { name: 'orange', color: '#f59e0b', label: '🧡 Orange' },
    { name: 'pink', color: '#ec4899', label: '💗 Pink' },
    { name: 'cyan', color: '#06b6d4', label: '💎 Cyan' },
  ];

  return (
    <>
      <nav style={{
        background: darkMode ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '1rem 2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {/* Logo */}
          <div style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                fontSize: '2rem',
                animation: 'float 3s ease-in-out infinite'
              }}>
                🚀
              </div>
              <div>
                <h1 style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  margin: 0
                }}>
                  API<span style={{
                    background: 'var(--accent-gradient)',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent'
                  }}>Hub</span>
                </h1>
                <p style={{
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  margin: 0
                }}>
                  Multi-API Dashboard
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            flexWrap: 'wrap'
          }}>
            {apis.map(api => (
              <button
                key={api.id}
                onClick={() => setActiveApi(api.id)}
                style={{
                  padding: '0.6rem 1.2rem',
                  border: 'none',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  background: activeApi === api.id ? 'var(--accent-gradient)' : 'transparent',
                  color: activeApi === api.id ? 'white' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                <span>{api.icon}</span>
                <span>{api.name}</span>
              </button>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            {/* Color Picker */}
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: `conic-gradient(from 0deg, #8b5cf6, #3b82f6, #10b981, #f59e0b, #ec4899, #06b6d4, #8b5cf6)`,
                  border: `2px solid ${darkMode ? '#fff' : '#1e293b'}`,
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'rotate(180deg)'}
                onMouseLeave={(e) => e.target.style.transform = 'rotate(0deg)'}
              />
              
              {showColorPicker && (
                <div style={{
                  position: 'absolute',
                  top: '50px',
                  right: 0,
                  background: darkMode ? '#1e293b' : 'white',
                  borderRadius: '12px',
                  padding: '10px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                  zIndex: 1000,
                  minWidth: '150px'
                }}>
                  <p style={{
                    padding: '8px',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    color: 'var(--text-primary)'
                  }}>Choose Theme Color</p>
                  {colorOptions.map(color => (
                    <button
                      key={color.name}
                      onClick={() => {
                        changeAccentColor(color.name);
                        setShowColorPicker(false);
                      }}
                      style={{
                        width: '100%',
                        padding: '8px',
                        margin: '4px 0',
                        border: 'none',
                        borderRadius: '8px',
                        background: accentColor === color.name ? color.color : 'transparent',
                        color: accentColor === color.name ? 'white' : 'var(--text-primary)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <span style={{ fontSize: '1.2rem' }}>{color.label.split(' ')[0]}</span>
                      <span>{color.label.split(' ')[1]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleDarkMode}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`,
                background: darkMode ? '#1e293b' : '#f8fafc',
                cursor: 'pointer',
                fontSize: '1.2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                color: 'var(--text-primary)'
              }}
              className="mobile-menu-btn"
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;