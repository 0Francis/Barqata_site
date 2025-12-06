import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

// TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
// Original import: import { useAuth } from '../../hooks/useAuth';

export const Navbar: React.FC = () => {
  // TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
  // const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    // TEMPORARY: Updated navbar styling for investor demo - background #fbfbeb, no harsh shadows
    <nav className="bg-[#fbfbeb] text-gray-800 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src="/BarqataLogo.png" 
                alt="BARQATA" 
                className="h-8 w-8"
              />
              <span className="font-bold text-xl text-primary">BARQATA</span>
            </Link>
          </div>

          {/* Desktop Navigation - TEMPORARY: Demo navigation without auth */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/admin-dashboard"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/admin-dashboard') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Admin Dashboard
            </Link>
            <Link
              to="/farmer-dashboard"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/farmer-dashboard') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Farmer Dashboard
            </Link>
            <Link
              to="/demo-sensors"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/demo-sensors') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Sensors
            </Link>
            <Link
              to="/contact"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/contact') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <span className="sr-only">Open menu</span>
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#fbfbeb] border-t border-gray-100">
          <div className="px-4 py-3 space-y-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/admin-dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/admin-dashboard') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Admin Dashboard
            </Link>
            <Link
              to="/farmer-dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/farmer-dashboard') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Farmer Dashboard
            </Link>
            <Link
              to="/demo-sensors"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/demo-sensors') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Sensors
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/contact') 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-primary-50 hover:text-primary'
              }`}
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};