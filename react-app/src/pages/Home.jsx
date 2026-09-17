import React from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { VendorCard } from '../components/VendorCard';

export const Home = ({ setView, onSelectProduct, onSelectVendor }) => {
  const { products, vendors } = useShop();

  const categories = [
    { name: 'Electronics', icon: '⚡' },
    { name: 'Fashion', icon: '👕' },
    { name: 'Home & Living', icon: '🛋️' },
    { name: 'Beauty', icon: '✨' },
    { name: 'Sports', icon: '🏸' },
    { name: 'Books', icon: '📚' },
    { name: 'Grocery', icon: '☕' },
    { name: 'Accessories', icon: '🎒' }
  ];

  const featuredProducts = products.filter(p => p.featured).slice(0, 8);
  const bestsellers = products.filter(p => p.bestseller).slice(0, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-tag">
              <span>●</span> NEXT-GEN MULTI-VENDOR ECOSYSTEM
            </div>
            <h1 className="hero-title">
              Curated Craftsmanship. <br />
              <span className="gradient-text">Zero Compromise.</span>
            </h1>
            <p className="hero-desc">
              Discover artisan electronics, sustainable streetwear, and Nordic living essentials sourced directly from independent verified creators. Built with React & PostgreSQL.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button 
                className="btn btn-lg btn-primary"
                onClick={() => setView({ name: 'products' })}
              >
                Explore Catalog
              </button>
              <button 
                className="btn btn-lg btn-outline"
                onClick={() => setView({ name: 'vendors' })}
              >
                Browse Creators
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <h3>21+</h3>
                <p>Curated Products</p>
              </div>
              <div className="stat-item">
                <h3>6</h3>
                <p>Verified Creators</p>
              </div>
              <div className="stat-item">
                <h3>100%</h3>
                <p>Encrypted Payments</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-preview">
              <img 
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600&auto=format&fit=crop&q=80" 
                alt="Marketplace Hero" 
              />
              <div className="hero-floating-card">
                <div style={{
                  width: 44,
                  height: 44,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontSize: '1.2rem'
                }}>
                  🤖
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>AI Concierge Live</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Semantic Natural Catalog Search</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES CHIPS */}
      <section className="container" style={{ padding: '3rem 1.5rem 1rem' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Explore by Category</h2>
            <p className="section-subtitle">Handpicked collections across modern lifestyles</p>
          </div>
        </div>

        <div className="categories-grid">
          {categories.map(cat => (
            <div 
              key={cat.name} 
              className="category-chip"
              onClick={() => setView({ name: 'products', category: cat.name })}
            >
              <div style={{ fontSize: '1.75rem' }}>{cat.icon}</div>
              <span>{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS */}
      <section className="container" style={{ padding: '2rem 1.5rem 4rem' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Featured Drops</h2>
            <p className="section-subtitle">Spotlight pieces selected by our editorial team</p>
          </div>
          <button 
            className="btn btn-outline btn-sm"
            onClick={() => setView({ name: 'products' })}
          >
            View All →
          </button>
        </div>

        <div className="products-grid">
          {featuredProducts.map(prod => (
            <ProductCard 
              key={prod.id} 
              product={prod} 
              onViewDetails={onSelectProduct}
              onSelectVendor={onSelectVendor}
            />
          ))}
        </div>
      </section>

      {/* 4. VERIFIED CREATORS BANNER */}
      <section style={{
        background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.6) 0%, rgba(9, 13, 22, 1) 100%)',
        padding: '4rem 0',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Verified Artisan Stores</h2>
              <p className="section-subtitle">Meet the visionary brands powering Ghost Customer</p>
            </div>
            <button 
              className="btn btn-outline btn-sm"
              onClick={() => setView({ name: 'vendors' })}
            >
              All Vendors →
            </button>
          </div>

          <div className="vendors-grid">
            {vendors.slice(0, 3).map(v => (
              <VendorCard 
                key={v.id} 
                vendor={v} 
                onSelectVendor={onSelectVendor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BESTSELLERS */}
      <section className="container" style={{ padding: '4rem 1.5rem' }}>
        <div className="section-header">
          <div>
            <h2 className="section-title">Community Bestsellers</h2>
            <p className="section-subtitle">Most coveted items backed by 5-star verified reviews</p>
          </div>
        </div>

        <div className="products-grid">
          {bestsellers.map(prod => (
            <ProductCard 
              key={prod.id} 
              product={prod} 
              onViewDetails={onSelectProduct}
              onSelectVendor={onSelectVendor}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
