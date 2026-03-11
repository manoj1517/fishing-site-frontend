import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Mock registration successful - in real app, call API
        login({ email: formData.email, name: formData.name });
        alert("Account created successfully!");
        navigate('/'); // Redirect to home
    };

    return (
        <div className="bg-secondary min-h-screen pb-20">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <ChevronRight className="w-4 h-4" />
                    <Link to="/login" className="hover:text-primary">Login</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-textDark">Create Account</span>
                </div>
            </div>

            <div className="flex justify-center mt-12 px-4">
                <div className="bg-white p-10 rounded-lg shadow-xl max-w-md w-full border border-gray-100">
                    <div className="flex justify-center mb-6">
                        <div className="bg-primary/10 p-4 rounded-full">
                            <UserPlus className="w-10 h-10 text-primary" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-textDark text-center mb-2 tracking-widest uppercase">Register</h1>
                    <p className="text-center text-gray-500 mb-8 text-sm">Join the Hydro Fishing Tackles community.</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest">Full Name</label>
                            <input 
                                type="text" 
                                name="name"
                                required 
                                value={formData.name} 
                                onChange={handleChange} 
                                className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                                placeholder="John Doe"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest">Email Address</label>
                            <input 
                                type="email" 
                                name="email"
                                required 
                                value={formData.email} 
                                onChange={handleChange} 
                                className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                                placeholder="name@example.com"
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest">Password</label>
                            <input 
                                type="password" 
                                name="password"
                                required 
                                value={formData.password} 
                                onChange={handleChange} 
                                className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                                placeholder="••••••••"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-widest">Confirm Password</label>
                            <input 
                                type="password" 
                                name="confirmPassword"
                                required 
                                value={formData.confirmPassword} 
                                onChange={handleChange} 
                                className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" 
                                placeholder="••••••••"
                            />
                        </div>
                        
                        <button type="submit" className="w-full bg-primary text-white h-12 rounded font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg mt-4">
                            Create Account
                        </button>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                        <p className="text-gray-500 text-sm">Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
