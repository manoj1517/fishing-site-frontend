import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight, Package, Clock, Truck, CheckCircle, XCircle } from 'lucide-react';
import { BASE_URL, API_URL } from '../config';

const MyOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                // For now, we fetch all orders. In a real app with auth, 
                // we'd fetch only the logged-in user's orders.
                const { data } = await axios.get(`${API_URL}/orders`);
                setOrders(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching orders:', error);
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Pending': return <Clock className="w-5 h-5 text-orange-500" />;
            case 'Processing': return <Package className="w-5 h-5 text-blue-500" />;
            case 'Shipped': return <Truck className="w-5 h-5 text-purple-500" />;
            case 'Delivered': return <CheckCircle className="w-5 h-5 text-green-500" />;
            case 'Cancelled': return <XCircle className="w-5 h-5 text-red-500" />;
            default: return null;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'bg-orange-50 text-orange-700 border-orange-100';
            case 'Processing': return 'bg-blue-50 text-blue-700 border-blue-100';
            case 'Shipped': return 'bg-purple-50 text-purple-700 border-purple-100';
            case 'Delivered': return 'bg-green-50 text-green-700 border-green-100';
            case 'Cancelled': return 'bg-red-50 text-red-700 border-red-100';
            default: return 'bg-gray-50 text-gray-700 border-gray-100';
        }
    };

    return (
        <div className="bg-secondary min-h-screen pb-20">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-textDark">My Orders</span>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex items-center gap-4 mb-10">
                    <div className="bg-primary p-3 rounded-xl shadow-lg">
                        <ShoppingBag className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-textDark tracking-tight">My Orders</h1>
                        <p className="text-gray-500 mt-1">Track and manage your recent purchases</p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-24 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                        <p className="text-gray-500 font-medium">Loading your orders...</p>
                    </div>
                ) : orders.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
                        <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag className="w-10 h-10 text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold text-textDark mb-2">No orders found</h3>
                        <p className="text-gray-500 mb-8 max-w-sm mx-auto">Looks like you haven't placed any orders yet. Start shopping to see your orders here!</p>
                        <Link to="/products" className="inline-block bg-primary text-white px-10 py-4 rounded-lg font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg">
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                                <div className="p-6 md:p-8 bg-gray-50/50 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-center gap-6">
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order Date</p>
                                            <p className="text-sm font-bold text-textDark">{new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                        </div>
                                        <div className="h-8 w-px bg-gray-200 hidden md:block"></div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Amount</p>
                                            <p className="text-sm font-bold text-textDark">${order.totalAmount.toFixed(2)}</p>
                                        </div>
                                        <div className="h-8 w-px bg-gray-200 hidden md:block"></div>
                                        <div>
                                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Order ID</p>
                                            <p className="text-sm font-mono text-gray-400">#{order._id.slice(-8).toUpperCase()}</p>
                                        </div>
                                    </div>
                                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${getStatusColor(order.status)}`}>
                                        {getStatusIcon(order.status)}
                                        {order.status}
                                    </div>
                                </div>
                                <div className="p-6 md:p-8">
                                    <div className="space-y-6">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="flex gap-6">
                                                <div className="w-20 h-20 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                                                    <img 
                                                        src={item.product?.images?.[0] ? `${BASE_URL}${item.product.images[0]}` : 'https://placehold.co/100x100?text=Product'} 
                                                        alt={item.product?.title || 'Product'} 
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-bold text-textDark mb-1">{item.product?.title || 'Unknown Product'}</h4>
                                                    <div className="flex items-center gap-3 text-sm text-gray-500">
                                                        <span>Qty: {item.quantity}</span>
                                                        <span>•</span>
                                                        <span>${item.priceAtPurchase?.toFixed(2) || (item.product?.salePrice || item.product?.basePrice || 0).toFixed(2)} each</span>
                                                    </div>
                                                </div>
                                                <div className="text-right hidden sm:block">
                                                    <p className="font-bold text-textDark">${((item.priceAtPurchase || (item.product?.salePrice || item.product?.basePrice || 0)) * item.quantity).toFixed(2)}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-8 pt-8 border-t border-gray-100 flex justify-end">
                                        <Link 
                                            to={`/product/${order.items[0].product?._id}`}
                                            className="text-sm font-bold text-primary hover:underline flex items-center gap-1"
                                        >
                                            View Product Again <ChevronRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrders;
