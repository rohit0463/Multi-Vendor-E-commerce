import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const Products = ({ initialCategory, initialSearch, onSelectProduct, onSelectVendor }) => {
  const { products } = useShop();

  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState(initialSearch || '');
  const [maxPrice, setMaxPrice] = useState(30000);
  const [sortBy, setSortBy] = useState('recommended');
  const [filterBestsellers, setFilterBestsellers] = useState(false);
  const [filterNewArrivals, setFilterNewArrivals] = useState(false);

  const categories = ['all', 'Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books', 'Grocery', 'Accessories'];

  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Category filter
    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }

    // Price filter
    list = list.filter(p => p.price <= maxPrice);

    // Badges filter
    if (filterBestsellers) {
      list = list.filter(p => p.bestseller);
    }
    if (filterNewArrivals) {
      list = list.filter(p => p.newArrival);
    }

    // Sorting
    if (sortBy === 'price-low') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popular') {
      list.sort((a, b) => b.salesCount - a.salesCount);
    }

    return list;
  }, [products, selectedCategory, searchQuery, maxPrice, sortBy, filterBestsellers, filterNewArrivals]);

  return (
    <div className="container" style={{ padding: '2rem 1.5rem 4rem' }}>
      {/* Page Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '0.4rem' }}>
          Explore Products
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
          Showing {filteredProducts.length} curated items from PostgreSQL catalog
        </p>
      </div>

      <div className="catalog-layout">
        {/* Filter Sidebar */}
        <aside className="filter-sidebar">
          <div className="filter-title">
            <span>Filters</span>
            {(selectedCategory !== 'all' || searchQuery || filterBestsellers || filterNewArrivals || maxPrice < 30000) && (
              <button 
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setMaxPrice(30000);
                  setFilterBestsellers(false);
                  setFilterNewArrivals(false);
                }}
                style={{ background: 'none', border: 'none', color: 'var(--color-rose)', fontSize: '0.78rem', cursor: 'pointer' }}
              >
                Reset
              </button>
            )}
          </div>

          {/* Search Input */}
          <div className="filter-group">
            <div className="filter-label">Search</div>
            <input 
              type="text"
              className="form-input"
              placeholder="Search keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ fontSize: '0.85rem' }}
            />
          </div>

          {/* Categories */}
          <div className="filter-group">
            <div className="filter-label">Category</div>
            <div className="filter-options">
              {categories.map(cat => (
                <label key={cat} className="filter-checkbox">
                  <input 
                    type="radio" 
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                  />
                  <span>{cat === 'all' ? 'All Categories' : cat}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="filter-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span className="filter-label">Max Price</span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-accent)' }}>
                ₹{maxPrice.toLocaleString('en-IN')}
              </span>
            </div>
            <input 
              type="range" 
              min="500" 
              max="30000" 
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--color-primary)' }}
            />
          </div>

          {/* Special Badges */}
          <div className="filter-group">
            <div className="filter-label">Badges</div>
            <div className="filter-options">
              <label className="filter-checkbox">
                <input 
                  type="checkbox"
                  checked={filterBestsellers}
                  onChange={(e) => setFilterBestsellers(e.target.checked)}
                />
                <span>Community Bestsellers</span>
              </label>
              <label className="filter-checkbox">
                <input 
                  type="checkbox"
                  checked={filterNewArrivals}
                  onChange={(e) => setFilterNewArrivals(e.target.checked)}
                />
                <span>New Arrivals</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Catalog Main Content */}
        <main>
          {/* Sort Bar */}
          <div className="sort-bar">
            <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              {filteredProducts.length} results found
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Sort by:</label>
              <select 
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recommended">Featured / Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map(prod => (
                <ProductCard 
                  key={prod.id} 
                  product={prod} 
                  onViewDetails={onSelectProduct}
                  onSelectVendor={onSelectVendor}
                />
              ))}
            </div>
          ) : (
            <div style={{
              background: 'var(--bg-dark-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-lg)',
              padding: '4rem 2rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ marginBottom: '0.5rem' }}>No products match your criteria</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Try adjusting your category filter, clearing your search query, or raising the price slider.
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                  setMaxPrice(30000);
                  setFilterBestsellers(false);
                  setFilterNewArrivals(false);
                }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
