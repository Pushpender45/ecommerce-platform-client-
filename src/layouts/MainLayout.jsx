import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';

import { Shield, Sparkles, Zap } from 'lucide-react';

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col bg-bg text-text transition-colors duration-300">
            <Navbar />
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="w-full bg-slate-900 border-t border-white/5 mt-auto">
                <div className="container mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-white/5 pb-12">
                        <div className="col-span-1 md:col-span-2 space-y-6">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                    <Zap size={18} fill="white" className="text-white" />
                                </div>
                                <span className="text-2xl font-black tracking-tighter text-white uppercase">
                                    ZENITH
                                </span>
                            </div>
                            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
                                Redefining the boundaries of consumer technology. We curate the world's most innovative hardware for those who build the future.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-black text-white uppercase tracking-widest text-xs mb-6">Discovery</h4>
                            <ul className="space-y-4 text-sm text-slate-400">
                                <li className="hover:text-primary cursor-pointer transition-colors">Featured Tech</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">New Traditions</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Elite Members</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-black text-white uppercase tracking-widest text-xs mb-6">Assistance</h4>
                            <ul className="space-y-4 text-sm text-slate-400">
                                <li className="hover:text-primary cursor-pointer transition-colors">Global Logistics</li>
                                <li className="hover:text-primary cursor-pointer transition-colors">Innovation Support</li>
                                <li className="hover:text-primary cursor-pointer transition-colors border border-white/10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    <Shield size={12} className="text-primary"/> Secure Ecosystem
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        <p>&copy; {new Date().getFullYear()} ZENITH GLOBAL ENTERPRISE.</p>
                        <p className="flex items-center gap-2 mt-4 md:mt-0">
                            Crafted for <Sparkles size={14} className="text-primary"/> The Digital Frontier
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
