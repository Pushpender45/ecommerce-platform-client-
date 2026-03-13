import React, { useState } from 'react';
import { Mail, Lock, LogIn, Github, Chrome, Loader2, AlertCircle, CheckCircle2, KeyRound, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const { email, password } = formData;
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        console.log(`✍️ [LOGIN] Form changed: ${name} = ${value}`);
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("🚀 [LOGIN] Form submitted with email:", formData.email);
        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await api.post('/auth/login', formData);
            console.log("✅ [LOGIN] API Response success:", response.data.message);

            // Store token in localStorage (or your preferred state management)
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            setStatus({ type: 'success', message: "Login successful! Redirecting..." });

            setTimeout(() => {
                navigate('/');
            }, 1000);

        } catch (err) {
            const errorMsg = err.response?.data?.message || "Login failed. Check your credentials.";
            setStatus({ type: 'error', message: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    const handleSocialLogin = (provider) => {
        setLoading(true);
        setStatus({ type: 'success', message: `Connecting to ${provider}...` });

        // Simulate social auth delay
        setTimeout(() => {
            const mockUser = {
                id: 'social_' + Math.random().toString(36).substr(2, 9),
                name: `Social User (${provider})`,
                email: `user@${provider.toLowerCase()}.com`
            };

            localStorage.setItem('token', 'mock_social_token_' + Date.now());
            localStorage.setItem('user', JSON.stringify(mockUser));

            setStatus({ type: 'success', message: `${provider} login successful! Redirecting...` });

            setTimeout(() => {
                navigate('/');
            }, 1000);
        }, 1500);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-6 relative overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] animate-pulse delay-700"></div>

            <div className="glass max-w-md w-full p-10 rounded-[2.5rem] border border-stroke shadow-2xl relative z-10">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6 text-primary group transition-transform hover:scale-110">
                        <Lock size={32} className="group-hover:animate-bounce" />
                    </div>
                    <h1 className="text-4xl font-bold mb-3 tracking-tight text-text">Welcome Back</h1>
                    <p className="text-text-muted">Enter your credentials to access your account</p>
                </div>

                {status.message && (
                    <div className={`p-4 rounded-xl mb-6 flex items-center gap-3 animate-in fade-in zoom-in-95 duration-300 ${status.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' : 'bg-green-500/10 text-green-400 border border-green-500/20'}`}>
                        {status.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
                        <p className="text-sm font-medium">{status.message}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold mb-2 ml-1 text-text-muted uppercase tracking-widest text-[10px]">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="email"
                                required
                                className="w-full bg-white/5 border border-stroke rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-primary/50 transition-all text-text"
                                placeholder="name@company.com"
                                name="email"
                                value={email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-2 ml-1">
                            <label className="block text-sm font-semibold text-text-muted uppercase tracking-widest text-[10px]">Password</label>
                            <Link to="/forgot-password" size="sm" className="text-[10px] text-primary hover:underline uppercase tracking-widest font-bold">Forgot?</Link>
                        </div>
                        <div className="relative group">
                            <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="password"
                                required
                                className="w-full bg-white/5 border border-stroke rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-primary/50 transition-all text-text"
                                placeholder="••••••••"
                                name="password"
                                value={password}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 group transition-all"
                    >
                        {loading ? (
                            <Loader2 size={24} className="animate-spin" />
                        ) : (
                            <>Sign In <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" /></>
                        )}
                    </button>
                </form>

                <div className="relative my-10">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-stroke"></div></div>
                    <div className="relative flex justify-center text-xs uppercase"><span className="bg-surface px-4 text-text-muted font-bold tracking-widest">Or continue with</span></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => handleSocialLogin('Google')}
                        className="flex items-center justify-center gap-3 glass py-3 rounded-xl border border-stroke hover:border-primary/50 transition-all group hover:bg-white/5"
                    >
                        <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                            <path fill="#EA4335" d="M12 5.04c1.9 0 3.53.66 4.88 1.91l3.6-3.6C18.23 1.34 15.33 0 12 0 7.31 0 3.25 2.67 1.25 6.61l4.13 3.21c.98-2.91 3.7-5.04 6.62-5.04z" />
                            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.02 3.46-5 3.46-8.73z" />
                            <path fill="#FBBC05" d="M5.38 14.18c-.24-.71-.38-1.46-.38-2.25s.14-1.54.38-2.25L1.25 6.61C.45 8.22 0 10.05 0 12s.45 3.78 1.25 5.39l4.13-3.21z" />
                            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.76-2.91c-1.08.72-2.45 1.16-4.17 1.16-3.26 0-6.02-2.2-7.01-5.17l-4.13 3.21C3.25 21.33 7.31 24 12 24z" />
                        </svg>
                        <span className="text-sm font-bold text-text">Google</span>
                    </button>
                    <button
                        onClick={() => handleSocialLogin('GitHub')}
                        className="flex items-center justify-center gap-3 glass py-3 rounded-xl border border-stroke hover:border-primary/50 transition-all group hover:bg-white/5"
                    >
                        <Github size={20} className="group-hover:scale-110 transition-transform text-text" />
                        <span className="text-sm font-bold text-text">GitHub</span>
                    </button>
                </div>

                <p className="mt-10 text-center text-text-muted text-sm font-medium">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-primary font-bold hover:underline ml-1">Create Account</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
