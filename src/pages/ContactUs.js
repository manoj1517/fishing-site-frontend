import React, { useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { API_URL } from '../config';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const { name, email, subject, message } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            await axios.post(`${API_URL}/contacts`, formData);
            setStatus({ type: 'success', message: 'Thank you for reaching out! We will get back to you soon.' });
            setFormData({ name: '', email: '', subject: '', message: '' });
        } catch (error) {
            setStatus({ 
                type: 'error', 
                message: error.response?.data?.message || 'Something went wrong. Please try again later.' 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-secondary min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto mt-20">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-primary tracking-tight sm:text-5xl uppercase italic italic-bold">Contact Us</h1>
                    <p className="mt-4 text-xl text-gray-500 max-w-2xl mx-auto font-light">
                        Have a question about our gear? We are here to help you get ready for your next adventure.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
                    {/* Contact Information */}
                    <div className="bg-primary p-10 text-white flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-8 uppercase tracking-widest text-secondary">Get in Touch</h2>
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <div className="bg-white/10 p-3 rounded-full">
                                        <Mail className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-300 uppercase tracking-widest">Email</p>
                                        <p className="font-semibold">support@hydrofishingtackles.com</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="bg-white/10 p-3 rounded-full">
                                        <Phone className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-300 uppercase tracking-widest">Phone</p>
                                        <p className="font-semibold">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <div className="bg-white/10 p-3 rounded-full">
                                        <MapPin className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-300 uppercase tracking-widest">Address</p>
                                        <p className="font-semibold">123 Fishing Lane, Adventure City, AC 12345</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12">
                            <h3 className="text-lg font-bold mb-4 uppercase tracking-widest text-secondary">Follow Us</h3>
                            <div className="flex space-x-4">
                                {/* Social placeholders if needed */}
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer text-secondary">FB</div>
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer text-secondary">IG</div>
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer text-secondary">YT</div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="p-10">
                        {status.message && (
                            <div className={`mb-6 p-4 rounded-lg flex items-center ${status.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                                {status.message}
                            </div>
                        )}

                        <form onSubmit={onSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Name</label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        value={name}
                                        onChange={onChange}
                                        required
                                        placeholder="Your Name"
                                        className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors bg-transparent placeholder-gray-300 font-bold"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        value={email}
                                        onChange={onChange}
                                        required
                                        placeholder="your@email.com"
                                        className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors bg-transparent placeholder-gray-300 font-bold"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Subject</label>
                                <input 
                                    type="text" 
                                    name="subject"
                                    value={subject}
                                    onChange={onChange}
                                    required
                                    placeholder="How can we help?"
                                    className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-primary transition-colors bg-transparent placeholder-gray-300 font-bold"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Your Message</label>
                                <textarea 
                                    name="message"
                                    value={message}
                                    onChange={onChange}
                                    required
                                    rows="4"
                                    placeholder="Tell us what's on your mind..."
                                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-primary transition-colors bg-white placeholder-gray-300 font-medium h-48"
                                />
                            </div>

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full bg-primary text-white py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-primary-dark transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                            >
                                {loading ? (
                                    <span>Sending...</span>
                                ) : (
                                    <>
                                        <span>Send Message</span>
                                        <Send className="w-5 h-5" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
