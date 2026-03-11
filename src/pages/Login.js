import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    
    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock login successful
        login({ email, name: email.split('@')[0] });
        alert("Logged in successfully!");
        navigate(-1); // Go back to where they came from
    };

    return (
        <div className="bg-secondary min-h-screen pb-20">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-textDark">Account Login</span>
                </div>
            </div>

            <div className="flex justify-center mt-16 px-4">
                <div className="bg-white p-10 rounded-lg shadow-xl max-w-md w-full border border-gray-100">
                    <h1 className="text-3xl font-bold text-textDark text-center mb-2 tracking-widest uppercase">Login</h1>
                    <p className="text-center text-gray-500 mb-8 text-sm">Welcome back to Hydro Fishing Tackles.</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest">Email Address</label>
                            <input 
                                type="email" 
                                required 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                                placeholder="name@example.com"
                            />
                        </div>
                        
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-bold text-gray-700 uppercase tracking-widest">Password</label>
                                <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                            </div>
                            <input 
                                type="password" 
                                required 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                                placeholder="••••••••"
                            />
                        </div>
                        
                        <button type="submit" className="w-full bg-primary text-white h-12 rounded font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg mt-4">
                            Sign In
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                        <p className="text-gray-500 text-sm mb-4">Don't have an account?</p>
                        <Link to="/register" className="w-full bg-white text-textDark border border-gray-300 h-12 rounded font-bold uppercase tracking-widest hover:bg-gray-50 transition-all flex items-center justify-center">
                            Create Account
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
