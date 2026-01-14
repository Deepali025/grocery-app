import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <div style={{
          backgroundColor: '#f1f5f9',
          width: '80px', height: '80px', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 1.5rem'
        }}>
          <ShoppingBag size={40} color="#94a3b8" />
        </div>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: 'bold' }}>Your cart is empty</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/" className="btn-primary" style={{ borderRadius: 'var(--radius)' }}>
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
        <Link to="/" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem' }}>
          <ArrowLeft size={16} /> Back to Shopping
        </Link>
      </div>

      <h1 style={{ marginBottom: '2rem', fontSize: '2rem', fontWeight: 'bold' }}>Shopping Cart</h1>

      <div className="page-layout">
        {/* Cart Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {cart.map((item) => (
            <div key={item.id} style={{
              backgroundColor: 'white',
              borderRadius: 'var(--radius)',
              padding: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              boxShadow: 'var(--shadow)',
              position: 'relative',
              flexWrap: 'wrap'
            }}>
              <img
                src={item.image}
                alt={item.name}
                style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', cursor: 'pointer' }}
                onClick={() => navigate(`/products/${item.id}`)}
              />
              <div style={{ flex: '1 1 200px' }}>
                <h3
                  style={{ fontSize: '1.05rem', margin: 0, cursor: 'pointer', fontWeight: '600' }}
                  onClick={() => navigate(`/products/${item.id}`)}
                >
                  {item.name}
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{item.category}</p>
                <p style={{ fontWeight: 'bold', margin: '0.5rem 0', color: 'var(--text-main)' }}>₹{item.price.toFixed(2)}</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', backgroundColor: '#f1f5f9', padding: '0.5rem', borderRadius: '8px' }}>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  style={{ background: 'white', width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontWeight: 'bold', width: '20px', textAlign: 'center', fontSize: '0.9rem' }}>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  style={{ background: 'white', width: '28px', height: '28px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                >
                  <Plus size={14} />
                </button>
              </div>

              <div style={{ textAlign: 'right', minWidth: '100px', marginLeft: 'auto' }}>
                <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>₹{(item.price * item.quantity).toFixed(2)}</p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{ color: '#ef4444', background: 'transparent', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', marginTop: '4px', marginLeft: 'auto' }}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="sticky-sidebar" style={{
          backgroundColor: 'white',
          borderRadius: 'var(--radius)',
          padding: '2rem',
          boxShadow: 'var(--shadow-lg)',
          position: 'sticky',
          top: '100px',
          border: '1px solid var(--border)'
        }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Order Summary</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.95rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Items Total</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.95rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Delivery Fee</span>
            <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>FREE</span>
          </div>
          <div style={{ borderTop: '1px solid var(--border)', margin: '1rem 0', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.3rem', fontWeight: '800' }}>
            <span>Total</span>
            <span>₹{cartTotal.toFixed(2)}</span>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="btn-primary"
            style={{ width: '100%', padding: '1.1rem', borderRadius: 'var(--radius)', marginTop: '1.5rem', fontSize: '1.05rem', boxShadow: '0 4px 12px rgba(34, 197, 94, 0.25)' }}
          >
            Go to Checkout
          </button>

          <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '1rem' }}>
            Safe and Secure Checkout
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
