import React from 'react';
import { Link } from 'react-router-dom';

const Signup = () => {
  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '4rem 0' }}>
      <div className="glass" style={{ padding: '3rem', borderRadius: '24px', boxShadow: 'var(--shadow-lg)', width: '100%', maxWidth: '450px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontWeight: '800' }}>Join Quick Mart</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Create your account for faster checkout</p>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Full Name</label>
            <input type="text" placeholder="John Doe" style={{ padding: '0.875rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Email Address</label>
            <input type="email" placeholder="name@example.com" style={{ padding: '0.875rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Create Password</label>
            <input type="password" placeholder="••••••••" style={{ padding: '0.875rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} />
          </div>
          <button className="btn-primary" style={{ padding: '1rem', borderRadius: '12px', marginTop: '1rem', boxShadow: '0 4px 12px rgba(34, 197, 94, 0.2)' }}>
            Sign Up
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
