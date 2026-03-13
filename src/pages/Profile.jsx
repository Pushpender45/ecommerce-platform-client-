import React, { useState, useEffect } from 'react';
import { User, Settings, Package, Shield, ExternalLink, Calendar, Mail, Edit3, LogOut, Loader2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [orders, setOrders] = useState([]);
    const [loadingOrders, setLoadingOrders] = useState(false);
    const [returnReason, setReturnReason] = useState('');
    const [returningOrderId, setReturningOrderId] = useState(null);

    // Fetch orders when tab changes to 'orders'
    useEffect(() => {
        if (activeTab === 'orders' && orders.length === 0) {
            fetchOrders();
        }
    }, [activeTab]);

    const fetchOrders = async () => {
        setLoadingOrders(true);
        try {
            const response = await api.get('/orders/myorders');
            setOrders(response.data);
        } catch (err) {
            console.error("Orders Fetch Error:", err);
        } finally {
            setLoadingOrders(false);
        }
    };

    const handleReturn = async (orderId) => {
        if (!returnReason.trim()) {
            alert('Please provide a reason for the return.');
            return;
        }
        try {
            await api.post(`/orders/${orderId}/return`, { reason: returnReason });
            // Update local state to reflect the change
            setOrders(orders.map(order => 
                order._id === orderId ? { ...order, returnStatus: 'Return Requested' } : order
            ));
            setReturningOrderId(null);
            setReturnReason('');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to submit return request.');
        }
    };

    useEffect(() => {
        const fetchProfile = async () => {
            console.log("🛠️ [PROFILE] Fetching user profile...");
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    navigate('/login');
                    return;
                }

                const response = await api.get('/auth/profile');

                console.log("✅ [PROFILE] Successfully fetched profile for:", response.data.email);
                setUser(response.data);
            } catch (err) {
                console.error("Profile Fetch Error:", err);
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = () => {
        console.log("🚪 [LOGOUT] Clearing user session...");
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
        window.location.reload(); // Refresh to update Navbar state
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 size={40} className="text-primary animate-spin" />
            </div>
        );
    }

    const tabs = [
        { id: 'overview', label: 'Overview', icon: <User size={18} /> },
        { id: 'orders', label: 'Order History', icon: <Package size={18} /> },
        { id: 'security', label: 'Security', icon: <Shield size={18} /> },
        { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
    ];

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 relative overflow-hidden">
            {/* Background Glows */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10 animate-pulse delay-1000"></div>

            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
                {/* Sidebar Navigation */}
                <aside className="w-full lg:w-72 space-y-4">
                    <div className="glass p-6 rounded-3xl border border-stroke">
                        <div className="flex flex-col items-center text-center mb-8">
                            <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center text-primary text-4xl font-bold mb-4 shadow-lg shadow-primary/20">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <h2 className="text-xl font-bold text-text">{user?.name}</h2>
                            <p className="text-text-muted text-sm">{user?.email}</p>
                        </div>

                        <nav className="space-y-1">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${activeTab === tab.id
                                        ? 'bg-primary text-text-contrast border-primary shadow-lg shadow-primary/20'
                                        : 'text-text-muted hover:bg-white/5 hover:text-text'
                                        }`}
                                >
                                    {tab.icon}
                                    {tab.label}
                                </button>
                            ))}
                            <div className="pt-4 mt-4 border-t border-stroke">
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-500/10 transition-all"
                                >
                                    <LogOut size={18} />
                                    Logout Session
                                </button>
                            </div>
                        </nav>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1">
                    <div className="glass p-8 rounded-[2.5rem] border border-stroke min-h-[600px] animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {activeTab === 'overview' && (
                            <div className="space-y-8">
                                <header className="flex justify-between items-center">
                                    <div>
                                        <h1 className="text-3xl font-bold text-text">Account Overview</h1>
                                        <p className="text-text-muted mt-1">Manage your profiles and preferences</p>
                                    </div>
                                    <button className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-stroke text-text transition-all">
                                        <Edit3 size={20} />
                                    </button>
                                </header>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="p-6 bg-white/5 rounded-3xl border border-stroke hover:border-primary/30 transition-all group">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                                                <Calendar size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs text-text-muted font-bold uppercase tracking-widest">Member Since</p>
                                                <p className="text-lg font-bold text-text">March 2026</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-white/5 rounded-3xl border border-stroke hover:border-secondary/30 transition-all group">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="p-3 bg-secondary/10 rounded-2xl text-secondary">
                                                <Mail size={24} />
                                            </div>
                                            <div>
                                                <p className="text-xs text-text-muted font-bold uppercase tracking-widest">Email Status</p>
                                                <p className="text-lg font-bold text-text">Verified</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 pt-4">
                                    <h3 className="text-lg font-bold text-text">Recent Activity</h3>
                                    <div className="space-y-3">
                                        {[
                                            { action: 'Viewed Samsung S24 Ultra', time: '2 hours ago' },
                                            { action: 'Updated profile picture', time: '1 day ago' },
                                            { action: 'New login from Chrome (Mac)', time: '2 days ago' }
                                        ].map((activity, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-white/2 rounded-2xl border border-stroke/50 hover:bg-white/5 transition-all text-sm">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-2 h-2 rounded-full bg-primary/50"></div>
                                                    <span className="text-text-muted">{activity.action}</span>
                                                </div>
                                                <span className="text-[10px] uppercase font-bold text-text-muted/50">{activity.time}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div className="space-y-6">
                                <h1 className="text-3xl font-bold text-text mb-6">Order History</h1>
                                {loadingOrders ? (
                                    <div className="flex justify-center py-20"><Loader2 size={40} className="text-primary animate-spin" /></div>
                                ) : orders.length === 0 ? (
                                    <div className="text-center py-20">
                                        <Package size={64} className="mx-auto text-text-muted/20 mb-6" />
                                        <h3 className="text-2xl font-bold text-text mb-2">No hardware found</h3>
                                        <p className="text-text-muted max-w-sm mx-auto mb-8">You haven't purchased any premium tech yet. Start your journey today.</p>
                                        <button onClick={() => navigate('/products')} className="btn-primary">Browse Innovation</button>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        {orders.map(order => (
                                            <div key={order._id} className="p-6 bg-white/5 rounded-3xl border border-stroke">
                                                <div className="flex justify-between items-center mb-4 border-b border-stroke pb-4">
                                                    <div>
                                                        <p className="text-xs text-text-muted uppercase tracking-widest font-bold">Order #{order._id.substring(0, 8)}</p>
                                                        <p className="text-sm text-text-muted mt-1">{new Date(order.createdAt).toLocaleDateString()}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-lg font-bold text-text">₹{order.totalPrice}</p>
                                                        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 mt-1">Paid</span>
                                                    </div>
                                                </div>
                                                
                                                <div className="space-y-4">
                                                    {order.orderItems.map((item, index) => (
                                                        <div key={index} className="flex items-center justify-between">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 bg-white/5 rounded-xl border border-stroke flex-shrink-0">
                                                                    {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />}
                                                                </div>
                                                                <div>
                                                                    <p className="font-semibold text-text">{item.name}</p>
                                                                    <p className="text-xs text-text-muted">Qty: {item.quantity}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="mt-6 pt-4 border-t border-stroke flex justify-between items-center">
                                                    {['Return Requested', 'Return Approved', 'Refunded'].includes(order.returnStatus) ? (
                                                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                                                            {order.returnStatus === 'Return Requested' ? 'Return Pending' : order.returnStatus}
                                                        </span>
                                                    ) : returningOrderId === order._id ? (
                                                        <div className="flex-1 flex items-center gap-3">
                                                            <input 
                                                                type="text" 
                                                                placeholder="Reason for return..." 
                                                                value={returnReason}
                                                                onChange={(e) => setReturnReason(e.target.value)}
                                                                className="flex-1 bg-white/5 border border-stroke rounded-xl px-4 py-2 text-sm text-text outline-none focus:border-primary/50"
                                                            />
                                                            <button onClick={() => handleReturn(order._id)} className="btn-primary py-2 px-4 text-sm">Submit</button>
                                                            <button onClick={() => setReturningOrderId(null)} className="text-text-muted hover:text-text text-sm font-semibold px-4 py-2 border border-stroke rounded-xl">Cancel</button>
                                                        </div>
                                                    ) : (
                                                        <button 
                                                            onClick={() => setReturningOrderId(order._id)}
                                                            className="text-red-400 hover:text-red-300 text-sm font-bold ml-auto px-4 py-2 border border-red-500/20 hover:bg-red-500/10 transition-all rounded-xl"
                                                        >
                                                            Request Return
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="space-y-8">
                                <h2 className="text-3xl font-bold text-text">Security Shield</h2>
                                <div className="space-y-4">
                                    <div className="p-6 bg-white/5 rounded-3xl border border-stroke flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <Shield className="text-emerald-400" />
                                            <div>
                                                <h4 className="font-bold text-text">Two-Factor Authentication</h4>
                                                <p className="text-sm text-text-muted">Adds an extra layer of security to your account</p>
                                            </div>
                                        </div>
                                        <button className="text-primary font-bold text-sm">Enable</button>
                                    </div>
                                    <button className="w-full p-4 glass rounded-2xl border border-stroke text-text font-bold text-sm hover:bg-white/5 transition-all">
                                        Change Account Password
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Profile;
