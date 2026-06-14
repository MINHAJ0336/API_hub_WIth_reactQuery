import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SearchFilter = ({ onSearch, onFilter, categories, placeholder }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (onSearch) onSearch(value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (onFilter) onFilter(category);
  };

  return (
    <div className="search-filter-container" style={{ marginBottom: '30px' }}>
      <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <input
            type="text"
            placeholder={placeholder || "Search..."}
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
            style={{
              width: '100%',
              padding: '14px 20px',
              border: '2px solid #e2e8f0',
              borderRadius: '12px',
              fontSize: '16px',
              transition: 'all 0.3s ease'
            }}
          />
          <span style={{
            position: 'absolute',
            right: '15px',
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: '20px'
          }}>
            🔍
          </span>
        </div>
        
        {categories && (
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn btn-outline"
            style={{
              padding: '12px 24px',
              border: '2px solid #6366f1',
              borderRadius: '12px',
              background: 'transparent',
              color: '#6366f1',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontWeight: '600'
            }}
          >
            <span>⚙️</span> Filters
          </button>
        )}
      </div>

      <AnimatePresence>
        {showFilters && categories && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ marginTop: '15px', overflow: 'hidden' }}
          >
            <div style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              padding: '15px',
              background: '#f8fafc',
              borderRadius: '12px'
            }}>
              <button
                onClick={() => handleCategoryChange('all')}
                className={`filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
                style={{
                  padding: '8px 16px',
                  borderRadius: '20px',
                  border: 'none',
                  cursor: 'pointer',
                  background: selectedCategory === 'all' ? '#6366f1' : 'white',
                  color: selectedCategory === 'all' ? 'white' : '#64748b',
                  transition: 'all 0.3s ease'
                }}
              >
                All
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`filter-chip ${selectedCategory === category ? 'active' : ''}`}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    border: 'none',
                    cursor: 'pointer',
                    background: selectedCategory === category ? '#6366f1' : 'white',
                    color: selectedCategory === category ? 'white' : '#64748b',
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchFilter;