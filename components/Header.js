"use client";
import Link from "next/link";
import { useContext, useState, useEffect, useRef } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { BasketContext } from "../contexts/BasketContext";

export default function Header() {
  const { user, logout, isInitialized } = useContext(AuthContext);
  const { totalItems } = useContext(BasketContext);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    // Close profile dropdown when clicking outside
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const showUserContent = isMounted && isInitialized;

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? "bg-white/95 backdrop-blur-md shadow-xl border-b border-gray-200" 
        : "bg-white/90 backdrop-blur-sm border-b border-gray-100"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-3 group"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 shadow-lg border border-gray-300 overflow-hidden">
                <img 
                  src="/logo.png" 
                  alt="Singular Logo"
                  className="w-10 h-10 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback text logo */}
                <div className="w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl hidden items-center justify-center">
                  <span className="text-white font-bold text-lg">S</span>
                </div>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl blur opacity-20 group-hover:opacity-30 transition duration-300"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gray-900 leading-6">
                Singular
              </span>
              <span className="text-xs text-gray-500 font-medium"> Your Trusted  Supplier</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              href="/basket" 
              className="relative group flex items-center space-x-2 px-4 py-2 rounded-full bg-gray-900 text-white hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-800"
            >
              <span className="font-medium">Basket</span>
              <span className="bg-white text-gray-900 rounded-full px-2 py-1 text-sm font-bold min-w-6 transform group-hover:scale-110 transition-transform duration-200 border border-gray-200">
                {isMounted ? totalItems : 0}
              </span>
              <div className="absolute inset-0 bg-white/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300"></div>
            </Link>
            
            {showUserContent ? (
              user ? (
                <div className="flex items-center space-x-4 animate-slide-in-right" ref={profileRef}>
                  {/* Profile Dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setIsProfileOpen(!isProfileOpen)}
                      className="flex items-center space-x-2 p-2 rounded-xl hover:bg-gray-100 transition-all duration-300 border border-transparent hover:border-gray-300 group"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-white font-semibold shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                        👤
                      </div>
                      <div className="text-left">
                        <div className="text-sm font-medium text-gray-700">Welcome</div>
                        <div className="text-xs text-gray-500 truncate max-w-32">
                          {user.email || user.name}
                        </div>
                      </div>
                      <div className={`transform transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`}>
                        ▼
                      </div>
                    </button>

                    {/* Profile Dropdown Menu */}
                    {isProfileOpen && (
                      <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-200 backdrop-blur-lg animate-fade-in-down z-50">
                        {/* Header */}
                        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 rounded-t-2xl">
                          <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-white font-semibold text-lg shadow-lg">
                              👤
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate">
                                {user.name || 'User'}
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                {user.email}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Menu Items */}
                        <div className="p-2 space-y-1">
                          <Link
                            href="/profile"
                            className="flex items-center space-x-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <span className="text-gray-600">👤</span>
                            <span className="text-gray-700 font-medium">My Profile</span>
                          </Link>

                          <Link
                            href="/orders"
                            className="flex items-center space-x-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <span className="text-gray-600"></span>
                            <span className="text-gray-700 font-medium">My Orders</span>
                          </Link>

                          <Link
                            href="/wishlist"
                            className="flex items-center space-x-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <span className="text-gray-600"></span>
                            <span className="text-gray-700 font-medium">Wishlist</span>
                          </Link>

                          <Link
                            href="/settings"
                            className="flex items-center space-x-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200 group"
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <span className="text-gray-600"></span>
                            <span className="text-gray-700 font-medium">Settings</span>
                          </Link>
                        </div>

                        {/* Footer */}
                        <div className="p-2 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center justify-center space-x-2 px-3 py-3 text-red-600 font-medium rounded-xl hover:bg-red-50 transition-all duration-200 group border border-transparent hover:border-red-200"
                          >
                            <span></span>
                            <span>Logout</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center space-x-3 animate-slide-in-right">
                  <Link 
                    href="/login" 
                    className="text-gray-700 hover:text-gray-900 font-medium px-6 py-2 rounded-full hover:bg-gray-100 transition-all duration-300 border border-transparent hover:border-gray-300"
                  >
                    Login
                  </Link>
                  <Link 
                    href="/register" 
                    className="btn-primary"
                  >
                    Get Started
                  </Link>
                </div>
              )
            ) : (
              <div className="flex items-center space-x-3">
                <div className="w-20 h-9 bg-gray-200 rounded-full animate-pulse"></div>
                <div className="w-24 h-9 bg-gray-200 rounded-full animate-pulse"></div>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg bg-gray-900 text-white hover:shadow-lg transition-all duration-300 border border-gray-800"
            >
              {isMobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden animate-slide-in-down bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-6 mt-4 border border-gray-200">
            <div className="space-y-4">
              <Link 
                href="/basket" 
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="font-medium text-gray-700">Basket</span>
                <span className="bg-gray-900 text-white rounded-full px-3 py-1 text-sm font-bold">
                  {isMounted ? totalItems : 0}
                </span>
              </Link>
              
              {showUserContent ? (
                user ? (
                  <div className="space-y-3">
                    {/* Mobile Profile Info */}
                    <div className="p-3 rounded-xl bg-gray-50 border border-gray-200">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-white font-semibold">
                          👤
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">
                            {user.name || 'User'}
                          </p>
                          <p className="text-xs text-gray-600 truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Mobile Profile Links */}
                    <div className="space-y-2">
                      <Link 
                        href="/profile"
                        className="block w-full p-3 text-gray-700 font-medium rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        👤 My Profile
                      </Link>
                      <Link 
                        href="/orders"
                        className="block w-full p-3 text-gray-700 font-medium rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                         My Orders
                      </Link>
                      <Link 
                        href="/wishlist"
                        className="block w-full p-3 text-gray-700 font-medium rounded-xl bg-white border border-gray-200 hover:bg-gray-50 transition-colors duration-200"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                         Wishlist
                      </Link>
                    </div>

                    <button 
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full p-3 text-red-600 font-medium rounded-xl bg-red-50 border border-red-100 hover:bg-red-100 transition-colors duration-200"
                    >
                       Logout
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Link 
                      href="/login" 
                      className="block w-full p-3 text-center text-gray-700 font-medium rounded-xl bg-gray-50 border border-gray-200 hover:bg-gray-100 transition-colors duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link 
                      href="/register" 
                      className="block w-full p-3 text-center text-white font-medium rounded-xl btn-primary"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Get Started
                    </Link>
                  </div>
                )
              ) : (
                <div className="space-y-2">
                  <div className="w-full h-12 bg-gray-200 rounded-xl animate-pulse"></div>
                  <div className="w-full h-12 bg-gray-200 rounded-xl animate-pulse"></div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}