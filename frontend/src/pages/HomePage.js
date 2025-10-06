import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FiMenu, FiX, FiShoppingCart, FiHeart } from 'react-icons/fi';
import bannerImg from '../assets/Banner-img.jpg';
import { useWishlist } from '../context/WishlistContext';

const HomePage = () => {
  const [showAll, setShowAll] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { wishlistItems, addToWishlist, removeFromWishlist } = useWishlist();


  const dropdownRef = useRef();
  const mobileMenuRef = useRef();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user')) || null;

  const filteredProducts = products.filter(p => {
    const matchesTitle = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    return matchesTitle && matchesCategory;
  });

  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await axios.get(`${process.env.REACT_APP_API_URL}/products`);
        setProducts(res.data);
      } catch (err) {
        toast.error('Failed to load products');
      }
    };
    fetchFeatured();
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    toast.success('Logged out successfully ✅');
    setShowDropdown(false);
    setMobileMenuOpen(false);
    navigate('/');
  };



  const handleCategoryClick = (cat) => {
    navigate(`/category/${cat}`);
    setMobileMenuOpen(false);
  };

  const isInWishlist = (productId) => wishlistItems.some(p => p._id === productId);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 text-gray-900 pt-16 md:pt-24">
      {/* Header - redesigned with centered logo and search */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md px-4 py-3 md:px-8 md:py-4 border-b">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          {/* left: mobile menu */}
          <div className="flex-0 md:hidden">
            <button
              className="p-2 rounded-md text-gray-700 hover:text-orange-600 focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>

          {/* center: logo + search */}
          <div className="flex-1 flex items-center justify-center md:justify-start gap-6">
            <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2">
              <span className="text-lg md:text-2xl font-extrabold text-orange-600">Apni Dukan</span>
              <span className="hidden md:inline text-sm text-gray-600">— har cheez ek chhat ke neeche</span>
            </Link>

            <div className="hidden md:flex items-center bg-white border rounded-full shadow-sm px-3 py-1 w-2/4">
              <input
                type="text"
                placeholder="Search for products, categories or artisans..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 focus:outline-none text-sm"
              />
              <button className="text-orange-600 font-semibold text-sm">Search</button>
            </div>
          </div>

          {/* right: quick icons */}
          <div className="flex-0 flex items-center gap-4 ml-auto">
            <Link to="/wishlist" className="hidden md:flex items-center gap-1 text-gray-700 hover:text-orange-600">
              <FiHeart />
            </Link>
            <Link to="/cart" className="flex items-center gap-1 text-gray-700 hover:text-orange-600">
              <FiShoppingCart />
            </Link>
            {user ? (
              <div className="relative hidden md:block" ref={dropdownRef}>
                <button onClick={() => setShowDropdown(!showDropdown)} className="px-3 py-1 rounded text-sm border flex items-center gap-2">{user.name} <span className="text-xs">▾</span></button>
                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow-md z-50">
                    <Link to="/orders" onClick={() => setShowDropdown(false)} className="block px-4 py-2 hover:bg-gray-100">📦 My Orders</Link>
                    <Link to="/update-password" onClick={() => setShowDropdown(false)} className="block px-4 py-2 hover:bg-gray-100">🔑 Update Password</Link>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:bg-gray-100">🚪 Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hidden md:inline text-sm text-gray-700 hover:text-orange-600">Login</Link>
            )}
          </div>
        </div>

        {/* Mobile Navigation Drawer (kept similar behavior) */}
        <div 
            ref={mobileMenuRef}
            className={`fixed top-0 right-0 h-auto max-h-screen overflow-y-auto w-3/4 sm:w-1/3  bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
              mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
          <div className="h-full flex flex-col">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <span className="font-bold text-orange-600">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-1 rounded-full hover:bg-gray-100"><FiX size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <Link to="/" className="block px-3 py-2 rounded hover:bg-orange-50">🏠 Home</Link>
              <button onClick={() => { document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block px-3 py-2 rounded hover:bg-orange-50">📖 About Us</button>
              <Link to="/cart" className="block px-3 py-2 rounded hover:bg-orange-50">🛒 Cart</Link>
              <Link to="/wishlist" className="block px-3 py-2 rounded hover:bg-orange-50">💜 Wishlist</Link>
              <Link to="/terms" className="block px-3 py-2 rounded hover:bg-orange-50">📄 Terms</Link>
              <Link to="/privacy" className="block px-3 py-2 rounded hover:bg-orange-50">🔒 Privacy</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Banner - split layout */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Apni Dukan</h1>
          <p className="text-lg text-gray-700">Yaha per har tarah ka product milta hai — curated collection from indie makers.</p>
          <div className="flex gap-3">
            <button onClick={() => navigate('/cart')} className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded">Shop Now</button>
            <Link to="/category/featured" className="border border-gray-300 px-4 py-2 rounded text-gray-700">Explore</Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">Free shipping above ₹999 • Authentic handmade products</p>
        </div>
        <div className="flex justify-center">
          <img src={bannerImg} alt="Banner" className="w-full max-w-md rounded-lg shadow-lg object-cover" />
        </div>
      </section>

      {/* Categories */}
      <div className="px-4 py-8 flex flex-col items-center">
        <h3 className="text-xl font-semibold mb-4 text-center">🧵 Top Categories</h3>
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => handleCategoryClick(cat)}
              className="bg-white border rounded px-4 py-2 shadow transition-transform duration-300 hover:scale-105 hover:bg-orange-100"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="px-4 flex flex-col md:flex-row md:items-center gap-4 mb-6 justify-center items-center">
        <input
          type="text"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 border rounded w-full md:w-64 max-w-xs text-center"
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border rounded w-full md:w-48 max-w-xs"
        >
          <option value="">All Categories</option>
          {categories.map((cat, index) => (
            <option key={index} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Product Grid */}
      <div className="px-4">
        <h3 className="text-xl font-semibold mb-4 text-center">✨ Featured Products</h3>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {(showAll ? filteredProducts : filteredProducts.slice(0, 8)).map(p => (
            <Link
          to={`/product/${p._id}`}
          key={p._id}
          className="bg-white rounded shadow overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-lg block"
        >
          {/* Wishlist Icon */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              isInWishlist(p._id) ? removeFromWishlist(p._id) : addToWishlist(p);
            }}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 z-10"
            title={isInWishlist(p._id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <FiHeart
              className={`w-6 h-6 ${isInWishlist(p._id) ? 'fill-current' : ''}`}
            />
          </button>

          <img
            src={p.image}
            loading="lazy"
            alt={p.title}
            className="w-full h-48 object-contain bg-white"
          />
            <div className="p-4 flex flex-col justify-between h-full">
            <div>
              <h4 className="font-semibold text-lg">{p.title}</h4>
              {p.rating >= 4.5 && (
                <span className="inline-block text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded mb-1">
                  🌟 Best Seller
                </span>
              )}
              <p className="text-sm text-gray-600">{p.category}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="text-yellow-500 text-sm">{'⭐'.repeat(Math.round(p.rating) || 4)}</div>
                <span className="text-gray-500 text-sm">({p.rating || 4}/5)</span>
              </div>
              <p className="text-orange-600 font-bold mt-2">₹{p.price}</p>
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => navigate(`/product/${p._id}`)} className="flex-1 bg-white border border-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-50">Details</button>
              <button onClick={() => navigate('/cart')} className="flex-1 bg-orange-600 text-white px-3 py-1 rounded hover:bg-orange-700">Buy Now</button>
            </div>
          </div>
        </Link>
          ))}
        </div>

        {filteredProducts.length > 8 && (
          <div className="flex justify-center mt-6">
            <button
              onClick={() => setShowAll(!showAll)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded"
            >
              {showAll ? 'Show Less' : 'View All Products'}
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10 mt-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Us */}
          <div id="about-us">
            <h4 className="text-lg font-semibold mb-2">About Apni Dukan</h4>
              <p className="text-sm text-gray-400">
                Apni Dukan is dedicated to celebrating India's rich heritage of craftsmanship. We connect talented artisans with customers nationwide, making it easy to discover and purchase authentic, handmade products.<br /><br />
                <span className="italic text-orange-300">Handmade. Heartmade. Just for you.</span>
              </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-sm text-gray-300">
              <li>
                <Link
                  to="/"
                  className="hover:underline"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  🏠 Home
                </Link>
              </li>
              <li><Link to="/cart" className="hover:underline">🛒 Cart</Link></li>
              <li>
                <Link
                  to={user ? "/orders" : "/login"}
                  className="hover:underline"
                >
                  📦 My Orders
                </Link>
              </li>
              <li>
                <span role="link" tabIndex={0} onClick={() => { /* no-op placeholder */ }} className="hover:underline cursor-default">💻 GitHub Repo</span>
              </li>
              <li>
                <Link to="/terms" className="hover:underline">📄 Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:underline">🔒 Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Newsletter</h4>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="px-3 py-2 rounded text-gray-900"
              />
              <button
                type="submit"
                className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-2 rounded"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-gray-400 mt-2">Get updates on new arrivals and offers.</p>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Contact</h4>
            <p className="text-sm text-gray-400">📧 Email: support@apnidukan.com</p>
            <p className="text-sm text-gray-400">📍 Location: India</p>
            <div className="flex gap-3 mt-3">
              <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg className="w-6 h-6 inline" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" stroke="currentColor" fill="none"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
                </svg>
              </a>
              <a href="https://facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg className="w-6 h-6 inline" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12a10 10 0 1 0-11.5 9.95v-7.05h-2.1v-2.9h2.1V9.5c0-2.07 1.23-3.22 3.13-3.22.91 0 1.86.16 1.86.16v2.05h-1.05c-1.03 0-1.35.64-1.35 1.3v1.56h2.3l-.37 2.9h-1.93v7.05A10 10 0 0 0 22 12"/>
                </svg>
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer" aria-label="Twitter">
                <svg className="w-6 h-6 inline" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.47.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04A4.28 4.28 0 0 0 11.1 9.03c0 .34.04.67.1.99A12.13 12.13 0 0 1 3.1 5.1a4.28 4.28 0 0 0 1.32 5.71c-.7-.02-1.36-.21-1.94-.53v.05a4.28 4.28 0 0 0 3.43 4.19c-.33.09-.68.14-1.04.14-.25 0-.5-.02-.74-.07a4.29 4.29 0 0 0 4 2.98A8.6 8.6 0 0 1 2 19.54a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.39-.01-.58A8.72 8.72 0 0 0 24 4.59a8.5 8.5 0 0 1-2.54.7z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="text-center text-gray-500 text-xs mt-6 border-t border-gray-700 pt-4 flex flex-col items-center gap-2">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-orange-400 hover:underline"
          >
            ↑ Back to Top
          </button>
          © {new Date().getFullYear()} Apni Dukan. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default HomePage;