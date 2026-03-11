import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { BASE_URL, API_URL } from '../config';

const Brands = () => {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/categories?type=brand`);
                setBrands(data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to load brands", error);
                setLoading(false);
            }
        };
        fetchBrands();
    }, []);

    return (
        <div className="bg-secondary min-h-screen pb-20">
            {/* Page Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    <nav className="text-xs text-gray-400 uppercase tracking-widest mb-4">
                        <Link to="/" className="hover:text-primary">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-textDark font-bold">Brands</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-widest uppercase text-textDark">
                        Our Brands
                    </h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 w-full">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : brands.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 bg-white shadow rounded-lg">No brands currently available.</div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {brands.map((brand) => (
                            <Link 
                                key={brand._id} 
                                to={`/products?brand=${brand._id}`}
                                className="bg-white border hover:border-primary shadow-sm hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center justify-center text-center group rounded-md"
                            >
                                <div className="w-24 h-24 mb-4 flex items-center justify-center overflow-hidden">
                                     {brand.iconImage ? (
                                         <img src={`${BASE_URL}${brand.iconImage}`} alt={brand.name} className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300" />
                                     ) : (
                                        <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center text-gray-400 font-bold text-2xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                            {brand.name.charAt(0)}
                                        </div>
                                     )}
                                </div>
                                <h3 className="font-bold text-textDark tracking-wider uppercase group-hover:text-primary transition-colors">{brand.name}</h3>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Brands;
