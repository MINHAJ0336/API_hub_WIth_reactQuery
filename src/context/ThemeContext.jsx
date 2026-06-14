import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true; // Default to dark mode
  });

  const [accentColor, setAccentColor] = useState(() => {
    return localStorage.getItem('accentColor') || 'purple';
  });

  const colors = {
    purple: {
      primary: '#8b5cf6',
      secondary: '#7c3aed',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    },
    blue: {
      primary: '#3b82f6',
      secondary: '#2563eb',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    },
    green: {
      primary: '#10b981',
      secondary: '#059669',
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    },
    orange: {
      primary: '#f59e0b',
      secondary: '#d97706',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    },
    pink: {
      primary: '#ec4899',
      secondary: '#db2777',
      gradient: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
    },
    cyan: {
      primary: '#06b6d4',
      secondary: '#0891b2',
      gradient: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    },
  };

  const currentColors = colors[accentColor] || colors.purple;

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    localStorage.setItem('accentColor', accentColor);
    
    if (darkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
    
    // Apply accent color CSS variables
    document.documentElement.style.setProperty('--accent-primary', currentColors.primary);
    document.documentElement.style.setProperty('--accent-secondary', currentColors.secondary);
    document.documentElement.style.setProperty('--accent-gradient', currentColors.gradient);
  }, [darkMode, accentColor, currentColors]);

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const changeAccentColor = (color) => setAccentColor(color);

  return (
    <ThemeContext.Provider value={{ 
      darkMode, 
      toggleDarkMode, 
      accentColor, 
      changeAccentColor,
      colors: currentColors,
      allColors: colors
    }}>
      {children}
    </ThemeContext.Provider>
  );
};