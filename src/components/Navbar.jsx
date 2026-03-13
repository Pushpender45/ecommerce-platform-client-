import React from 'react';
import { ShoppingCart, User, Search, Menu, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { cart } = useCart();
  const cartCount = cart.reduce((qty, item) => qty + item.quantity, 0);

  return (
    <nav className="bg-slate-900 text-white flex flex-col z-50 sticky top-0 font-sans shadow-xl">
      <div className="flex items-center justify-between px-6 py-3 gap-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-black tracking-tighter hover:opacity-80 transition-all flex items-center gap-1 group">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
            <Zap size={18} fill="white" className="text-white" />
          </div>
          <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent uppercase">ZENITH</span>
        </Link>

        {/* Search Bar - Modernized */}
        <div className="hidden md:flex flex-1 max-w-2xl items-center rounded-xl overflow-hidden bg-slate-800/50 border border-slate-700 focus-within:border-primary transition-all h-10 px-2 group">
          <Search size={18} className="text-slate-500 group-focus-within:text-primary transition-colors ml-2" />
          <input 
            type="text" 
            placeholder="Search premium innovations..." 
            className="h-full flex-1 px-3 bg-transparent text-white outline-none text-sm placeholder:text-slate-500" 
          />
          <button className="h-7 px-4 bg-primary hover:bg-secondary text-white rounded-lg transition-all text-xs font-bold mr-1">
            Search
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 text-sm font-medium">
          <div className="hidden md:block hover:bg-white/5 p-2 rounded-xl transition-all cursor-pointer">
            <ThemeToggle />
          </div>
          
          <Link to={localStorage.getItem('token') ? "/profile" : "/login"} className="hidden md:flex flex-col hover:bg-white/5 px-4 py-2 rounded-xl transition-all leading-tight border border-transparent hover:border-white/10">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Profile</span>
             <span className="font-bold text-white tracking-tight">{localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).name.split(' ')[0] : 'Sign In'}</span>
          </Link>

          <Link to="/cart" className="flex items-center gap-3 hover:bg-white/5 px-4 py-2 rounded-xl transition-all relative group border border-transparent hover:border-white/10">
            <div className="relative">
              <ShoppingCart size={22} className="text-white group-hover:text-primary transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-accent text-[10px] flex items-center justify-center rounded-full text-white font-black shadow-lg shadow-accent/40 animate-in zoom-in">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="hidden lg:inline font-bold text-sm">Cart</span>
          </Link>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button className="p-2 hover:bg-white/10 rounded-xl transition-colors">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
      
      {/* Subnav - Glassy Look */}
      <div className="bg-slate-800/30 backdrop-blur-md px-6 py-2 flex items-center gap-6 text-[12px] font-bold uppercase tracking-widest text-slate-400 border-t border-white/5 overflow-x-auto whitespace-nowrap scrollbar-hide">
         <button className="flex items-center gap-2 text-white hover:text-primary transition-colors"><Menu size={14}/> Categories</button>
         <Link to="/products" className="hover:text-white transition-colors">New Arrivals</Link>
         <Link to="/deals" className="hover:text-white transition-colors text-accent">Hot Deals</Link>
         <Link to="/products?category=laptops" className="hover:text-white transition-colors">Laptops</Link>
         <Link to="/products?category=smartphones" className="hover:text-white transition-colors">Smartphones</Link>
         <Link to="/support" className="hover:text-white ml-auto transition-colors">Support</Link>
      </div>
    </nav>
  );
};

export default Navbar;
