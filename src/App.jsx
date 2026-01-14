import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';

// Responsive Footer Component
const Footer = () => (
  <footer style={{ backgroundColor: 'white', borderTop: '1px solid var(--border)', padding: '4rem 1rem', marginTop: '4rem' }}>
    <div className="container" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '3rem'
    }}>
      <div>
        <h3 style={{ marginBottom: '1.25rem', color: 'var(--primary)', fontSize: '1.5rem', fontWeight: 'bold' }}>Quick Mart</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
          Bringing the freshest organic produce and daily essentials from local farms straight to your doorstep in 15 minutes.
        </p>
      </div>
      <div>
        <h4 style={{ marginBottom: '1.25rem', fontWeight: 'bold' }}>Shop</h4>
        <ul style={{ color: 'var(--text-muted)', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <li style={{ cursor: 'pointer' }}>Fruits & Vegetables</li>
          <li style={{ cursor: 'pointer' }}>Dairy & Eggs</li>
          <li style={{ cursor: 'pointer' }}>Beverages</li>
          <li style={{ cursor: 'pointer' }}>Bakery & Snacks</li>
        </ul>
      </div>
      <div>
        <h4 style={{ marginBottom: '1.25rem', fontWeight: 'bold' }}>Company</h4>
        <ul style={{ color: 'var(--text-muted)', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <li style={{ cursor: 'pointer' }}>About Us</li>
          <li style={{ cursor: 'pointer' }}>Delivery Maps</li>
          <li style={{ cursor: 'pointer' }}>Terms of Service</li>
          <li style={{ cursor: 'pointer' }}>Privacy Policy</li>
        </ul>
      </div>
      <div>
        <h4 style={{ marginBottom: '1.25rem', fontWeight: 'bold' }}>Newsletter</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>Get weekly updates on fresh arrivals.</p>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="email"
            placeholder="Your email"
            style={{ padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', width: '100%', fontSize: '0.9rem' }}
          />
          <button style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '0.75rem 1rem', borderRadius: '8px', fontWeight: 'bold' }}>Join</button>
        </div>
      </div>
    </div>
    <div className="container" style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
      © 2026 Quick Mart. All rights reserved.
    </div>
  </footer>
);

function App() {
  return (
    <CartProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:id" element={<ProductDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;