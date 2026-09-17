import React from 'react';

export const Footer = ({ setView }) => {
  return (
    <footer style={{
      background: 'var(--bg-dark-elevated)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '4rem 0 2rem',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          {/* Col 1: Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <div className="brand-icon" style={{ width: 28, height: 28 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 3.31 1.61 6.24 4.09 8.04"/>
                </svg>
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>GHOST<span style={{ color: 'var(--color-primary)' }}>.</span>CUSTOMER</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
              The decentralized next-generation multi-vendor marketplace connecting visionary creators directly with conscious consumers worldwide.
            </p>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h4 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
              Marketplace
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <li><a href="#electronics" onClick={(e) => { e.preventDefault(); setView({ name: 'products', category: 'Electronics' }); }}>Electronics & Creator Hardware</a></li>
              <li><a href="#fashion" onClick={(e) => { e.preventDefault(); setView({ name: 'products', category: 'Fashion' }); }}>Contemporary Fashion</a></li>
              <li><a href="#home" onClick={(e) => { e.preventDefault(); setView({ name: 'products', category: 'Home & Living' }); }}>Nordic Home & Living</a></li>
              <li><a href="#beauty" onClick={(e) => { e.preventDefault(); setView({ name: 'products', category: 'Beauty' }); }}>GlowLab Botanicals</a></li>
              <li><a href="#sports" onClick={(e) => { e.preventDefault(); setView({ name: 'products', category: 'Sports' }); }}>Apex Athletic Gear</a></li>
            </ul>
          </div>

          {/* Col 3: Trust & Ecosystem */}
          <div>
            <h4 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
              Platform Guarantees
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ color: 'var(--color-emerald)' }}>✓</span> 100% Verified Independent Artisans
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ color: 'var(--color-accent)' }}>✓</span> Multi-Rail UPI & Card Encryption
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ color: 'var(--color-primary)' }}>✓</span> Ghost AI Shopping Concierge
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span style={{ color: 'var(--color-violet)' }}>✓</span> 30-Day Zero Hassle Return Policy
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 style={{ fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
              Curator Dispatch
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
              Receive handpicked drops, member-only discounts, and private collection access weekly.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                style={{
                  background: 'var(--bg-light-input)',
                  border: '1px solid var(--border-subtle)',
                  padding: '0.55rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  flex: 1
                }}
              />
              <button className="btn btn-sm btn-primary">Join</button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid var(--border-subtle)',
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.82rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            © {new Date().getFullYear()} Ghost Customer Inc. Built with React 18, Node.js & PostgreSQL (Prisma ORM).
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Seller Agreement</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
