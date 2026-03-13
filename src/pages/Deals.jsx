import React from 'react';
import { Tag, Zap, Percent, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const featuredDeals = [
    {
        id: 1,
        title: 'Flash Sale: Audio Pro',
        discount: '40% OFF',
        description: 'Upgrade your sound experience with premium headphones.',
        endsIn: '05:22:15',
        color: 'from-orange-600 to-amber-500',
        icon: <Zap className="text-white" />
    },
    {
        id: 2,
        title: 'Weekly Tech Bundle',
        discount: 'SAVE $200',
        description: 'Get the latest laptop and accessories at a bundled price.',
        endsIn: '2 days left',
        color: 'from-blue-600 to-indigo-500',
        icon: <Tag className="text-white" />
    }
];

const Deals = () => {
    return (
        <div className="px-6 py-12">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12 flex items-end justify-between">
                    <div>
                        <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
                            Current Deals <Zap className="text-primary animate-pulse" />
                        </h1>
                        <p className="text-slate-400">Don't miss out on these limited-time offers.</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
                        <Clock size={16} className="text-primary" />
                        <span className="text-sm font-medium">New deals every 24 hours</span>
                    </div>
                </header>

                {/* Featured Deals */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {featuredDeals.map((deal) => (
                        <div key={deal.id} className={`relative overflow-hidden group rounded-3xl p-1 bg-gradient-to-br ${deal.color}`}>
                            <div className="bg-bg rounded-[22px] p-8 h-full relative overflow-hidden">
                                {/* Decorative Gradient Blobs */}
                                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${deal.color} opacity-10 blur-3xl -translate-y-32 translate-x-32`} />

                                <div className="relative z-10 flex flex-col h-full">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className={`p-2 rounded-lg bg-gradient-to-br ${deal.color}`}>
                                            {deal.icon}
                                        </div>
                                        <span className="text-sm font-bold tracking-wider uppercase text-primary">{deal.discount}</span>
                                    </div>

                                    <h3 className="text-3xl font-bold mb-4">{deal.title}</h3>
                                    <p className="text-slate-400 mb-8 max-w-sm">{deal.description}</p>

                                    <div className="mt-auto flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-slate-300">
                                            <Clock size={14} />
                                            <span className="text-xs font-medium uppercase tracking-widest">{deal.endsIn}</span>
                                        </div>
                                        <Link to="/products" className="flex items-center gap-2 font-bold text-white hover:text-primary transition-colors">
                                            Shop Now <ArrowRight size={18} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Categories Grid (Simplified for Deals) */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Headphones', 'Laptops', 'Watches', 'Phones'].map((cat) => (
                        <Link key={cat} to="/products" className="glass p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all text-center group">
                            <Percent size={24} className="mx-auto mb-3 text-slate-500 group-hover:text-primary transition-colors" />
                            <span className="block font-medium text-slate-300">{cat} Deals</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Deals;
