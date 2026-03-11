import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { BASE_URL, API_URL } from '../config';



const ProductCard = ({ product }) => (
    <Link to={`/product/${product._id}`} className="w-64 flex-shrink-0 snap-start bg-white p-4 group cursor-pointer border border-gray-100 hover:shadow-xl transition-shadow duration-300 block">
        <div className="relative h-64 mb-4 overflow-hidden">
            {product.labels && product.labels.map((label, idx) => (
                <span key={idx} className={`absolute top-2 left-2 z-10 px-2 py-1 text-xs font-bold text-white uppercase tracking-wider ${label.toLowerCase() === 'sale' ? 'bg-badgeRed' : 'bg-badgeGreen'}`}>
                    {label}
                </span>
            ))}
            <img 
                src={product.images && product.images.length > 0 ? `${BASE_URL}${product.images[0]}` : 'https://placehold.co/400x400?text=No+Image'} 
                alt={product.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
        </div>
        <div className="text-center">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-widest block mb-1">{product.brandCategory?.name || product.brand || 'Generic'}</span>
            <h3 className="text-md font-semibold text-textDark mb-2 truncate">{product.title}</h3>
            <div className="flex justify-center items-center gap-2">
                {product.salePrice ? (
                    <>
                        <span className="text-sm text-gray-400 line-through">${product.basePrice}</span>
                        <span className="text-lg font-bold text-badgeRed">${product.salePrice}</span>
                    </>
                ) : (
                    <span className="text-lg font-bold text-textDark">${product.basePrice || product.price}</span>
                )}
            </div>
            <button className="w-full mt-4 bg-primary text-white py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-bold tracking-widest uppercase text-sm">
                Choose Options
            </button>
        </div>
    </Link>
);

const Home = () => {
    const [products, setProducts] = useState([]);
    const [brands, setBrands] = useState([]);
    const [collections, setCollections] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data: productsData } = await axios.get(`${API_URL}/products`);
                setProducts(productsData.slice(0, 10)); // Limit to Top 10 New Arrivals

                const { data: brandsData } = await axios.get(`${API_URL}/categories?type=brand`);
                setBrands(brandsData.slice(0, 10)); // Top 10 Featured Brands
                
                const { data: collectionsData } = await axios.get(`${API_URL}/categories?type=collection`);
                setCollections(collectionsData.slice(0, 3)); // Top 3 Featured Collections

            } catch (error) {
                console.error("Failed to load homepage data", error);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-secondary">
            {/* Hero Banner Section */}
            <div className="relative h-[80vh] w-full bg-black overflow-hidden group">
                <img 
                    src="/hero-banner.png" 
                    alt="Fishing Hero" 
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[10s]"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                    <span className="text-white text-sm md:text-md font-bold uppercase tracking-[0.3em] mb-4">Gear Up For The Season</span>
                    <h1 className="text-white text-5xl md:text-7xl font-bold mb-8 drop-shadow-lg uppercase">HYDRO FISHING TACKLES</h1>
                    <Link to="/category/fishing" className="bg-white text-primary px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-primary hover:text-white transition-colors duration-300">
                        Shop Collection
                    </Link>
                </div>
            </div>

            {/* Top Brands Navigation */}
            <div className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-center text-2xl font-bold text-textDark mb-10 tracking-widest uppercase">Top Brands</h2>
                    <div className="flex mt-8 justify-center gap-4 md:gap-8 flex-wrap">
                        {brands.length > 0 ? brands.map((brand) => (
                            <Link key={brand._id} to={`/products?brand=${brand._id}`} className="flex flex-col items-center group cursor-pointer w-[120px] md:w-[150px]">
                                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-4 border-4 border-transparent group-hover:border-primary transition-all duration-300 shadow-md bg-white flex items-center justify-center p-2">
                                     {brand.iconImage ? (
                                         <img src={`${BASE_URL}${brand.iconImage}`} alt={brand.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                     ) : (
                                        <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold text-3xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                            {brand.name.charAt(0)}
                                        </div>
                                     )}
                                </div>
                                <span className="text-sm font-bold uppercase tracking-wider text-textDark group-hover:text-primary transition-colors text-center">{brand.name}</span>
                            </Link>
                        )) : (
                             <div className="text-gray-500 text-sm">No brands available to display.</div>
                        )}
                    </div>
                </div>
            </div>

            {/* New Arrivals Product Slider */}
            <div className="py-16 bg-secondary">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-8 border-b pb-4">
                        <h2 className="text-2xl font-bold text-textDark tracking-widest uppercase">New Arrivals</h2>
                        <Link to="/products" className="text-sm font-bold text-primary tracking-widest uppercase hover:underline">View All</Link>
                    </div>
                    
                    <div className="flex overflow-x-auto space-x-6 pb-8 snap-x snap-mandatory hide-scrollbar">
                        {products.length === 0 ? (
                            <div className="w-full text-center text-gray-500 py-10">No products available at the moment.</div>
                        ) : (
                            products.map(product => (
                                <ProductCard key={product._id} product={product} />
                            ))
                        )}
                    </div>
                </div>
            </div>


            {/* Featured Collections Section */}
            {collections.length > 0 && (
                <div className="py-16 bg-white border-t border-gray-100">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-end mb-10 border-b pb-4">
                            <h2 className="text-2xl font-bold text-textDark tracking-widest uppercase">Featured Collections</h2>
                            <Link to="/collections" className="text-sm font-bold text-primary tracking-widest uppercase hover:underline">View All</Link>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {collections.map((collection) => (
                                <Link 
                                    key={collection._id} 
                                    to={`/products?collection=${collection._id}`}
                                    className="group relative h-80 overflow-hidden bg-black rounded-lg shadow-md hover:shadow-2xl transition-shadow duration-300 block"
                                >
                                    <img 
                                        src={collection.iconImage ? `${BASE_URL}${collection.iconImage}` : 'https://images.unsplash.com/photo-1596489397633-e51f08e4dffa?auto=format&fit=crop&q=80'} 
                                        alt={collection.name} 
                                        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-50 transition-all duration-700"
                                    />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                                        <h3 className="text-3xl font-bold tracking-widest uppercase text-white drop-shadow-lg mb-4">{collection.name}</h3>
                                        <span className="text-white text-sm font-bold tracking-[0.2em] border-b-2 border-transparent group-hover:border-primary transition-all duration-300 uppercase">
                                            Shop Collection
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Featured Brands Section */}
            {brands.length > 0 && (
                <div className="py-16 bg-secondary">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-end mb-10 border-b pb-4">
                            <h2 className="text-2xl font-bold text-textDark tracking-widest uppercase border-gray-300">Featured Brands</h2>
                            <Link to="/brands" className="text-sm font-bold text-primary tracking-widest uppercase hover:underline">View All</Link>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                            {brands.map((brand) => (
                                <Link 
                                    key={brand._id} 
                                    to={`/products?brand=${brand._id}`}
                                    className="bg-white border hover:border-primary shadow-sm hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center justify-center text-center group rounded-md"
                                >
                                    <div className="w-16 h-16 md:w-20 md:h-20 mb-4 flex items-center justify-center overflow-hidden">
                                         {brand.iconImage ? (
                                             <img src={`${BASE_URL}${brand.iconImage}`} alt={brand.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                                         ) : (
                                            <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold text-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                                {brand.name.charAt(0)}
                                            </div>
                                         )}
                                    </div>
                                    <h3 className="text-sm font-bold text-textDark tracking-wider uppercase group-hover:text-primary transition-colors">{brand.name}</h3>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;
