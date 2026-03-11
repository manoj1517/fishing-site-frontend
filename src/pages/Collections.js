import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { BASE_URL, API_URL } from '../config';

const Collections = () => {
    const [collections, setCollections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCollections = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/categories?type=collection`);
                setCollections(data);
                setLoading(false);
            } catch (error) {
                console.error("Failed to load collections", error);
                setLoading(false);
            }
        };
        fetchCollections();
    }, []);

    return (
        <div className="bg-secondary min-h-screen pb-20">
            {/* Page Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    <nav className="text-xs text-gray-400 uppercase tracking-widest mb-4">
                        <Link to="/" className="hover:text-primary">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-textDark font-bold">Collections</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-widest uppercase text-textDark">
                        All Collections
                    </h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 w-full">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : collections.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 bg-white shadow rounded-lg">No collections currently available.</div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                )}
            </div>
        </div>
    );
};

export default Collections;
