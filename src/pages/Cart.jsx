import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, CreditCard, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { formatCurrency } from '../utils/formatters';
import api from '../services/api';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, total, subtotal, tax, clearCart } = useCart();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentStatus, setPaymentStatus] = useState({ type: '', message: '' });

    const handleCheckout = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        setIsProcessing(true);
        setPaymentStatus({ type: 'info', message: 'Initializing secure checkout...' });

        try {
            // 1. Create Order
            const orderResponse = await api.post('/payment/create-order', {
                amount: total,
                items: cart.map(item => ({ id: item._id, quantity: item.quantity }))
            });

            const { orderId } = orderResponse.data;
            setPaymentStatus({ type: 'info', message: 'Processing payment gateway...' });

            // 2. Process Payment Mock
            const paymentResponse = await api.post('/payment/process', {
                orderId: orderId,
                amount: total,
                items: cart.map(item => ({ 
                    product: item._id, 
                    name: item.name, 
                    price: item.price, 
                    image: item.image, 
                    quantity: item.quantity 
                })),
                cardNumber: "4111 1111 1111 1111", // Fake details
                expiry: "12/26",
                cvv: "123" // 000 forces fail
            });

            if (paymentResponse.data.success) {
                setPaymentStatus({ type: 'success', message: 'Payment Successful! Redirecting...' });
                
                setTimeout(() => {
                    clearCart();
                    navigate('/'); // Redirect to home or success page
                }, 2000);
            }
        } catch (error) {
            console.error("Checkout Mock Error:", error);
            const errorMsg = error.response?.data?.message || "Payment processing failed.";
            setPaymentStatus({ type: 'error', message: errorMsg });
            setIsProcessing(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="container mx-auto px-6 py-20 text-center">
                <div className="bg-white/5 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 border border-stroke">
                    <ShoppingBag size={40} className="text-text-muted" />
                </div>
                <h2 className="text-3xl font-bold mb-4 text-text">Your cart is empty</h2>
                <p className="text-text-muted mb-10 max-w-md mx-auto">
                    Looks like you haven't added any premium tech to your cart yet.
                    Explore our latest innovations and find something perfect for you.
                </p>
                <button
                    onClick={() => navigate('/products')}
                    className="btn-primary inline-flex items-center gap-2"
                >
                    Start Shopping <ArrowRight size={18} />
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold mb-10 text-text">Shopping Cart</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Cart Items List */}
                <div className="lg:col-span-2 space-y-6">
                    {cart.map((item) => (
                        <div key={item._id} className="glass p-6 rounded-3xl flex flex-col sm:flex-row gap-6 items-center">
                            {/* Product Image */}
                            <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-white border border-stroke">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>

                            {/* Product Info */}
                            <div className="flex-1 text-center sm:text-left">
                                <p className="text-xs text-primary font-bold uppercase tracking-wider mb-1">{item.category}</p>
                                <h3 className="text-xl font-bold text-text mb-1">{item.name}</h3>
                                <p className="text-text-muted text-sm mb-4">In Stock</p>

                                <div className="flex items-center justify-center sm:justify-start gap-4">
                                    <div className="flex items-center bg-white/5 rounded-xl border border-stroke p-1">
                                        <button
                                            onClick={() => updateQuantity(item._id, -1)}
                                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-text-muted hover:text-text"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span className="w-8 text-center font-bold text-text">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item._id, 1)}
                                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-text-muted hover:text-text"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="text-text-muted hover:text-red-400 transition-colors p-2"
                                        title="Remove item"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Price Section */}
                            <div className="text-right sm:min-w-[120px]">
                                <p className="text-2xl font-bold text-text">{formatCurrency(item.price * item.quantity)}</p>
                                <p className="text-text-muted text-xs">{formatCurrency(item.price)} each</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:col-span-1">
                    <div className="glass p-8 rounded-3xl border border-stroke sticky top-24">
                        <h2 className="text-2xl font-bold mb-8 text-text">Order Summary</h2>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between text-text-muted">
                                <span>Subtotal</span>
                                <span className="text-text">{formatCurrency(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-text-muted">
                                <span>Estimated Tax (8%)</span>
                                <span className="text-text">{formatCurrency(tax)}</span>
                            </div>
                            <div className="flex justify-between text-text-muted">
                                <span>Shipping</span>
                                <span className="text-emerald-400 font-bold uppercase text-xs tracking-widest mt-1">Free</span>
                            </div>
                            <div className="pt-4 border-t border-stroke flex justify-between items-end">
                                <span className="font-bold text-text">Order Total</span>
                                <span className="text-3xl font-bold text-text">{formatCurrency(total)}</span>
                            </div>
                        </div>

                        {paymentStatus.message && (
                            <div className={`p-4 rounded-xl mb-4 flex items-center gap-3 animate-in fade-in zoom-in-95 duration-300 ${
                                paymentStatus.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 
                                paymentStatus.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                            }`}>
                                {paymentStatus.type === 'error' ? <AlertCircle size={20} /> : 
                                 paymentStatus.type === 'success' ? <CheckCircle2 size={20} /> : 
                                 <Loader2 size={20} className="animate-spin" />}
                                <p className="text-sm font-medium">{paymentStatus.message}</p>
                            </div>
                        )}

                        <button 
                            onClick={handleCheckout}
                            disabled={isProcessing}
                            className="w-full btn-primary flex items-center justify-center gap-2 py-4 mb-4 group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isProcessing ? 'Processing...' : 'Secure Checkout'} <CreditCard size={18} />
                        </button>

                        <p className="text-center text-xs text-text-muted">
                            Secure encrypted checkout provided by <span className="text-text/80 font-semibold">Stripe</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
