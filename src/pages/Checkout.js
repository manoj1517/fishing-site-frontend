import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Check } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { BASE_URL, API_URL } from '../config';

const Checkout = () => {
    const { cart, cartTotalPrice, cartTotalItems, clearCart } = useCart();
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login');
        }
    }, [isAuthenticated, navigate]);

    // Basic form state
    const [formData, setFormData] = useState({
        email: '',
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        postalCode: '',
        cardNumber: '',
        expiry: '',
        cvc: ''
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCheckoutSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            // Format order data for backend
            const orderData = {
                customer: {
                    email: formData.email,
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    address: formData.address,
                    city: formData.city,
                    postalCode: formData.postalCode
                },
                items: cart.map(item => ({
                    product: item.product._id,
                    variant: item.variant || null,
                    quantity: item.quantity,
                    priceAtPurchase: item.variant?.priceAdjustment 
                        ? (item.product.salePrice || item.product.basePrice || item.product.price) + item.variant.priceAdjustment
                        : (item.product.salePrice || item.product.basePrice || item.product.price)
                })),
                totalAmount: cartTotalPrice,
                paymentMethod: 'Credit Card' // Mocking payment for now
            };

            const config = {
                headers: {
                    'Content-Type': 'application/json'
                }
            };

            await axios.post(`${API_URL}/orders`, orderData, config);
            
            clearCart();
            setIsSubmitting(false);
            setOrderSuccess(true);
            window.scrollTo(0, 0);

        } catch (error) {
            console.error('Checkout error:', error);
            alert('There was an issue processing your order. Please try again.');
            setIsSubmitting(false);
        }
    };

    if (orderSuccess) {
        return (
            <div className="bg-secondary min-h-screen flex items-center justify-center p-4 pb-20">
                <div className="bg-white p-12 rounded-lg shadow-xl max-w-lg w-full text-center border border-gray-100">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="w-10 h-10 text-green-500" />
                    </div>
                    <h1 className="text-3xl font-bold text-textDark mb-4">Order Confirmed!</h1>
                    <p className="text-gray-600 mb-8 leading-relaxed">
                        Thank you for your purchase. Your premium Hydro Fishing Tackles gear is being prepared for shipment. You will receive an email confirmation shortly.
                    </p>
                    <Link 
                        to="/" 
                        className="inline-block bg-primary text-white px-8 py-3 rounded font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg"
                    >
                        Return to Store
                    </Link>
                </div>
            </div>
        );
    }

    if (cart.length === 0) {
        return (
            <div className="bg-secondary min-h-screen flex flex-col items-center justify-center p-4">
                <h2 className="text-2xl font-bold text-textDark mb-4">Your cart is empty</h2>
                <button onClick={() => navigate('/products')} className="bg-primary text-white px-6 py-3 rounded font-bold uppercase tracking-widest text-sm hover:bg-opacity-90">
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="bg-secondary min-h-screen pb-20">
             <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Link to="/products" className="hover:text-primary">Cart</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-textDark">Checkout</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
                
                {/* Left Side - Forms */}
                <div className="lg:w-2/3">
                    <form onSubmit={handleCheckoutSubmit}>
                        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
                            <h2 className="text-xl font-bold text-textDark uppercase tracking-widest mb-6">Contact Information</h2>
                            <div className="mb-4">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                                <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 mb-8">
                            <h2 className="text-xl font-bold text-textDark uppercase tracking-widest mb-6">Shipping Address</h2>
                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                                    <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                                    <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Address</label>
                                <input required type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">City</label>
                                    <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Postal Code</label>
                                    <input required type="text" name="postalCode" value={formData.postalCode} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
                                </div>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100">
                            <div className="flex items-center gap-2 mb-6 text-xl font-bold text-textDark uppercase tracking-widest">
                                <h2>Payment Method</h2>
                                <ShieldCheck className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="mb-4">
                                <label className="block text-sm font-bold text-gray-700 mb-2">Card Number</label>
                                <input required type="text" placeholder="0000 0000 0000 0000" name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-mono" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Expiry Date</label>
                                    <input required type="text" placeholder="MM/YY" name="expiry" value={formData.expiry} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-mono" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">CVC</label>
                                    <input required type="text" placeholder="123" name="cvc" value={formData.cvc} onChange={handleInputChange} className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-mono" />
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className={`w-full mt-8 bg-primary text-white h-14 rounded font-bold uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-opacity-90'}`}
                            >
                                {isSubmitting ? 'Processing...' : `Pay $${cartTotalPrice.toFixed(2)}`}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right Side - Order Summary Column */}
                <div className="lg:w-1/3">
                    <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 sticky top-24">
                        <h2 className="text-xl font-bold text-textDark uppercase tracking-widest mb-6">Order Summary</h2>
                        
                        <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
                             {cart.map((item, index) => {
                                 const price = item.variant?.priceAdjustment 
                                    ? (item.product.salePrice || item.product.basePrice || item.product.price) + item.variant.priceAdjustment
                                    : (item.product.salePrice || item.product.basePrice || item.product.price);

                                 return (
                                     <div key={index} className="flex gap-4 items-center">
                                         <div className="w-16 h-16 bg-gray-50 border border-gray-200 rounded overflow-hidden flex-shrink-0 relative">
                                             <img 
                                                src={item.product.images && item.product.images.length > 0 ? `${BASE_URL}${item.product.images[0]}` : 'https://placehold.co/100x100?text=No+Img'} 
                                                alt={item.product.title} 
                                                className="w-full h-full object-cover"
                                             />
                                             <span className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold z-10">
                                                 {item.quantity}
                                             </span>
                                         </div>
                                         <div className="flex-1">
                                             <h4 className="font-bold text-textDark text-sm leading-tight truncate">{item.product.title}</h4>
                                             {item.variant && <span className="text-xs text-gray-500 block truncate">{item.variant.size} {item.variant.color && `/ ${item.variant.color}`}</span>}
                                         </div>
                                         <div className="font-bold text-textDark text-sm pl-2 block">
                                             ${(price * item.quantity).toFixed(2)}
                                         </div>
                                     </div>
                                 )
                             })}
                        </div>

                        <div className="border-t border-gray-100 py-4 space-y-2">
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Subtotal • {cartTotalItems} items</span>
                                <span>${cartTotalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600">
                                <span>Taxes</span>
                                <span>Calculated at next step</span>
                            </div>
                        </div>

                        <div className="border-t border-gray-200 pt-4 mt-2">
                            <div className="flex justify-between items-center font-bold text-textDark text-xl uppercase tracking-widest">
                                <span>Total</span>
                                <span>${cartTotalPrice.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Checkout;
