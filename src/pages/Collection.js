import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useParams, useLocation } from 'react-router-dom';
import { Filter, ChevronDown, List, Grid } from 'lucide-react';
import { BASE_URL, API_URL } from '../config';

const ProductCard = ({ product }) => (
    <Link to={`/product/${product._id}`} className="group cursor-pointer border border-gray-100 bg-white p-4 hover:shadow-xl transition-shadow duration-300 block">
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

const Collection = () => {
    const { category } = useParams();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const searchParam = queryParams.get('search') || '';
    const brandParam = queryParams.get('brand') || '';
    const collectionParam = queryParams.get('collection') || '';

    // Sidebar Filters State
    const [priceRange, setPriceRange] = useState(1000);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [brandCategories, setBrandCategories] = useState([]);
    const [collectionCategories, setCollectionCategories] = useState([]);
    const [selectedCollections, setSelectedCollections] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Products
                const { data: productsData } = await axios.get(`${API_URL}/products`);
                setProducts(productsData);
                
                // Fetch Collections for Sidebar
                const { data: collectionsData } = await axios.get(`${API_URL}/categories?type=collection`);
                setCollectionCategories(collectionsData);

                // Fetch Brands for Sidebar
                const { data: brandsData } = await axios.get(`${API_URL}/categories?type=brand`);
                setBrandCategories(brandsData);
                
                // If the user clicked from the Brands page, auto-select it.
                if (brandParam) {
                    setSelectedBrands([brandParam]);
                }

                // If the user clicked from Collections page, auto-select it.
                if (collectionParam) {
                    setSelectedCollections([collectionParam]);
                }
                
                setLoading(false);
            } catch (error) {
                console.error("Failed to load products/brands", error);
                setLoading(false);
            }
        };
        fetchData();
    }, [category, brandParam, collectionParam]);

    // Unified filtering logic
    const filteredProducts = products.filter(p => {
        // Price Filter
        const pPrice = p.salePrice || p.basePrice || p.price;
        if (pPrice > priceRange) return false;
        
        // Brand Filter (Sidebar checkboxes)
        if (selectedBrands.length > 0) {
            const hasBrandRef = p.brandCategory && selectedBrands.includes(p.brandCategory._id);
            const hasBrandString = p.brand && selectedBrands.includes(p.brand);
            if (!hasBrandRef && !hasBrandString) return false;
        }

        // Collection Filter (Sidebar checkboxes)
        if (selectedCollections.length > 0) {
            if (!p.collectionCategory || !selectedCollections.includes(p.collectionCategory._id)) return false;
        }

        // --- URL Parameter Filtering ---
        
        // 1. Path Category Param (e.g. /category/rods)
        // Matches either collectionCategory slug or brandCategory slug
        if (category) {
            const categoryMatch = 
                (p.collectionCategory && p.collectionCategory.slug === category) || 
                (p.brandCategory && p.brandCategory.slug === category);
            
            // Fallback for cases where 'fishing' might be used as a general parent or if user clicks a top-level
            // If it doesn't match a specific slug, we could check name or just return false
            if (!categoryMatch && category !== 'fishing' && category !== 'all') {
                return false;
            }
        }

        // 2. Query Collection Param (already handled by selectedCollections if initialized, 
        // but we keep it for direct link compatibility if state hasn't updated yet or if we want OR logic)
        if (collectionParam && !selectedCollections.includes(collectionParam)) {
             if (!p.collectionCategory || p.collectionCategory._id !== collectionParam) return false;
        }

        // 3. Search Param
        if (searchParam && !p.title.toLowerCase().includes(searchParam.toLowerCase())) return false;
        
        return true;
    });

    const toggleBrand = (brandIdOrName) => {
        if (selectedBrands.includes(brandIdOrName)) {
            setSelectedBrands(selectedBrands.filter(b => b !== brandIdOrName));
        } else {
            setSelectedBrands([...selectedBrands, brandIdOrName]);
        }
    };

    const toggleCollection = (id) => {
        if (selectedCollections.includes(id)) {
            setSelectedCollections(selectedCollections.filter(c => c !== id));
        } else {
            setSelectedCollections([...selectedCollections, id]);
        }
    };

    return (
        <div className="bg-secondary min-h-screen pb-20">
            {/* Page Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    <nav className="text-xs text-gray-400 uppercase tracking-widest mb-4">
                        <Link to="/" className="hover:text-primary">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-textDark font-bold">{category ? category.replace('-', ' ') : 'All Products'}</span>
                    </nav>
                    <h1 className="text-4xl font-bold tracking-widest uppercase text-textDark">
                        {category ? category.replace('-', ' ') : 'Products'}
                    </h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex flex-col md:flex-row gap-8">
                
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className="flex items-center gap-2 mb-6 text-textDark font-bold uppercase tracking-widest border-b pb-4">
                        <Filter className="w-5 h-5" /> Filters
                    </div>

                    {/* Price Filter */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4 cursor-pointer text-sm font-bold uppercase tracking-widest text-textDark">
                            Price <ChevronDown className="w-4 h-4" />
                        </div>
                        <div className="px-2">
                            <input 
                                type="range" 
                                min="0" max="2000" 
                                value={priceRange} 
                                onChange={(e) => setPriceRange(Number(e.target.value))} 
                                className="w-full accent-primary"
                            />
                            <div className="flex justify-between text-sm mt-2 text-gray-500">
                                <span>$0</span>
                                <span>${priceRange}</span>
                            </div>
                        </div>
                    </div>

                    {/* Collection Filter */}
                    <div className="mb-8 border-t pt-6">
                        <div className="flex justify-between items-center mb-4 cursor-pointer text-sm font-bold uppercase tracking-widest text-textDark">
                            Collection <ChevronDown className="w-4 h-4" />
                        </div>
                        <div className="space-y-3 px-2">
                            {collectionCategories.map((col) => (
                                <label key={col._id} className="flex items-center gap-3 cursor-pointer text-sm text-gray-600 hover:text-primary transition-colors">
                                    <input 
                                        type="checkbox" 
                                        checked={selectedCollections.includes(col._id)}
                                        onChange={() => toggleCollection(col._id)}
                                        className="w-4 h-4 accent-primary rounded cursor-pointer" 
                                    />
                                    {col.name}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Brand Filter */}
                    <div className="mb-8 border-t pt-6">
                        <div className="flex justify-between items-center mb-4 cursor-pointer text-sm font-bold uppercase tracking-widest text-textDark">
                            Brand <ChevronDown className="w-4 h-4" />
                        </div>
                        <div className="space-y-3 px-2">
                            {brandCategories.map((brand) => (
                                <label key={brand._id} className="flex items-center gap-3 cursor-pointer text-sm text-gray-600 hover:text-primary transition-colors">
                                    <input 
                                        type="checkbox" 
                                        checked={selectedBrands.includes(brand._id)}
                                        onChange={() => toggleBrand(brand._id)}
                                        className="w-4 h-4 accent-primary rounded cursor-pointer" 
                                    />
                                    {brand.name}
                                </label>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Main Product Grid */}
                <div className="flex-1">
                    {/* Toolbar */}
                    <div className="flex justify-between items-center mb-8 bg-white p-4 items-center">
                        <span className="text-sm text-gray-500">{filteredProducts.length} items</span>
                        <div className="flex items-center gap-4">
                            <select className="text-sm border-0 bg-transparent text-textDark font-bold uppercase tracking-widest focus:ring-0 cursor-pointer">
                                <option>Sort: Date, new to old</option>
                                <option>Sort: Date, old to new</option>
                                <option>Sort: Price, low to high</option>
                                <option>Sort: Price, high to low</option>
                            </select>
                            <div className="flex gap-2 text-gray-400">
                                <List className="w-5 h-5 cursor-pointer hover:text-primary" />
                                <Grid className="w-5 h-5 text-primary cursor-pointer" />
                            </div>
                        </div>
                    </div>

                    {/* Grid */}
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <div className="text-center py-20 text-gray-500 bg-white">No products match your filters.</div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredProducts.map(product => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Collection;
