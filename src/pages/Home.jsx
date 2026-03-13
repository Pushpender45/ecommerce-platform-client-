import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Sparkles, Star, ShoppingCart, Loader2, ChevronLeft, ChevronRight, Clock, Truck, Award } from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';

const Home = () => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [trendingProducts, setTrendingProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        document.title = "ZENITH | Premium Tech Store";
        const fetchTrending = async () => {
            try {
                const response = await api.get('/products');
                setTrendingProducts(response.data.slice(0, 8));
            } catch (err) {
                console.error("Error fetching trending products:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchTrending();
    }, []);

    const categories = [
        { name: "Laptops & Tablets", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400", slug: "laptops" },
        { name: "Mobiles & Tech", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&q=80&w=400", slug: "smartphones" },
        { name: "Gadget Accessories", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=400", slug: "accessories" },
        { name: "Audio Gear", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400", slug: "audio" },
    ];

    return (
        <div className="bg-bg min-h-screen pb-10 font-sans">
            {/* Announcement Bar */}
            <div className="bg-slate-900 text-white py-1.5 px-4 text-center text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] border-t border-white/5 flex items-center justify-center gap-6">
                <span className="flex items-center gap-2 opacity-80"><Truck size={12} className="text-primary"/> Global Express Shipping</span>
                <span className="opacity-20">|</span>
                <span className="flex items-center gap-2 opacity-80"><Clock size={12} className="text-primary"/> 24/7 Priority Support</span>
            </div>

            {/* Hero Section - Sleek Modern Tech Style */}
            <div className="relative h-[500px] lg:h-[700px] w-full overflow-hidden bg-slate-950">
                <div className="absolute inset-0">
                    <img 
                        src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2000" 
                        alt="Hero" 
                        className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
                </div>
                
                {/* Hero Text */}
                <div className="absolute top-[20%] left-[10%] z-20 max-w-2xl px-4 animate-in fade-in slide-in-from-left-8 duration-700">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-widest mb-6 backdrop-blur-md">
                        <Sparkles size={12} />
                        Next-Gen Collection 2026
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black text-text mb-6 leading-[1.1] tracking-tighter">
                        Innovate <br />
                        <span className="text-primary">Your Space.</span>
                    </h1>
                    <p className="text-lg text-text-muted mb-8 font-medium max-w-lg leading-relaxed">
                        Experience the zenith of engineering. Premium hardware designed for the modern creator.
                    </p>
                    <div className="flex gap-4">
                        <button onClick={() => navigate('/products')} className="px-8 py-3.5 bg-primary hover:bg-secondary text-white rounded-xl font-bold shadow-xl shadow-primary/20 transition-all flex items-center gap-2 group">
                            Exclusive Shop <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-8 py-3.5 bg-surface/50 backdrop-blur-xl border border-stroke text-text rounded-xl font-bold hover:bg-surface transition-all">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>

            {/* Grid Cards */}
            <div className="container mx-auto px-6 -mt-12 lg:-mt-20 relative z-30">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((cat, i) => (
                        <div key={i} className="bg-surface p-6 shadow-2xl shadow-black/5 border border-stroke hover:border-primary/50 transition-all flex flex-col h-full rounded-[2rem] group cursor-pointer" onClick={() => navigate(`/products?category=${cat.slug}`)}>
                            <div className="bg-slate-50 rounded-2xl p-4 h-[220px] mb-6 flex items-center justify-center overflow-hidden border border-stroke group-hover:bg-primary/5 transition-colors">
                                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover rounded-xl group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            <h2 className="text-xl font-black tracking-tight mb-2 text-text">{cat.name}</h2>
                            <p className="text-sm text-text-muted mb-4">Discover high-performance technology in our selection.</p>
                            <span className="text-primary text-xs font-black uppercase tracking-widest group-hover:gap-2 flex items-center gap-1 transition-all mt-auto">
                                View Gallery <ArrowRight size={14} />
                            </span>
                        </div>
                    ))}
                </div>

                {/* Trending Highlights */}
                <div className="bg-surface mt-12 p-8 shadow-2xl shadow-black/5 border border-stroke rounded-[2.5rem] overflow-hidden">
                    <div className="flex items-center justify-between mb-10 pb-6 border-b border-stroke">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-accent/10 rounded-2xl text-accent">
                                <Sparkles size={24}/>
                            </div>
                            <div>
                                <h2 className="text-2xl font-black tracking-tight text-text">New Standouts</h2>
                                <p className="text-sm text-text-muted">Top-rated innovations this week</p>
                            </div>
                        </div>
                        <button onClick={() => navigate('/products')} className="px-5 py-2.5 bg-bg border border-stroke rounded-xl text-text font-bold text-xs hover:bg-primary hover:text-white hover:border-primary transition-all flex items-center gap-2 group">
                            Full Catalog <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
                        </button>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><Loader2 size={40} className="text-primary animate-spin" /></div>
                    ) : (
                        <div className="flex gap-8 overflow-x-auto pb-4 scrollbar-hide snap-x">
                            {trendingProducts.map((p) => (
                                <div key={p._id} className="min-w-[260px] max-w-[260px] flex flex-col group cursor-pointer snap-start p-2 hover:translate-y-[-8px] transition-all duration-300" onClick={() => navigate('/products')}>
                                    <div className="h-56 w-full mb-6 flex items-center justify-center bg-white rounded-[2rem] border border-stroke p-6 overflow-hidden relative">
                                        <div className="absolute top-4 left-4 bg-accent text-white text-[9px] font-black px-2 py-1 rounded-lg uppercase tracking-widest shadow-lg shadow-accent/40 opacity-0 group-hover:opacity-100 transition-opacity">Hot</div>
                                        <img src={p.image} alt={p.name} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="px-2">
                                        <div className="flex items-center gap-1.5 mb-2">
                                            <div className="flex text-amber-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={12} fill={i < Math.floor(p.rating) ? "currentColor" : "none"} />
                                                ))}
                                            </div>
                                            <span className="text-[10px] text-text-muted font-black">{p.rating}</span>
                                        </div>
                                        <h3 className="text-md font-bold text-text group-hover:text-primary transition-colors line-clamp-1 mb-2">{p.name}</h3>
                                        <div className="flex items-center justify-between mt-auto">
                                            <span className="text-xl font-black text-text tracking-tighter">₹{p.price.toLocaleString('en-IN')}</span>
                                            <button className="p-2.5 bg-slate-100 hover:bg-primary hover:text-white rounded-xl transition-all scale-0 group-hover:scale-100 origin-right">
                                                <ShoppingCart size={18} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Brand Experience Block */}
                <div className="mt-12 bg-slate-900 rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-2xl shadow-indigo-500/10">
                    <div className="z-10 text-center md:text-left">
                        <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/40 rotate-12">
                            <Zap size={24} fill="white" />
                        </div>
                        <h2 className="text-4xl font-black tracking-tight mb-4 leading-tight">Join the <span className="text-primary italic">ZENITH Elite</span></h2>
                        <p className="text-slate-400 max-w-md text-lg leading-relaxed">Early access to future technology, lifetime warranty, and premium global support for members.</p>
                    </div>
                    <div className="mt-10 md:mt-0 flex flex-col sm:flex-row gap-4 z-10 w-full md:w-auto">
                        <button className="bg-primary text-white px-10 py-4 rounded-2xl font-black hover:bg-secondary transition-all shadow-xl shadow-primary/20">Become a Member</button>
                        <button className="bg-white/5 border border-white/10 px-10 py-4 rounded-2xl font-black hover:bg-white/10 transition-all text-white backdrop-blur-xl">Tour Experience</button>
                    </div>
                    {/* Abstract background decorations */}
                    <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-50%] left-[-10%] w-80 h-80 bg-accent/20 rounded-full blur-[100px]"></div>
                </div>
            </div>
        </div>
    );
};

export default Home;
