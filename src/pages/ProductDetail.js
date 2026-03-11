import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { Check, Star, Truck, ShieldCheck, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BASE_URL, API_URL } from '../config';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();
    
    // UI State
    const [mainImage, setMainImage] = useState('');
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('description');
    const [addedToCartMessage, setAddedToCartMessage] = useState(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/products/${id}`);
                setProduct(data);
                if (data.images && data.images.length > 0) {
                    setMainImage(data.images[0]);
                }
                setLoading(false);
            } catch (error) {
                console.error("Failed to fetch product details", error);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center py-40 min-h-screen bg-secondary">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary"></div>
        </div>
    );

    if (!product) return <div className="text-center py-20 min-h-screen bg-secondary">Product not found.</div>;

    const currentPrice = selectedVariant?.priceAdjustment 
        ? (product.salePrice || product.basePrice || product.price) + selectedVariant.priceAdjustment
        : (product.salePrice || product.basePrice || product.price);

    const handleAddToCart = () => {
        if (product.variants && product.variants.length > 0 && !selectedVariant) {
            alert('Please select a configuration first.');
            return;
        }
        addToCart(product, selectedVariant, quantity);
        setAddedToCartMessage(true);
        setTimeout(() => setAddedToCartMessage(false), 3000);
    };

    return (
        <div className="bg-secondary min-h-screen pb-20">
            {/* Breadcrumb */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Link to="/" className="hover:text-primary">Home</Link>
                    <ChevronRight className="w-4 h-4" />
                    <Link to="/products" className="hover:text-primary">Shop</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-textDark truncate">{product.title}</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-12">
                
                {/* Image Gallery */}
                <div className="lg:w-1/2 flex flex-col md:flex-row gap-4">
                    {/* Thumbnails */}
                    <div className="flex flex-row md:flex-col gap-4 overflow-x-auto md:w-24 flex-shrink-0">
                        {product.images?.map((img, idx) => (
                            <div 
                                key={idx} 
                                onClick={() => setMainImage(img)}
                                className={`w-20 h-20 md:w-24 md:h-24 bg-white border-2 cursor-pointer rounded-md overflow-hidden flex-shrink-0 ${mainImage === img ? 'border-primary' : 'border-transparent hover:border-gray-300'}`}
                            >
                                <img src={`${BASE_URL}${img}`} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                    {/* Main Image */}
                    <div className="flex-1 bg-white border border-gray-100 rounded-lg overflow-hidden relative">
                        {product.labels && product.labels.map((label, idx) => (
                            <span key={idx} className={`absolute top-4 left-4 z-10 px-3 py-1 text-sm font-bold text-white uppercase tracking-wider ${label.toLowerCase() === 'sale' ? 'bg-badgeRed' : 'bg-badgeGreen'}`}>
                                {label}
                            </span>
                        ))}
                        <img 
                            src={`${BASE_URL}${mainImage}`} 
                            alt={product.title} 
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>

                {/* Product Info Setup */}
                <div className="lg:w-1/2">
                    <h2 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">{product.brand || 'Generic'}</h2>
                    <h1 className="text-4xl font-bold text-textDark mb-4">{product.title}</h1>
                    
                    {/* Reviews snippet */}
                    <div className="flex items-center gap-2 mb-6">
                        <div className="flex text-yellow-400">
                            {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                        </div>
                        <span className="text-sm text-gray-500">({product.numReviews} Reviews)</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-4 mb-8">
                        {(product.salePrice && !selectedVariant) ? (
                            <>
                                <span className="text-2xl text-gray-400 line-through">${product.basePrice}</span>
                                <span className="text-4xl font-bold text-badgeRed">${product.salePrice}</span>
                            </>
                        ) : (
                            <span className="text-4xl font-bold text-textDark">${currentPrice.toFixed(2)}</span>
                        )}
                    </div>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                        {product.description}
                    </p>

                    <hr className="mb-8 border-gray-200" />

                    {/* Variants */}
                    {product.variants && product.variants.length > 0 && (
                        <div className="mb-8">
                            <h3 className="text-sm font-bold text-textDark uppercase tracking-widest mb-4">Select Configuration</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {product.variants.map((variant, idx) => (
                                    <button 
                                        key={idx}
                                        onClick={() => setSelectedVariant(variant)}
                                        className={`py-3 px-4 border-2 rounded text-sm font-bold transition-all ${
                                            selectedVariant === variant 
                                            ? 'border-primary bg-primary bg-opacity-5 text-primary' 
                                            : 'border-gray-200 text-gray-600 hover:border-primary cursor-pointer'
                                        }`}
                                    >
                                        <div className="uppercase tracking-wider">{variant.size}</div>
                                        {variant.color && <div className="text-xs text-gray-400 mt-1">{variant.color}</div>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quantity & Add to Cart */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <div className="flex items-center border-2 border-gray-200 rounded h-14 w-32 bg-white">
                            <button className="px-4 text-xl font-bold text-gray-500 hover:text-primary transition-colors" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                            <span className="flex-1 text-center font-bold text-lg">{quantity}</span>
                            <button className="px-4 text-xl font-bold text-gray-500 hover:text-primary transition-colors" onClick={() => setQuantity(q => q + 1)}>+</button>
                        </div>
                        <button 
                            onClick={handleAddToCart}
                            className="flex-1 bg-primary text-white h-14 rounded font-bold uppercase tracking-widest hover:bg-opacity-90 transition-all shadow-lg flex items-center justify-center gap-2"
                        >
                            {addedToCartMessage ? (
                                <><Check className="w-5 h-5" /> Added to Cart</>
                            ) : (
                                "Add to Cart"
                            )}
                        </button>
                    </div>

                    {/* Value Props */}
                    <div className="space-y-4 py-6 border-y border-gray-200 mt-8">
                         <div className="flex items-center gap-4 text-sm font-semibold text-textDark">
                             <Check className="w-5 h-5 text-green-500" /> In stock and ready to ship
                         </div>
                         <div className="flex items-center gap-4 text-sm font-semibold text-textDark">
                             <Truck className="w-5 h-5 text-blue-500" /> Free Shipping on orders over $100
                         </div>
                         <div className="flex items-center gap-4 text-sm font-semibold text-textDark">
                             <ShieldCheck className="w-5 h-5 text-purple-500" /> Genuine Hydro Fishing Tackles guarantee
                         </div>
                    </div>
                </div>
            </div>

            {/* Tabs for Details & Specs */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex border-b border-gray-300 gap-8 mb-8">
                    <button 
                        className={`pb-4 text-sm font-bold uppercase tracking-widest ${activeTab === 'description' ? 'border-b-4 border-primary text-primary' : 'text-gray-400 hover:text-textDark'}`}
                        onClick={() => setActiveTab('description')}
                    >
                        Description
                    </button>
                    <button 
                        className={`pb-4 text-sm font-bold uppercase tracking-widest ${activeTab === 'specifications' ? 'border-b-4 border-primary text-primary' : 'text-gray-400 hover:text-textDark'}`}
                        onClick={() => setActiveTab('specifications')}
                    >
                        Specifications
                    </button>
                </div>
                
                <div className="bg-white p-8 md:p-12 rounded-lg shadow-sm border border-gray-100">
                    {activeTab === 'description' ? (
                        <div className="prose max-w-none text-gray-600 leading-relaxed">
                            <p>{product.description}</p>
                            <p className="mt-4">Built with uncompromising durability and performance in mind, this gear acts as an extension of the angler. Advanced materials coupled with Hydro's proprietary technology ensure that you only ever have to worry about the fish, not the equipment.</p>
                        </div>
                    ) : (
                        <div>
                           {(!product.specifications || Object.keys(product.specifications).length === 0) ? (
                               <p className="text-gray-500 italic">No technical specifications available for this product.</p>
                           ) : (
                               <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                   {Object.entries(product.specifications).map(([key, value], idx) => (
                                       <div key={idx} className="flex justify-between py-3 border-b border-gray-100">
                                            <span className="font-bold text-textDark">{key}</span>
                                            <span className="text-gray-600 text-right">{value}</span>
                                       </div>
                                   ))}
                               </div>
                           )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
