import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Collection from './pages/Collection';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Brands from './pages/Brands';
import Collections from './pages/Collections';
import ContactUs from './pages/ContactUs';
import MyOrders from './pages/MyOrders';
import Register from './pages/Register';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

const Footer = () => (
    <footer className="bg-white py-12 px-8 mt-16 border-t">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-600">
            <div>
                <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">About Hydro Fishing</h4>
                <p>Equipping you for the great outdoors with premium gear.</p>
            </div>
            <div>
                <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Customer Care</h4>
                <ul className="space-y-2">
                    <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
                    <li><a href="#" className="hover:text-primary">Shipping Policy</a></li>
                    <li><a href="#" className="hover:text-primary">Returns</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Information</h4>
                <ul className="space-y-2">
                    <li><a href="#" className="hover:text-primary">Our Story</a></li>
                    <li><a href="#" className="hover:text-primary">Store Locator</a></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-gray-900 mb-4 uppercase text-xs tracking-wider">Join The Loop</h4>
                <p className="mb-4">Subscribe for updates on new gear and exclusive sales.</p>
                <input type="email" placeholder="Email Address" className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-primary bg-transparent" />
            </div>
        </div>
    </footer>
);

function App() {
  return (
    <AuthProvider>
        <CartProvider>
            <Router>
        <div className="font-sans text-textDark bg-secondary min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow w-full">
                <div className="pt-20"> {/* Adjust for sticky header height if needed, though header has sticky top-0 */}
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Collection />} />
                    <Route path="/category/:category" element={<Collection />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/brands" element={<Brands />} />
                    <Route path="/collections" element={<Collections />} />
                    <Route path="/contact" element={<ContactUs />} />
                    <Route path="/orders" element={<MyOrders />} />
                </Routes>
                </div>
            </main>
            <Footer />
        </div>
        </Router>
    </CartProvider>
    </AuthProvider>
  );
}

export default App;
