import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // 1. Initialize cart from local storage (Persistence)
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('zenith_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    // 2. Persist cart to local storage whenever it changes
    useEffect(() => {
        localStorage.setItem('zenith_cart', JSON.stringify(cart));
    }, [cart]);

    // 3. Logic: Add to Cart
    const addToCart = (product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find(item => item._id === product._id);
            if (existingItem) {
                return prevCart.map(item =>
                    item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    // 4. Logic: Remove from Cart
    const removeFromCart = (productId) => {
        setCart((prevCart) => prevCart.filter(item => item._id !== productId));
    };

    // 5. Logic: Update Quantity
    const updateQuantity = (productId, delta) => {
        setCart((prevCart) => prevCart.map(item => {
            if (item._id === productId) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    // 6. Logic: Clear Cart
    const clearCart = () => setCart([]);

    // 7. Logic: Calculated Totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, subtotal, tax, total }}>
            {children}
        </CartContext.Provider>
    );
};

// Custom Hook for easier use
export const useCart = () => useContext(CartContext);
