import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const categories = [
    { name: 'Fruits', icon: '🍎' },
    { name: 'Vegetables', icon: '🥦' },
    { name: 'Dairy', icon: '🥛' },
    { name: 'Bakery', icon: '🥐' },
    { name: 'Beverages', icon: '🥤' },
    { name: 'Snacks', icon: '🍿' }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #dcfce7 0%, #ffffff 100%)',
        padding: '3rem 0',
        marginBottom: '2rem'
      }}>
        <div className="container hero-inner">
          <div className="hero-content" style={{ maxWidth: '550px' }}>
            <span style={{ color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.875rem' }}>
              Fresh Groceries Delivered
            </span>
            <h1 className="hero-title" style={{ fontSize: '3rem', margin: '1rem 0', lineHeight: 1.1, fontWeight: '800' }}>
              Everything You Need <br />
              <span style={{ color: 'var(--primary)' }}>Delivered in 15 Min</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '2rem' }}>
              From fresh farm produce to daily essentials, we bring the best quality items straight to your doorstep.
            </p>
            <button
              onClick={() => navigate('/products')}
              className="btn-primary"
              style={{ padding: '1rem 2.5rem', borderRadius: '30px', fontSize: '1.1rem' }}
            >
              Shop Now
            </button>
          </div>
          <div className="hero-image" style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop"
              alt="Fresh Groceries"
              style={{ width: '100%', maxWidth: '450px', borderRadius: '24px', boxShadow: 'var(--shadow-lg)' }}
            />
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Top Categories</h2>
          <div
            onClick={() => navigate('/products')}
            style={{ color: 'var(--primary)', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', fontSize: '0.9rem' }}
          >
            View All <ChevronRight size={18} />
          </div>
        </div>
        <div
          className="hide-scrollbar"
          style={{
            display: 'flex',
            gap: '1rem',
            overflowX: 'auto',
            padding: '0.5rem 0',
            msOverflowStyle: 'none',
            scrollbarWidth: 'none'
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate(`/products?category=${cat.name}`)}
              style={{
                backgroundColor: 'white',
                padding: '1.25rem',
                borderRadius: 'var(--radius)',
                textAlign: 'center',
                boxShadow: 'var(--shadow)',
                cursor: 'pointer',
                border: '1px solid transparent',
                minWidth: '120px',
                flex: '0 0 auto'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = 'var(--primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'transparent';
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{cat.icon}</div>
              <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{cat.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container" style={{ marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Bestsellers</h2>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
