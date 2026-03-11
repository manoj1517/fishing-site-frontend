import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingCart, ChevronDown, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import CartDrawer from './CartDrawer';
import { API_URL } from '../config';

// Hardcoded fallback or structure removed in favor of dynamic fetching

const Header = () => {
    const [activeMenu, setActiveMenu] = useState(null);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [collections, setCollections] = useState([]);
    const [brands, setBrands] = useState([]);
    const { cartTotalItems } = useCart();
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    React.useEffect(() => {
        const fetchCategories = async () => {
            try {
                const { data: colData } = await axios.get(`${API_URL}/categories?type=collection`);
                setCollections(colData);
                const { data: brandData } = await axios.get(`${API_URL}/categories?type=brand`);
                setBrands(brandData);
            } catch (error) {
                console.error("Failed to fetch menu categories", error);
            }
        };
        fetchCategories();
    }, []);

    return (
        <header className="sticky top-0 z-50 bg-white border-b border-gray-100" onMouseLeave={() => setActiveMenu(null)}>
            {/* Top Bar (Utility) */}
            <div className="bg-primary text-white text-xs text-center py-2 tracking-widest uppercase">
                Free shipping on orders over $100
            </div>

            {/* Main Header Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="flex justify-between items-center h-20">
                    
                    {/* Logo Area */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-3xl font-bold tracking-widest text-primary flex items-center gap-2">
                            {/* Placeholder Icon representing Cabral Outdoors */}
                            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2L2 22h20L12 2zm0 3.83L18.17 19H5.83L12 5.83z"/>
                            </svg>
                            HYDRO FISHING
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8 h-full items-center">
                        {/* Fishing - Triggers Mega Menu */}
                        <div 
                            className="relative h-full flex items-center cursor-pointer group"
                            onMouseEnter={() => setActiveMenu('fishing')}
                        >
                            <span className={`flex items-center text-sm font-semibold tracking-widest uppercase transition-colors ${activeMenu === 'fishing' ? 'text-primary' : 'text-textDark hover:text-primary'}`}>
                                Fishing <ChevronDown className="ml-1 w-4 h-4 transition-transform group-hover:rotate-180" />
                            </span>
                        </div>

                        {/* Other Standard Links */}
                        <Link to="/products" className="text-sm font-semibold tracking-widest uppercase text-textDark hover:text-primary transition-colors">
                            All Products
                        </Link>
                        <Link to="/collections" className="text-sm font-semibold tracking-widest uppercase text-textDark hover:text-primary transition-colors">
                            Collections
                        </Link>
                        <Link to="/brands" className="text-sm font-semibold tracking-widest uppercase text-textDark hover:text-primary transition-colors">
                            Brands
                        </Link>
                        <Link to="/orders" className="text-sm font-semibold tracking-widest uppercase text-textDark hover:text-primary transition-colors">
                            Orders
                        </Link>
                    </nav>

                    {/* Right Side Icons */}
                    <div className="flex items-center space-x-6 text-textDark">
                        <button onClick={() => setIsSearchOpen(!isSearchOpen)} className="hover:text-primary transition-colors">
                            <Search className="w-6 h-6" />
                        </button>
                        
                        {isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold uppercase tracking-widest text-gray-400 hidden lg:block">Hi, {user.name}</span>
                                <button onClick={logout} className="hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest">Logout</button>
                            </div>
                        ) : (
                            <Link to="/login" className="hover:text-primary transition-colors block">
                                <User className="w-6 h-6" />
                            </Link>
                        )}

                        <button onClick={() => setIsCartOpen(true)} className="hover:text-primary transition-colors relative">
                            <ShoppingCart className="w-6 h-6" />
                            {cartTotalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                                    {cartTotalItems}
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {/* --- MEGA MENU DROPDOWN PANE --- */}
                <div 
                    className={`absolute top-20 left-0 w-full bg-white shadow-xl transition-all duration-300 ease-in-out z-40 ${
                        activeMenu === 'fishing' ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                    }`}
                >
                    <div className="max-w-7xl mx-auto py-10 px-8">
                        <div className="grid grid-cols-4 gap-8">
                            {/* Collections Column */}
                            <div>
                                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 border-b pb-2">Collections</h3>
                                <ul className="space-y-4">
                                    {collections.map((col) => (
                                        <li key={col._id}>
                                            <Link 
                                                to={`/category/${col.slug}`} 
                                                className="text-sm font-medium text-textDark hover:text-primary transition-colors flex items-center justify-between group/item"
                                                onClick={() => setActiveMenu(null)}
                                            >
                                                {col.name}
                                                <span className="opacity-0 group-hover/item:opacity-100 transition-opacity">→</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Brands Column */}
                            <div>
                                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 border-b pb-2">Top Brands</h3>
                                <ul className="space-y-4">
                                    {brands.slice(0, 10).map((brand) => (
                                        <li key={brand._id}>
                                            <Link 
                                                to={`/products?brand=${brand._id}`} 
                                                className="text-sm font-medium text-textDark hover:text-primary transition-colors flex items-center justify-between group/item"
                                                onClick={() => setActiveMenu(null)}
                                            >
                                                {brand.name}
                                                <span className="opacity-0 group-hover/item:opacity-100 transition-opacity">→</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            
                            {/* Featured Image/Promo columns (span 2) */}
                            <div className="col-span-2 grid grid-cols-2 gap-4">
                                <div className="bg-secondary rounded-lg overflow-hidden group relative cursor-pointer h-full">
                                    <img 
                                        src="https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=600&auto=format&fit=crop" 
                                        alt="Fishing Gear Promo" 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                                        <span className="text-white text-xs font-bold tracking-widest uppercase border-2 border-white px-4 py-2 hover:bg-white hover:text-black transition-colors">
                                            Shop New Arrivals
                                        </span>
                                    </div>
                                </div>
                                <div className="bg-secondary rounded-lg overflow-hidden group relative cursor-pointer h-full">
                                    <img 
                                        src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=600&auto=format&fit=crop" 
                                        alt="Outdoor Gear" 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                                        <span className="text-white text-xs font-bold tracking-widest uppercase border-2 border-white px-4 py-2 hover:bg-white hover:text-black transition-colors">
                                            Best Sellers
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* --- SEARCH DROPDOWN --- */}
            <div className={`absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-md transition-all duration-300 z-30 ${isSearchOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
                <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto px-4 py-6 flex items-center gap-4">
                    <Search className="w-6 h-6 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search for gear..." 
                        className="flex-1 text-2xl font-light focus:outline-none placeholder-gray-300 bg-transparent"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        autoFocus={isSearchOpen}
                    />
                    <button type="button" onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-primary transition-colors">
                        <X className="w-6 h-6" />
                    </button>
                    <button type="submit" className="hidden">Search</button>
                </form>
            </div>
            
            <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
        </header>
    );
};

export default Header;
