import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProducts, useCategories } from '../../hooks/useFakeStore';
import LoadingSpinner from '../Common/LoadingSpinner';
import { useTheme } from '../../context/ThemeContext';
import '../../styles/FakeStore.css';

const FakeStore = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const { data: products, isLoading, isError, refetch } = useProducts(12);
  const { data: categories } = useCategories();
  const { darkMode, colors } = useTheme();

  if (isLoading) return <LoadingSpinner message="Loading amazing products..." />;
  if (isError) return <div style={{ textAlign: 'center', padding: '40px', color: '#ef4444' }}>Error loading products</div>;

  let filteredProducts = products || [];
  
  if (selectedCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
  }
  
  if (searchTerm) {
    filteredProducts = filteredProducts.filter(p =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  const getStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - Math.ceil(rating);
    
    return (
      <>
        {'⭐'.repeat(fullStars)}
        {hasHalfStar && '✨'}
        {'☆'.repeat(emptyStars)}
      </>
    );
  };

  return (
    <div className="fakestore-container">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fakestore-hero"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}20 0%, ${colors.secondary}20 100%)`,
          borderBottom: `3px solid ${colors.primary}`
        }}
      >
        <div className="hero-content">
          <div className="hero-icon">🛍️</div>
          <div>
            <h1 className="hero-title">FakeStore <span className="gradient-text">Marketplace</span></h1>
            <p className="hero-subtitle">Discover amazing products at unbeatable prices</p>
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="stat-number">{products?.length || 0}</div>
            <div className="stat-label">Products</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">{categories?.length || 0}</div>
            <div className="stat-label">Categories</div>
          </div>
          <div className="hero-stat">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support</div>
          </div>
        </div>
      </motion.div>

      {/* Controls Bar */}
      <div className="fakestore-controls">
        <div className="search-section">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search products by name or description..."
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
          <div className="category-filter">
            <button
              className={`category-chip ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All
            </button>
            {categories?.map(category => (
              <button
                key={category}
                className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="view-toggle">
            <button
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Grid View"
            >
              ⊞
            </button>
            <button
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
              title="List View"
            >
              ☰
            </button>
          </div>

          <button onClick={() => refetch()} className="refresh-btn-premium">
            <span>🔄</span> Refresh
          </button>
        </div>
      </div>

      {/* Products Display */}
      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <div className="no-products-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria</p>
          <button onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }} className="reset-btn">
            Reset Filters
          </button>
        </div>
      ) : (
        <div className={`products-container ${viewMode === 'grid' ? 'grid-view' : 'list-view'}`}>
          <AnimatePresence>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="product-card-premium"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Product Badge */}
                <div className="product-badges">
                  {product.rating?.rate > 4.5 && (
                    <span className="badge hot">🔥 Hot Deal</span>
                  )}
                  {product.rating?.rate < 2 && (
                    <span className="badge sale">💨 Clearance</span>
                  )}
                  {product.price < 50 && (
                    <span className="badge discount">💰 Best Value</span>
                  )}
                </div>

                {/* Product Image */}
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.title} className="product-image-premium" />
                  <div className="product-overlay">
                    <button className="quick-view-btn">Quick View</button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="product-info-premium">
                  <div className="product-category-badge">
                    {product.category}
                  </div>
                  
                  <h3 className="product-title-premium">
                    {product.title.substring(0, 50)}
                  </h3>
                  
                  <div className="product-rating">
                    <div className="stars">
                      {getStars(product.rating?.rate || 3)}
                    </div>
                    <span className="rating-count">({product.rating?.count || 0} reviews)</span>
                  </div>
                  
                  <div className="product-price-section">
                    <div className="price-wrapper">
                      <span className="currency">$</span>
                      <span className="price-main">{product.price}</span>
                    </div>
                    {product.price > 100 && (
                      <div className="original-price">$199.99</div>
                    )}
                  </div>
                  
                  <div className="product-actions">
                    <button className="add-to-cart-premium">
                      <span>🛒</span> Add to Cart
                    </button>
                    <button className="wishlist-btn">
                      ❤️
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setSelectedProduct(null)}>✕</button>
              
              <div className="modal-body">
                <div className="modal-image">
                  <img src={selectedProduct.image} alt={selectedProduct.title} />
                </div>
                <div className="modal-info">
                  <span className="modal-category">{selectedProduct.category}</span>
                  <h2>{selectedProduct.title}</h2>
                  <div className="modal-rating">
                    {getStars(selectedProduct.rating?.rate || 3)}
                    <span>({selectedProduct.rating?.count} reviews)</span>
                  </div>
                  <div className="modal-price">
                    <span className="current-price">${selectedProduct.price}</span>
                    <span className="old-price">$199.99</span>
                    <span className="discount-badge">Save 35%</span>
                  </div>
                  <p className="modal-description">
                    {selectedProduct.description}
                  </p>
                  <div className="modal-actions">
                    <button className="buy-now-btn">Buy Now</button>
                    <button className="add-cart-modal">Add to Cart</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FakeStore;