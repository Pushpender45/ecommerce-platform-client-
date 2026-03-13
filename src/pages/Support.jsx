import React, { useState } from 'react';
import { HelpCircle, MessageSquare, Truck, ShieldCheck, RefreshCw, Mail, Search, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

const supportOptions = [
    { id: 'help', title: 'Help Center', description: 'Browse articles and find answers to common questions.', icon: <HelpCircle size={24} /> },
    { id: 'tracking', title: 'Order Tracking', description: 'Check the status of your recent purchases and shipments.', icon: <Truck size={24} /> },
    { id: 'returns', title: 'Returns & Refunds', description: 'Read about our easy 30-day return policy.', icon: <RefreshCw size={24} /> },
    { id: 'warranty', title: 'Warranty', description: 'Information about product protection and coverage.', icon: <ShieldCheck size={24} /> },
];

const faqs = [
    { q: "How do I track my order?", a: "You can track your order using the 'Order Tracking' section on this page with your Order ID and email address." },
    { q: "What is your return policy?", a: "We offer a 30-day return policy for most items. Items must be in original packaging and unused." },
    { q: "How long does shipping take?", a: "Standard shipping takes 3-5 business days. Express shipping is available for 1-2 business days." },
    { q: "Do you ship internationally?", a: "Yes, we ship to over 50 countries. Shipping costs and times vary by location." },
    { q: "How can I change my shipping address?", a: "If your order hasn't shipped yet, contact our support team immediately to update your address." }
];

const Support = () => {
    const [activeSection, setActiveSection] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [trackingId, setTrackingId] = useState('');
    const [trackingResult, setTrackingResult] = useState(null);
    const [contactStatus, setContactStatus] = useState(null); // 'sending', 'sent'
    const [chatMessages, setChatMessages] = useState([
        { sender: 'bot', text: 'Hello! How can I help you today?' }
    ]);
    const [email, setEmail] = useState('');
    const [contactData, setContactData] = useState({ name: '', email: '', subject: 'general', message: '' });
    const [currentMsg, setCurrentMsg] = useState('');

    const handleBack = () => {
        setActiveSection(null);
        setTrackingResult(null);
        setContactStatus(null);
        setTrackingId('');
        setEmail('');
        setCurrentMsg('');
    };

    const handleTrackOrder = async (e) => {
        e.preventDefault();
        try {
            const response = await api.post('/support/track', { orderId: trackingId, email });
            setTrackingResult(response.data);
        } catch (error) {
            console.error('Tracking error:', error);
            alert(error.response?.data?.message || 'Server error while tracking');
        }
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        setContactStatus('sending');
        try {
            await api.post('/support/contact', contactData);
            setContactStatus('sent');
        } catch (error) {
            console.error('Contact error:', error);
            alert(error.response?.data?.message || 'Server error while sending message');
            setContactStatus(null);
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!currentMsg.trim()) return;

        const newMsgs = [...chatMessages, { sender: 'user', text: currentMsg }];
        setChatMessages(newMsgs);
        setCurrentMsg('');

        // Simulate bot reply
        setTimeout(() => {
            setChatMessages(prev => [...prev, { sender: 'bot', text: "Thanks for your message! An agent will be with you shortly." }]);
        }, 1000);
    };

    const renderContent = () => {
        switch (activeSection) {
            case 'help':
                return (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-4 mb-8">
                            <button onClick={handleBack} className="p-2 hover:bg-white/10 rounded-full transition-colors text-text" aria-label="Go back">
                                <ArrowLeft size={20} />
                            </button>
                            <h2 className="text-3xl font-bold text-text">Help Center</h2>
                        </div>
                        <div className="relative mb-8">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
                            <input
                                type="text"
                                placeholder="Search for answers..."
                                className="w-full bg-white/5 border border-stroke rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary/50 transition-colors shadow-inner text-text placeholder:text-text-muted/50"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="space-y-4">
                            {faqs.filter(f => f.q.toLowerCase().includes(searchQuery.toLowerCase())).map((faq, i) => (
                                <details key={i} className="glass rounded-2xl border border-stroke overflow-hidden group">
                                    <summary className="p-6 cursor-pointer font-semibold list-none flex justify-between items-center hover:bg-white/5 transition-colors text-text">
                                        {faq.q}
                                        <HelpCircle size={18} className="text-primary opacity-50 group-open:rotate-180 transition-transform" />
                                    </summary>
                                    <div className="p-6 pt-0 text-text-muted border-t border-stroke bg-white/2">
                                        {faq.a}
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>
                );
            case 'tracking':
                return (
                    <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-4 mb-8">
                            <button onClick={handleBack} className="p-2 hover:bg-white/10 rounded-full transition-colors text-text" aria-label="Go back">
                                <ArrowLeft size={20} />
                            </button>
                            <h2 className="text-3xl font-bold text-text">Track Your Order</h2>
                        </div>
                        {!trackingResult ? (
                            <form onSubmit={handleTrackOrder} className="glass p-8 rounded-3xl border border-stroke space-y-6">
                                <div>
                                    <label className="block text-sm font-medium mb-2 text-text-muted">Order ID</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full bg-white/5 border border-stroke rounded-xl p-3 focus:outline-none focus:border-primary/50 text-text"
                                        placeholder="e.g. #ORD-12345"
                                        value={trackingId}
                                        onChange={(e) => setTrackingId(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2 text-text-muted">Email Address</label>
                                    <input
                                        type="email"
                                        required
                                        className="w-full bg-white/5 border border-stroke rounded-xl p-3 focus:outline-none focus:border-primary/50 text-text"
                                        placeholder="your@email.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <button type="submit" className="btn-primary w-full py-4 rounded-xl flex items-center justify-center gap-2">
                                    <Truck size={20} /> Track Now
                                </button>
                            </form>
                        ) : (
                            <div className="glass p-8 rounded-3xl border border-stroke space-y-8 animate-in zoom-in-95 duration-300">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-text-muted text-sm mb-1">Status</p>
                                        <h3 className="text-2xl font-bold text-primary">{trackingResult.status}</h3>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-text-muted text-sm mb-1">Expected Delivery</p>
                                        <p className="font-bold text-text">{trackingResult.expectedDelivery}</p>
                                    </div>
                                </div>
                                <div className="space-y-6 border-l-2 border-primary/20 ml-2 pl-6 relative">
                                    <div className="flex gap-4 relative">
                                        <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                                        <div>
                                            <p className="font-bold text-text">{trackingResult.location}</p>
                                            <p className="text-sm text-text-muted">{trackingResult.lastUpdate}</p>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => setTrackingResult(null)} className="btn-outline w-full rounded-xl py-3 border-stroke">Track Another Order</button>
                            </div>
                        )}
                    </div>
                );
            case 'returns':
                return (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-4 mb-8">
                            <button onClick={handleBack} className="p-2 hover:bg-white/10 rounded-full transition-colors text-text" aria-label="Go back">
                                <ArrowLeft size={20} />
                            </button>
                            <h2 className="text-3xl font-bold text-text">Returns & Refunds</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="glass p-8 rounded-3xl border border-stroke">
                                <h3 className="text-xl font-bold mb-4 text-text">Our Policy</h3>
                                <ul className="space-y-4 text-text-muted">
                                    <li className="flex gap-3 items-start"><CheckCircle2 size={18} className="text-primary mt-1 shrink-0" /> 30-day money back guarantee</li>
                                    <li className="flex gap-3 items-start"><CheckCircle2 size={18} className="text-primary mt-1 shrink-0" /> Free returns on all eligible items</li>
                                    <li className="flex gap-3 items-start"><CheckCircle2 size={18} className="text-primary mt-1 shrink-0" /> Items must be in original condition (unworn/unused)</li>
                                    <li className="flex gap-3 items-start"><CheckCircle2 size={18} className="text-primary mt-1 shrink-0" /> Refunds processed to original payment method</li>
                                </ul>
                            </div>
                            <div className="glass p-8 rounded-3xl border border-stroke bg-primary/5">
                                <h3 className="text-xl font-bold mb-4 text-primary">Start a Return</h3>
                                <p className="text-text-muted mb-6 text-sm">Have your Order ID ready to begin the automated return process. We'll generate a prepaid label for you.</p>
                                <button className="btn-primary w-full py-4 rounded-xl shadow-lg shadow-primary/20">Initialize Process</button>
                            </div>
                        </div>
                    </div>
                );
            case 'warranty':
                return (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-4 mb-8">
                            <button onClick={handleBack} className="p-2 hover:bg-white/10 rounded-full transition-colors text-text" aria-label="Go back">
                                <ArrowLeft size={20} />
                            </button>
                            <h2 className="text-3xl font-bold text-text">Product Warranty</h2>
                        </div>
                        <div className="glass p-10 rounded-3xl border border-stroke relative overflow-hidden">
                            <div className="absolute -right-20 -bottom-20 opacity-5">
                                <ShieldCheck size={300} className="text-text" />
                            </div>
                            <div className="max-w-2xl relative z-10">
                                <ShieldCheck size={48} className="text-primary mb-6 animate-pulse" />
                                <h3 className="text-2xl font-bold mb-4 text-text">Zenith Protection Plan</h3>
                                <p className="text-text-muted mb-8 leading-relaxed">
                                    All products purchased through our store come with a standard 1-year manufacturer warranty.
                                    Our protection plan covers defects in materials and workmanship under normal use.
                                    We stand by our quality.
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="p-6 bg-white/5 rounded-2xl border border-stroke hover:bg-white/10 transition-colors">
                                        <p className="font-bold text-text mb-1">Standard</p>
                                        <p className="text-xs text-text-muted italic mb-2">1 Year Coverage</p>
                                        <p className="text-sm text-text/80">Included with every purchase.</p>
                                    </div>
                                    <div className="p-6 bg-primary/10 rounded-2xl border border-primary/20 hover:bg-primary/20 transition-colors">
                                        <p className="font-bold text-primary mb-1">Extended (Zenith+)</p>
                                        <p className="text-xs text-text-muted italic mb-2">3 Year Coverage</p>
                                        <p className="text-sm text-text/80">Includes accidental damage protection.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'contact':
                return (
                    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
                        <div className="flex items-center gap-4 mb-8">
                            <button onClick={handleBack} className="p-2 hover:bg-white/10 rounded-full transition-colors text-text" aria-label="Go back">
                                <ArrowLeft size={20} />
                            </button>
                            <h2 className="text-3xl font-bold text-text">Contact Support</h2>
                        </div>
                        {contactStatus === 'sent' ? (
                            <div className="glass p-12 rounded-3xl border border-stroke text-center animate-in zoom-in-95 duration-500">
                                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 size={40} className="text-primary" />
                                </div>
                                <h3 className="text-2xl font-bold mb-2 text-text">Message Sent!</h3>
                                <p className="text-text-muted mb-8">We've received your request and will get back to you within 24 hours.</p>
                                <button onClick={handleBack} className="btn-primary px-8 py-3 rounded-xl">Return to Support</button>
                            </div>
                        ) : (
                            <form onSubmit={handleContactSubmit} className="glass p-8 rounded-3xl border border-stroke space-y-6 shadow-2xl">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-text-muted">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full bg-white/5 border border-stroke rounded-xl p-3 focus:outline-none focus:border-primary/50 transition-all shadow-inner text-text"
                                            placeholder="John Doe"
                                            value={contactData.name}
                                            onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-text-muted">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            className="w-full bg-white/5 border border-stroke rounded-xl p-3 focus:outline-none focus:border-primary/50 transition-all shadow-inner text-text"
                                            placeholder="john@example.com"
                                            value={contactData.email}
                                            onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2 text-text-muted">Subject</label>
                                    <select
                                        className="w-full bg-surface border border-stroke rounded-xl p-3 focus:outline-none focus:border-primary/50 appearance-none cursor-pointer text-text"
                                        value={contactData.subject}
                                        onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                                    >
                                        <option value="general">General Inquiry</option>
                                        <option value="technical">Technical Issue</option>
                                        <option value="billing">Billing Question</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2 text-text-muted">Message</label>
                                    <textarea
                                        required
                                        rows="5"
                                        className="w-full bg-white/5 border border-stroke rounded-xl p-3 focus:outline-none focus:border-primary/50 resize-none transition-all shadow-inner text-text"
                                        placeholder="How can we help you?"
                                        value={contactData.message}
                                        onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                                    ></textarea>
                                </div>
                                <button type="submit" disabled={contactStatus === 'sending'} className="btn-primary w-full py-4 rounded-xl flex items-center justify-center gap-2 text-lg font-bold">
                                    {contactStatus === 'sending' ? (
                                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    ) : (
                                        <><Mail size={20} /> Send Message</>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                );
            case 'chat':
                return (
                    <div className="max-w-2xl mx-auto animate-in fade-in scale-95 duration-300 h-[650px] flex flex-col pt-4">
                        <div className="flex items-center justify-between mb-4 px-2">
                            <div className="flex items-center gap-4">
                                <button onClick={handleBack} className="p-2 hover:bg-white/10 rounded-full transition-colors text-text" aria-label="Go back">
                                    <ArrowLeft size={20} />
                                </button>
                                <div>
                                    <h2 className="text-2xl font-bold flex items-center gap-2 text-text">
                                        Live Support
                                        <span className="flex h-3 w-3 relative">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                        </span>
                                    </h2>
                                    <p className="text-xs text-text-muted">Response time: &lt; 5 mins</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 glass rounded-3xl border border-stroke mb-4 flex flex-col overflow-hidden shadow-2xl bg-surface/40">
                            <div className="flex-1 p-6 overflow-y-auto space-y-4 scroll-smooth">
                                {chatMessages.map((msg, i) => (
                                    <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-${msg.sender === 'user' ? 'right' : 'left'}-4`}>
                                        <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm ${msg.sender === 'user'
                                            ? 'bg-primary text-text-contrast rounded-tr-none'
                                            : 'bg-white/10 text-text border border-stroke rounded-tl-none'
                                            }`}>
                                            <p className="text-sm leading-relaxed">{msg.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <form onSubmit={handleSendMessage} className="p-4 bg-white/5 border-t border-stroke flex gap-2 backdrop-blur-xl">
                                <input
                                    type="text"
                                    className="flex-1 bg-white/5 border border-stroke rounded-xl px-4 py-3 focus:outline-none focus:border-primary/50 transition-all text-sm text-text"
                                    placeholder="Type your message..."
                                    value={currentMsg}
                                    onChange={(e) => setCurrentMsg(e.target.value)}
                                />
                                <button type="submit" className="p-3 bg-primary rounded-xl text-text-contrast hover:scale-105 active:scale-95 transition-transform flex items-center justify-center shadow-lg shadow-primary/20">
                                    <Send size={20} />
                                </button>
                            </form>
                        </div>
                    </div>
                );
            default:
                return (
                    <>
                        <header className="mb-12 text-center animate-in fade-in slide-in-from-top-4 duration-700">
                            <h1 className="text-4xl font-bold mb-4 tracking-tight text-text">How can we help?</h1>
                            <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed">Our support team is available 24/7 to assist you. Select a category below to get started.</p>
                        </header>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                            {supportOptions.map((option, index) => (
                                <button
                                    key={option.id}
                                    onClick={() => setActiveSection(option.id)}
                                    className="glass p-8 rounded-3xl border border-stroke hover:border-primary/50 hover:bg-white/5 transition-all text-center group w-full animate-in fade-in slide-in-from-bottom-8 duration-500 fill-mode-backwards"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 text-primary group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300">
                                        {option.icon}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors text-text">{option.title}</h3>
                                    <p className="text-text-muted text-sm leading-relaxed">{option.description}</p>
                                </button>
                            ))}
                        </div>

                        <div className="glass p-10 rounded-[2.5rem] border border-stroke bg-gradient-to-br from-surface to-bg relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-primary/20 transition-colors duration-500"></div>
                            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                                <div className="text-center md:text-left">
                                    <h2 className="text-3xl font-bold mb-3 text-text">Still need one-on-one help?</h2>
                                    <p className="text-text-muted text-lg">Our expert support engineers are ready to assist you right now.</p>
                                </div>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <button onClick={() => setActiveSection('chat')} className="btn-primary flex items-center gap-3 px-10 py-4 rounded-2xl text-lg font-bold">
                                        <MessageSquare size={20} /> Live Chat
                                    </button>
                                    <button onClick={() => setActiveSection('contact')} className="btn-outline flex items-center gap-3 px-10 py-4 rounded-2xl text-lg font-bold">
                                        <Mail size={20} /> Email Us
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                );
        }
    };

    return (
        <div className="px-6 py-12 min-h-screen">
            <div className="max-w-7xl mx-auto">
                {renderContent()}
            </div>
        </div>
    );
};

export default Support;
