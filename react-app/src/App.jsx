import React, { useState } from 'react';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GhostAI } from './components/GhostAI';
import { ToastContainer } from './components/ToastContainer';

import { Home } from './pages/Home';
import { Products } from './pages/Products';
import { ProductDetails } from './pages/ProductDetails';
import { Vendors } from './pages/Vendors';
import { VendorStore } from './pages/VendorStore';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { SellerDashboard } from './pages/SellerDashboard';

export function AppContent() {
  const [currentView, setView] = useState({ name: 'home' });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVendor, setSelectedVendor] = useState(null);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setView({ name: 'product-details' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectVendor = (vendor) => {
    setSelectedVendor(vendor);
    setView({ name: 'vendor-store' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Navbar 
        currentView={currentView} 
        setView={setView} 
        setSelectedProduct={setSelectedProduct}
        setSelectedVendor={setSelectedVendor}
      />

      <main className="main-content">
        {currentView.name === 'home' && (
          <Home 
            setView={setView}
            onSelectProduct={handleSelectProduct}
            onSelectVendor={handleSelectVendor}
          />
        )}

        {currentView.name === 'products' && (
          <Products 
            initialCategory={currentView.category}
            initialSearch={currentView.search}
            onSelectProduct={handleSelectProduct}
            onSelectVendor={handleSelectVendor}
          />
        )}

        {currentView.name === 'product-details' && selectedProduct && (
          <ProductDetails 
            product={selectedProduct}
            setView={setView}
            onSelectVendor={handleSelectVendor}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {currentView.name === 'vendors' && (
          <Vendors 
            onSelectVendor={handleSelectVendor}
          />
        )}

        {currentView.name === 'vendor-store' && selectedVendor && (
          <VendorStore 
            vendor={selectedVendor}
            onSelectProduct={handleSelectProduct}
            setView={setView}
          />
        )}

        {currentView.name === 'cart' && (
          <Cart 
            setView={setView}
          />
        )}

        {currentView.name === 'checkout' && (
          <Checkout 
            setView={setView}
            customTotal={currentView.grandTotal}
          />
        )}

        {currentView.name === 'seller-dashboard' && (
          <SellerDashboard 
            setView={setView}
          />
        )}
      </main>

      <Footer setView={setView} />
      
      {/* Floating Ghost AI Concierge Widget */}
      <GhostAI onViewProduct={handleSelectProduct} />

      {/* Slide-in Notifications */}
      <ToastContainer />
    </>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
