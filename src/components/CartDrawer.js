import React from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BASE_URL } from '../config';

const CartDrawer = ({ isOpen, onClose }) => {
    const { cart, removeFromCart, updateQuantity, cartTotalPrice, cartTotalItems } = useCart();

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
                    onClick={onClose}
                />
            )}

            {/* Slider Drawer */}
            <div 
                className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-secondary">
                    <h2 className="text-xl font-bold text-textDark tracking-widest uppercase">
                        Your Cart ({cartTotalItems})
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-primary transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Cart Items Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                            <ShoppingCart className="w-16 h-16 text-gray-300" />
                            <p>Your cart is currently empty.</p>
                            <button 
                                onClick={onClose}
                                className="text-primary font-bold uppercase tracking-widest text-sm hover:underline"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        cart.map((item, index) => {
                            const price = item.variant?.priceAdjustment 
                                ? (item.product.salePrice || item.product.basePrice || item.product.price) + item.variant.priceAdjustment
                                : (item.product.salePrice || item.product.basePrice || item.product.price);
                            
                            return (
                                <div key={index} className="flex gap-4 border-b border-gray-100 pb-6">
                                    {/* Image */}
                                    <div className="w-24 h-24 bg-gray-50 rounded overflow-hidden flex-shrink-0 border border-gray-200">
                                        <img 
                                            src={item.product.images && item.product.images.length > 0 ? `${BASE_URL}${item.product.images[0]}` : 'https://placehold.co/100x100?text=No+Img'} 
                                            alt={item.product.title} 
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    
                                    {/* Details */}
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-bold text-textDark leading-tight mb-1">{item.product.title}</h3>
                                                {item.variant && (
                                                    <p className="text-xs text-gray-500 uppercase tracking-wider">
                                                        {item.variant.size} {item.variant.color && `/ ${item.variant.color}`}
                                                    </p>
                                                )}
                                            </div>
                                            <button 
                                                onClick={() => removeFromCart(index)}
                                                className="text-gray-400 hover:text-red-500 transition-colors pl-2"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                        
                                        <div className="flex justify-between items-end mt-4">
                                            {/* Quantity Selector */}
                                            <div className="flex items-center border border-gray-300 rounded overflow-hidden h-8 w-24">
                                                <button 
                                                    onClick={() => updateQuantity(index, item.quantity - 1)}
                                                    className="px-2 text-gray-500 hover:text-primary transition-colors bg-gray-50 h-full border-r border-gray-300"
                                                >
                                                    -
                                                </button>
                                                <span className="flex-1 text-center font-semibold text-sm h-full flex items-center justify-center">
                                                    {item.quantity}
                                                </span>
                                                <button 
                                                    onClick={() => updateQuantity(index, item.quantity + 1)}
                                                    className="px-2 text-gray-500 hover:text-primary transition-colors bg-gray-50 h-full border-l border-gray-300"
                                                >
                                                    +
                                                </button>
                                            </div>
                                            
                                            <span className="font-bold text-textDark">
                                                ${(price * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Footer / Checkout */}
                {cart.length > 0 && (
                    <div className="p-6 bg-secondary border-t border-gray-200">
                        <div className="flex justify-between items-center mb-6 text-lg font-bold text-textDark uppercase tracking-widest">
                            <span>Subtotal</span>
                            <span>${cartTotalPrice.toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-gray-500 mb-6 text-center">Shipping & taxes calculated at checkout.</p>
                        <Link 
                            to="/checkout"
                            onClick={onClose}
                            className="w-full bg-primary text-white h-14 rounded font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg flex items-center justify-center"
                        >
                            Checkout
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartDrawer;
