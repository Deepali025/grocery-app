import React from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '4rem 0' }}>
      <div className="glass" style={{ padding: '3rem', borderRadius: '24px', boxShadow: 'var(--shadow-lg)', width: '100%', maxWidth: '450px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontWeight: '800' }}>Welcome Back</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Login to your account to continue</p>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Email Address</label>
            <input type="email" placeholder="name@example.com" style={{ padding: '0.875rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Password</label>
              <a href="#" style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Forgot?</a>
            </div>
            <input type="password" placeholder="••••••••" style={{ padding: '0.875rem', borderRadius: '12px', border: '1px solid var(--border)', outline: 'none' }} />
          </div>
          <button className="btn-primary" style={{ padding: '1rem', borderRadius: '12px', marginTop: '1rem', boxShadow: '0 4px 12px rgba(34, 197, 94, 0.2)' }}>
            Sign In
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
          New to Quick Mart? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>Create account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
