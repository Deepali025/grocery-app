import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => (
  <footer style={{ backgroundColor: 'white', borderTop: '1px solid var(--border)', padding: '4rem 0 2rem', marginTop: '4rem' }}>
    <div className="container" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '3rem',
      marginBottom: '3rem'
    }}>
      <div style={{ paddingRight: '1rem' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <div style={{
            backgroundColor: 'var(--primary)',
            color: 'white',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 'bold'
          }}>Q</div>
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-main)' }}>Quick Mart</span>
        </Link>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
          Your one-stop shop for fresh groceries delivered to your door in minutes. We pride ourselves on quality and speed.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <a href="#" style={{ color: 'var(--text-muted)' }}><Facebook size={20} /></a>
          <a href="#" style={{ color: 'var(--text-muted)' }}><Twitter size={20} /></a>
          <a href="#" style={{ color: 'var(--text-muted)' }}><Instagram size={20} /></a>
          <a href="#" style={{ color: 'var(--text-muted)' }}><Youtube size={20} /></a>
        </div>
      </div>

      <div>
        <h4 style={{ marginBottom: '1.5rem', fontWeight: 'bold', fontSize: '1.1rem' }}>Quick Links</h4>
        <ul style={{ color: 'var(--text-muted)', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <li><Link to="/products" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--primary)'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>All Products</Link></li>
          <li><Link to="/products?category=Fruits" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--primary)'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>Fresh Fruits</Link></li>
          <li><Link to="/products?category=Vegetables" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--primary)'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>Vegetables</Link></li>
          <li><Link to="/cart" style={{ transition: 'color 0.2s' }} onMouseEnter={e => e.target.style.color = 'var(--primary)'} onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>Shopping Cart</Link></li>
        </ul>
      </div>

      <div>
        <h4 style={{ marginBottom: '1.5rem', fontWeight: 'bold', fontSize: '1.1rem' }}>Contact Info</h4>
        <ul style={{ color: 'var(--text-muted)', fontSize: '0.95rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <MapPin size={18} color="var(--primary)" />
            <span>HSR Layout, Sector 7, Bangalore, India</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Phone size={18} color="var(--primary)" />
            <span>+91 00000 00000</span>
          </li>
          <li style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Mail size={18} color="var(--primary)" />
            <span>support@quickmart.in</span>
          </li>
        </ul>
      </div>

      <div>
        <h4 style={{ marginBottom: '1.5rem', fontWeight: 'bold', fontSize: '1.1rem' }}>Newsletter</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.25rem' }}>Subscribe to get special offers and free giveaways.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <input
            type="email"
            placeholder="Your email"
            style={{
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              flex: 1,
              minWidth: '150px',
              fontSize: '0.9rem',
              outline: 'none'
            }}
          />
          <button className="btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: '8px' }}>Join</button>
        </div>
      </div>
    </div>

    <div className="container" style={{
      paddingTop: '2rem',
      borderTop: '1px solid var(--border)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '1rem',
      color: 'var(--text-muted)',
      fontSize: '0.85rem'
    }}>
      <span>© 2026 Quick Mart. All rights reserved.</span>
      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default Footer;