import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, ShieldCheck, Truck } from 'lucide-react';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handlePayment = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSuccess(true);
            clearCart();
        }, 2000);
    };

    if (success) {
        return (
            <div className="container" style={{ textAlign: 'center', padding: '6rem 1rem' }}>
                <div style={{
                    backgroundColor: '#dcfce7',
                    width: '100px', height: '100px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 2rem'
                }}>
                    <ShieldCheck size={60} color="var(--primary)" />
                </div>
                <h1 style={{ marginBottom: '1rem', fontWeight: 'bold' }}>Order Successful!</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
                    Your groceries will arrive in approximately 15 minutes at HSR Layout.
                </p>
                <button
                    onClick={() => navigate('/')}
                    className="btn-primary"
                    style={{ padding: '1rem 2.5rem', borderRadius: 'var(--radius)' }}
                >
                    Return to Home
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <ArrowLeft size={16} /> Back to Cart
            </Link>

            <div className="page-layout">
                <form onSubmit={handlePayment}>
                    <section style={{ marginBottom: '3rem' }}>
                        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                            <Truck size={24} color="var(--primary)" /> Shipping Address
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                            <input type="text" placeholder="First Name" required style={{ padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border)' }} />
                            <input type="text" placeholder="Last Name" required style={{ padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border)' }} />
                            <input type="text" placeholder="Address (House No, Street, Landmark)" required defaultValue="#123, 7th Cross, HSR Layout Sector 2" style={{ gridColumn: '1 / -1', padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border)' }} />
                            <input type="text" placeholder="City" required defaultValue="Bangalore" style={{ padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border)' }} />
                            <input type="text" placeholder="Zip Code" required defaultValue="560102" style={{ padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border)' }} />
                        </div>
                    </section>

                    <section>
                        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 'bold' }}>
                            <CreditCard size={24} color="var(--primary)" /> Payment Method
                        </h2>
                        <div style={{
                            backgroundColor: '#f8fafc',
                            padding: '2rem',
                            borderRadius: 'var(--radius)',
                            border: '1px solid var(--border)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem'
                        }}>
                            <input type="text" placeholder="Card Number" required style={{ padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'white' }} />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <input type="text" placeholder="MM/YY" required style={{ padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'white' }} />
                                <input type="text" placeholder="CVV" required style={{ padding: '0.85rem', borderRadius: '10px', border: '1px solid var(--border)', backgroundColor: 'white' }} />
                            </div>
                        </div>
                    </section>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary"
                        style={{
                            width: '100%',
                            padding: '1.25rem',
                            borderRadius: 'var(--radius)',
                            marginTop: '2.5rem',
                            fontSize: '1.15rem',
                            boxShadow: '0 10px 20px rgba(34, 197, 94, 0.2)',
                            opacity: loading ? 0.7 : 1
                        }}
                    >
                        {loading ? 'Processing...' : `Complete Order • ₹${cartTotal.toFixed(2)}`}
                    </button>
                </form>

                <aside className="sticky-sidebar" style={{
                    backgroundColor: 'white',
                    padding: '2rem',
                    borderRadius: 'var(--radius)',
                    boxShadow: 'var(--shadow-lg)',
                    height: 'fit-content',
                    position: 'sticky',
                    top: '100px',
                    border: '1px solid var(--border)'
                }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>Order Summary</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '300px', overflowY: 'auto', marginBottom: '1.5rem', paddingRight: '0.5rem' }}>
                        {cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span style={{ color: 'var(--text-muted)' }}>{item.name} <small>x{item.quantity}</small></span>
                                <span style={{ fontWeight: '600' }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '800' }}>
                        <span>Total</span>
                        <span>₹{cartTotal.toFixed(2)}</span>
                    </div>
                    <div style={{
                        marginTop: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        color: 'var(--primary)',
                        fontSize: '0.8rem',
                        backgroundColor: '#f0fdf4',
                        padding: '0.75rem',
                        borderRadius: '10px',
                        fontWeight: '600'
                    }}>
                        <ShieldCheck size={18} />
                        Secure Encrypted Payment
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Checkout;
