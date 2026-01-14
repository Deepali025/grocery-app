import React from 'react';
import { Plus, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const navigate = useNavigate();

    const handleDetails = () => {
        navigate(`/products/${product.id}`);
    };

    return (
        <div
            onClick={handleDetails}
            style={{
                backgroundColor: 'white',
                borderRadius: 'var(--radius)',
                padding: '1rem',
                boxShadow: 'var(--shadow)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                cursor: 'pointer',
                border: '1px solid transparent',
            }}
            className="fade-in"
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
        >
            <div style={{ position: 'relative' }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{
                        width: '100%',
                        height: '180px',
                        objectFit: 'cover',
                        borderRadius: '8px'
                    }}
                />
                <div style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                }}>
                    <Star size={12} fill="var(--accent)" color="var(--accent)" />
                    {product.rating}
                </div>
            </div>

            <div>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 'bold', textTransform: 'uppercase' }}>
                    {product.category}
                </span>
                <h3 style={{ fontSize: '1rem', margin: '4px 0', color: 'var(--text-main)', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontWeight: 'bold' }}>
                    {product.name}
                </h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>1 unit</p>
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 'auto'
            }}>
                <span style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-main)' }}>
                    ₹{product.price.toFixed(2)}
                </span>
                <button
                    onClick={(e) => {
                        e.stopPropagation(); // Prevent navigation
                        addToCart(product);
                    }}
                    style={{
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 10px rgba(34, 197, 94, 0.3)',
                        transition: 'transform 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    <Plus size={20} />
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
