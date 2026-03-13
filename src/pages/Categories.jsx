import React from 'react';
import { LayoutGrid, Smartphone, Watch, Laptop, Headphones, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
    { id: 1, name: 'Smartphones', icon: <Smartphone size={32} />, count: '120+ Products', color: 'from-indigo-500/10 to-blue-500/10' },
    { id: 2, name: 'Laptops', icon: <Laptop size={32} />, count: '80+ Products', color: 'from-purple-500/10 to-indigo-500/10' },
    { id: 3, name: 'Watches', icon: <Watch size={32} />, count: '50+ Products', color: 'from-rose-500/10 to-orange-500/10' },
    { id: 4, name: 'Audio', icon: <Headphones size={32} />, count: '200+ Products', color: 'from-cyan-500/10 to-emerald-500/10' },
    { id: 5, name: 'Cameras', icon: <Camera size={32} />, count: '40+ Products', color: 'from-blue-500/10 to-indigo-600/10' },
    { id: 6, name: 'Accessories', icon: <LayoutGrid size={32} />, count: '300+ Products', color: 'from-slate-500/10 to-slate-400/10' },
];

const Categories = () => {
    return (
        <div className="px-6 py-12">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-bold mb-4 text-text">Shop by Category</h1>
                    <p className="text-text-muted">Explore our curated collections of premium technology.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            to={`/products?category=${category.name.toLowerCase()}`}
                            className={`glass group p-8 rounded-3xl border border-stroke hover:border-primary/50 transition-all duration-500 relative overflow-hidden`}
                        >
                            {/* Gradient Background */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10 flex items-center justify-between">
                                <div>
                                    <div className="p-4 bg-white/5 rounded-2xl mb-4 w-fit text-primary group-hover:scale-110 transition-transform duration-500">
                                        {category.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold mb-1 text-text">{category.name}</h3>
                                    <p className="text-text-muted text-sm">{category.count}</p>
                                </div>
                                <div className="w-12 h-12 rounded-full border border-stroke flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-500">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-text group-hover:text-text-contrast">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Categories;
