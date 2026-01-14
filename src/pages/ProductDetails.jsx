import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const product = products.find(p => p.id === parseInt(id));

    if (!product) return <div className="container" style={{ padding: '4rem 1rem' }}><h2>Product not found</h2></div>;

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <ArrowLeft size={18} /> Back to Shopping
            </Link>

            <div className="hero-inner" style={{ alignItems: 'flex-start' }}>
                <div style={{ flex: 1, width: '100%', maxWidth: '500px' }}>
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '100%', borderRadius: '24px', boxShadow: 'var(--shadow-lg)', objectFit: 'cover' }}
                    />
                </div>

                <div style={{ flex: 1.2, width: '100%' }}>
                    <span style={{ color: 'var(--primary)', fontWeight: '800', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>
                        {product.category}
                    </span>
                    <h1 style={{ fontSize: '2.5rem', margin: '0.5rem 0', fontWeight: '800', lineHeight: 1.2 }}>{product.name}</h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent)', fontWeight: 'bold' }}>
                            <Star size={18} fill="var(--accent)" /> {product.rating}
                        </div>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>(120 verified reviews)</span>
                    </div>

                    <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '2.5rem' }}>
                        {product.description}
                    </p>

                    <div style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '2rem', color: 'var(--text-main)' }}>
                        ₹{product.price.toFixed(2)}
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                        <button
                            onClick={() => addToCart(product)}
                            className="btn-primary"
                            style={{
                                flex: '1 1 200px',
                                padding: '1.25rem 2rem',
                                borderRadius: 'var(--radius)',
                                fontSize: '1.1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.75rem',
                                boxShadow: '0 8px 20px rgba(34, 197, 94, 0.25)'
                            }}
                        >
                            <ShoppingCart size={22} /> Add to Cart
                        </button>
                    </div>

                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '1rem',
                        backgroundColor: '#f8fafc',
                        borderRadius: '12px',
                        border: '1px solid var(--border)',
                        color: 'var(--text-muted)',
                        fontSize: '0.85rem'
                    }}>
                        <ShieldCheck size={20} color="var(--primary)" />
                        <span>Guaranteed fresh. 100% money-back guarantee if not satisfied.</span>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .hero-inner { flex-direction: column !important; align-items: center !important; gap: 2rem !important; }
          h1 { font-size: 2rem !important; }
        }
      `}</style>
        </div>
    );
};

export default ProductDetails;
