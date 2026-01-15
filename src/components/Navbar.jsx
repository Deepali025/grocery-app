import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, MapPin, X, Menu, ChevronDown, List } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { cartCount } = useCart();
    const navigate = useNavigate();
    const [showLocationModal, setShowLocationModal] = useState(false);
    const [address, setAddress] = useState('HSR Layout, Bangalore - 560102');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const categories = ['Fruits', 'Vegetables', 'Dairy', 'Bakery', 'Beverages', 'Snacks'];

    return (
        <>
            <nav style={{
                backgroundColor: 'white',
                borderBottom: '1px solid var(--border)',
                padding: '0.75rem 0',
                position: 'sticky',
                top: 0,
                zIndex: 1000,
                boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
            }}>
                <div className="container navbar-inner">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {/* Mobile Menu Toggle */}
                        <button
                            className="mobile-only"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            style={{ display: 'none', background: 'transparent', padding: '0.5rem', color: 'var(--text-main)' }}
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>

                        {/* Logo */}
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 'fit-content' }}>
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
                    </div>

                    {/* Search Bar - Hidden on Mobile */}
                    <div className="nav-search">
                        <Search size={18} color="#94a3b8" />
                        <input
                            type="text"
                            placeholder="Search for groceries..."
                            style={{
                                background: 'transparent',
                                border: 'none',
                                outline: 'none',
                                width: '100%',
                                fontSize: '0.9rem'
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') navigate('/products');
                            }}
                        />
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                        <div
                            onClick={() => setShowLocationModal(true)}
                            className="desktop-only"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.85rem', cursor: 'pointer' }}
                        >
                            <MapPin size={16} color="var(--primary)" />
                            <span style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {address}
                            </span>
                        </div>

                        <Link to="/login" style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={20} />
                            <span className="desktop-only" style={{ fontSize: '0.9rem', fontWeight: '500' }}>Account</span>
                        </Link>

                        <Link to="/cart" style={{ position: 'relative', color: 'var(--text-main)' }}>
                            <ShoppingCart size={24} />
                            {cartCount > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-8px',
                                    right: '-8px',
                                    backgroundColor: 'var(--accent)',
                                    color: 'white',
                                    fontSize: '0.7rem',
                                    padding: '2px 6px',
                                    borderRadius: '10px',
                                    fontWeight: 'bold'
                                }}>
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>

                {/* Mobile Search Row - Visible only on small screens */}
                <div className="mobile-only" style={{ display: 'none', padding: '0.5rem 1rem' }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        backgroundColor: '#f1f5f9',
                        padding: '0.6rem 1rem',
                        borderRadius: '12px',
                        gap: '0.5rem'
                    }}>
                        <Search size={18} color="#94a3b8" />
                        <input
                            type="text"
                            placeholder="Search groceries..."
                            style={{ background: 'transparent', border: 'none', outline: 'none', width: '100%', fontSize: '0.85rem' }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') navigate('/products');
                            }}
                        />
                    </div>
                </div>

                {/* Mobile Dropdown Menu */}
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    backgroundColor: 'white',
                    borderBottom: '1px solid var(--border)',
                    maxHeight: mobileMenuOpen ? '500px' : '0',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease-in-out',
                    zIndex: 999,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}>
                    <div style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                            <List size={20} />
                            <span>Categories</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                            {categories.map(cat => (
                                <Link
                                    key={cat}
                                    to={`/products?category=${cat}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    style={{
                                        padding: '0.75rem',
                                        backgroundColor: '#f8fafc',
                                        borderRadius: '8px',
                                        fontSize: '0.9rem',
                                        display: 'block',
                                        textAlign: 'center',
                                        color: 'var(--text-main)',
                                        fontWeight: '500'
                                    }}
                                >
                                    {cat}
                                </Link>
                            ))}
                        </div>
                        <div style={{ borderTop: '1px solid var(--border)', marginTop: '1.5rem', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div
                                onClick={() => {
                                    setShowLocationModal(true);
                                    setMobileMenuOpen(false);
                                }}
                                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}
                            >
                                <MapPin size={20} />
                                <span style={{ fontSize: '0.9rem' }}>{address}</span>
                            </div>
                            <Link
                                to="/login"
                                onClick={() => setMobileMenuOpen(false)}
                                style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-muted)' }}
                            >
                                <User size={20} />
                                <span style={{ fontSize: '0.9rem' }}>Account & Settings</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Styled JSX for responsive behavior */}
            <style>{`
                @media (max-width: 768px) {
                    .desktop-only { display: none !important; }
                    .mobile-only { display: block !important; }
                    .navbar-inner { justify-content: space-between; }
                }
            `}</style>

            {/* Location Modal */}
            {showLocationModal && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2000,
                    padding: '1rem',
                    backdropFilter: 'blur(4px)'
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        padding: '2rem',
                        borderRadius: 'var(--radius)',
                        width: '100%',
                        maxWidth: '400px',
                        position: 'relative'
                    }}>
                        <button onClick={() => setShowLocationModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'transparent' }}>
                            <X size={24} />
                        </button>
                        <h3 style={{ marginBottom: '1.5rem' }}>Change Delivery Location</h3>
                        <input
                            type="text"
                            placeholder="Enter your address"
                            defaultValue={address}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', marginBottom: '1rem' }}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                        <button
                            onClick={() => setShowLocationModal(false)}
                            className="btn-primary"
                            style={{ width: '100%' }}
                        >
                            Apply Location
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
