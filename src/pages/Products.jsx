import React, { useState, useEffect } from 'react';
import { Search, Filter, ShoppingCart, Star, Loader2, ChevronDown, CheckCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import { useCart } from '../context/CartContext';

const Products = () => {
    const { addToCart } = useCart();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const initialCategory = queryParams.get('category') || "All";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Filter States
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);

    const categories = ["All", "smartphones", "laptops", "watches", "audio", "cameras", "accessories"];

    useEffect(() => {
        const catFromUrl = new URLSearchParams(location.search).get('category');
        if (catFromUrl) {
            setSelectedCategory(catFromUrl);
        } else {
            setSelectedCategory("All");
        }
    }, [location.search]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const url = selectedCategory === "All"
                    ? '/products'
                    : `/products?category=${selectedCategory.toLowerCase()}`;

                const response = await api.get(url);
                setProducts(response.data);
                setError("");
            } catch (err) {
                console.error("Error fetching products:", err);
                setError("Failed to load products. Please check your connection.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [selectedCategory]);

    const filteredProducts = products.filter(p => {
        return p.name.toLowerCase().includes(searchQuery.toLowerCase());
    });

    return (
        <div className="bg-bg min-h-screen">
            {/* Minimal Header */}
            <div className="bg-surface border-b border-stroke py-4 px-6 sticky top-[108px] z-40 backdrop-blur-xl">
                <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-black text-text tracking-tighter uppercase">Marketplace</h2>
                        <div className="h-6 w-[1px] bg-stroke hidden md:block"></div>
                        <p className="text-sm text-text-muted font-medium">
                            {filteredProducts.length} Premium Results
                        </p>
                    </div>
                    
                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                            <input 
                                type="text" 
                                placeholder="Refine search..."
                                className="w-full pl-10 pr-4 py-2 bg-bg border border-stroke rounded-xl text-sm focus:border-primary outline-none transition-all"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button className="p-2 bg-bg border border-stroke rounded-xl text-text hover:border-primary transition-all">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-10 flex flex-col lg:flex-row gap-12">
                {/* Modern Sidebar */}
                <aside className="w-full lg:w-72 shrink-0 space-y-10">
                    <div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-text-muted mb-6">Departments</h3>
                        <div className="space-y-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl transition-all font-bold text-sm ${selectedCategory.toLowerCase() === cat.toLowerCase() ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-text-muted hover:bg-surface hover:text-text'}`}
                                >
                                    <span className="capitalize">{cat}</span>
                                    {selectedCategory.toLowerCase() === cat.toLowerCase() && <CheckCircle size={14} />}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 bg-slate-900 rounded-[2rem] text-white">
                        <h4 className="font-black text-lg mb-2">Member Perks</h4>
                        <p className="text-xs text-slate-400 mb-6 leading-relaxed">Join Zenith Elite for exclusive hardware drops and priority support.</p>
                        <button className="w-full py-3 bg-primary rounded-xl text-xs font-black hover:bg-secondary transition-all">Unlock Premium</button>
                    </div>
                </aside>

                {/* Product List */}
                <div className="flex-1">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-32 gap-6">
                            <Loader2 size={48} className="text-primary animate-spin" />
                            <p className="font-black text-text-muted uppercase tracking-widest text-xs">Curating innovations...</p>
                        </div>
                    ) : error ? (
                        <div className="bg-red-500/10 p-10 rounded-[2.5rem] text-center border border-red-500/20">
                            <p className="text-red-500 font-bold">{error}</p>
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="text-center py-32 space-y-4">
                            <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mx-auto border border-stroke">
                                <Search size={32} className="text-text-muted" />
                            </div>
                            <p className="text-text-muted font-bold">No results found for your search.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {filteredProducts.map(p => (
                                <div key={p._id} className="group bg-surface rounded-[2.5rem] border border-stroke p-2 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
                                    <div className="aspect-square rounded-[2rem] bg-white border border-stroke flex items-center justify-center p-8 relative overflow-hidden transition-colors">
                                        <div className="absolute top-4 right-4 bg-surface/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-primary border border-primary/20 shadow-sm opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                                            NEW ARRIVAL
                                        </div>
                                        <img 
                                            src={p.image} 
                                            alt={p.name} 
                                            className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-700" 
                                        />
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center gap-1 mb-3">
                                            <div className="flex text-amber-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={12} fill={i < Math.floor(p.rating) ? "currentColor" : "none"} />
                                                ))}
                                            </div>
                                            <span className="text-[10px] text-text-muted font-black">{p.rating}</span>
                                        </div>
                                        
                                        <h3 className="text-lg font-black text-text leading-tight mb-4 group-hover:text-primary transition-colors line-clamp-2 h-14">
                                            {p.name}
                                        </h3>
                                        
                                        <div className="flex items-end justify-between">
                                            <div>
                                                <p className="text-[10px] font-black text-text-muted uppercase tracking-widest mb-1">Price</p>
                                                <p className="text-2xl font-black text-text tracking-tighter">
                                                    ₹{p.price.toLocaleString('en-IN')}
                                                </p>
                                            </div>
                                            <button
                                                onClick={() => addToCart(p)}
                                                className="h-14 w-14 bg-slate-900 text-white rounded-[1.2rem] flex items-center justify-center hover:bg-primary transition-all shadow-xl shadow-slate-950/20 group-active:scale-95"
                                            >
                                                <ShoppingCart size={22} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;
