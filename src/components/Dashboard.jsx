import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Layout/Navbar';
import JSONPlaceholder from './API Sections/JSONPlaceholder';
import FakeStore from './API Sections/FakeStore';
import DummyJSON from './API Sections/DummyJSON';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const [activeApi, setActiveApi] = useState('jsonplaceholder');
  const { darkMode } = useTheme();

  const renderActiveComponent = () => {
    switch(activeApi) {
      case 'jsonplaceholder':
        return <JSONPlaceholder />;
      case 'fakestore':
        return <FakeStore />;
      case 'dummyjson':
        return <DummyJSON />;
      default:
        return <JSONPlaceholder />;
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: darkMode 
        ? 'radial-gradient(circle at 10% 20%, #0f172a 0%, #1e1b4b 100%)'
        : 'radial-gradient(circle at 10% 20%, #f8fafc 0%, #e0e7ff 100%)',
      transition: 'background 0.5s ease'
    }}>
      <Navbar activeApi={activeApi} setActiveApi={setActiveApi} />
      
      <div className="container" style={{ padding: '40px 20px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeApi}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderActiveComponent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Dashboard;