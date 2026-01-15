import React, { useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Bakery', 'Beverages', 'Snacks'];

const Products = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const categoryFilter = searchParams.get('category') || 'All';

  const filteredProducts = useMemo(() => {
    if (categoryFilter === 'All') return products;
    return products.filter(p => p.category.toLowerCase() === categoryFilter.toLowerCase());
  }, [categoryFilter]);

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '1rem', fontWeight: 'bold' }}>
          {categoryFilter === 'All' ? 'Our Catalog' : categoryFilter}
        </h1>

        {/* Category Filter Bar */}
        <div
          className="hide-scrollbar"
          style={{
            display: 'flex',
            gap: '0.75rem',
            overflowX: 'auto',
            marginBottom: '2rem',
            paddingBottom: '0.5rem'
          }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => navigate(cat === 'All' ? '/products' : `/products?category=${cat}`)}
              className={`category-pill ${categoryFilter.toLowerCase() === cat.toLowerCase() ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Showing {filteredProducts.length} items
        </p>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '4rem 0' }}>
          <h2>No products found in this category.</h2>
          <button
            onClick={() => navigate('/products')}
            className="btn-primary"
            style={{ marginTop: '1rem' }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
