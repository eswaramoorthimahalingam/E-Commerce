import { Heart, LogOut, Menu, ShoppingBag, ShoppingCart, User, X, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useOrders } from "../../context/OrdersContext";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";

const navigation = [
  { to: "/", label: "Home", end: true },
  { to: "/shop", label: "Shop" },
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/best-sellers", label: "Best Sellers" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const { itemCount } = useCart();
  const { count } = useWishlist();
  const { orders } = useOrders();
  const { user, isAuthenticated, logout } = useAuth();

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", mobileMenuOpen);
    return () => document.body.classList.remove("nav-open");
  }, [mobileMenuOpen]);

  const navLinkClass = ({ isActive }) =>
    `nav-link text-base font-medium transition-all duration-200 px-4 py-2 rounded-lg ${
      isActive
        ? "text-primary-600 bg-primary-50 font-semibold"
        : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
    }`;

  const actionButtonClass = "relative p-2 text-gray-600 hover:text-gray-900 transition-colors";

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <div className="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
              <ShoppingBag className="w-5 h-5 lg:w-6 lg:h-6 text-white" />
            </div>
            <span className="text-xl lg:text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Marketly
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Search */}
            {searchOpen ? (
              <div className="flex items-center animate-fadeIn">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-64 px-4 py-2 pr-10 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="absolute right-20 p-2 text-gray-500 hover:text-gray-700"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className={actionButtonClass}
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            )}

            {/* Wishlist */}
            <NavLink to="/wishlist" className={actionButtonClass} aria-label={`Wishlist, ${count} items`}>
              <Heart size={20} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                  {count}
                </span>
              )}
            </NavLink>

            {/* Cart */}
            <NavLink to="/cart" className={actionButtonClass} aria-label={`Cart, ${itemCount} items`}>
              <div className="relative">
                <ShoppingCart size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                    {itemCount}
                  </span>
                )}
              </div>
            </NavLink>

            {/* Account */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <NavLink
                  to="/profile"
                  className={actionButtonClass}
                  aria-label={`Account, ${user?.name}`}
                  title={user?.name}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-secondary-400 flex items-center justify-center text-white font-semibold text-sm">
                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </NavLink>
                <button
                  onClick={logout}
                  className={actionButtonClass}
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                className={actionButtonClass}
                aria-label="Sign in"
                title="Sign in"
              >
                <User size={20} />
              </NavLink>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 space-y-1 border-t border-gray-200">
            {/* Mobile Search */}
            <div className="px-2 pb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Mobile Navigation Links */}
            {navigation.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                  location.pathname === link.to
                    ? "text-primary-600 bg-primary-50 font-semibold"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                } animate-fadeInUp stagger-delay-${index + 1}`}
              >
                {link.label}
              </NavLink>
            ))}

            {/* Mobile Actions */}
            <div className="pt-4 mt-4 border-t border-gray-200 grid grid-cols-2 gap-2 px-2">
              {isAuthenticated ? (
                <>
                  <NavLink
                    to="/profile"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary-50 text-primary-600 font-semibold hover:bg-primary-100 transition-colors"
                  >
                    <User size={18} />
                    Profile
                  </NavLink>
                  <button
                    onClick={logout}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gray-50 text-gray-700 font-semibold hover:bg-gray-100 transition-colors"
                  >
                    <LogOut size={18} />
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
                  >
                    Sign in
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition-colors"
                  >
                    Create account
                  </NavLink>
                </>
              )}
            </div>

            {/* Mobile Quick Links */}
            <div className="pt-4 mt-4 border-t border-gray-200 px-2 flex justify-around">
              <NavLink to="/wishlist" className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-900">
                <Heart size={20} />
                <span className="text-xs font-medium">Wishlist</span>
              </NavLink>
              <NavLink to="/cart" className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-900">
                <ShoppingCart size={20} />
                <span className="text-xs font-medium">Cart</span>
              </NavLink>
              <NavLink to="/orders" className="flex flex-col items-center gap-1 text-gray-600 hover:text-gray-900">
                <ShoppingBag size={20} />
                <span className="text-xs font-medium">Orders</span>
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
