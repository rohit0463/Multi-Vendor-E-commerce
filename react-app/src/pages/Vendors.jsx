import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { VendorCard } from '../components/VendorCard';

export const Vendors = ({ onSelectVendor }) => {
  const { vendors } = useShop();
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');

  const categories = ['all', 'Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books'];

  const filtered = vendors.filter(v => {
    const matchesCat = selectedCat === 'all' || v.category.toLowerCase() === selectedCat.toLowerCase();
    const matchesSearch = !search || v.name.toLowerCase().includes(search.toLowerCase()) || v.bio.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="container" style={{ padding: '2.5rem 1.5rem 4rem' }}>
      <div style={{ marginBottom: '2.5rem', textAlign: 'center', maxWidth: 650, margin: '0 auto 2.5rem' }}>
        <h1 style={{ fontSize: '2.4rem', marginBottom: '0.6rem' }}>
          Artisan Creator Directory
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
          Explore independent craftspeople, cutting-edge hardware studios, and conscious design houses shaping modern commerce.
        </p>
      </div>

      {/* Filter Chips & Search Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(c => (
            <button
              key={c}
              className={`btn btn-sm ${selectedCat === c ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedCat(c)}
            >
              {c === 'all' ? 'All Studios' : c}
            </button>
          ))}
        </div>

        <div style={{ minWidth: 260 }}>
          <input 
            type="text"
            className="form-input"
            placeholder="Search creator name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ fontSize: '0.88rem' }}
          />
        </div>
      </div>

      {/* Vendor Cards Grid */}
      <div className="vendors-grid">
        {filtered.map(vendor => (
          <VendorCard 
            key={vendor.id} 
            vendor={vendor} 
            onSelectVendor={onSelectVendor}
          />
        ))}
      </div>
    </div>
  );
};
