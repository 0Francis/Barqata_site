import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <img 
                src="/BarqataLogo.png" 
                alt="BARQATA" 
                className="h-8 w-8"
              />
              <span className="font-bold text-xl">BARQATA</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link
                  to={user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/dashboard') || isActive('/admin') 
                      ? 'bg-barqata-lime-accent text-barqata-carbon-dark' 
                      : 'hover:bg-green-700'
                  }`}
                >
                  {user.role === 'ADMIN' ? 'Admin Dashboard' : 'My Dashboard'}
                </Link>
                
                {user.role === 'ADMIN' && (
                  <Link
                    to="/farmers"
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive('/farmers') 
                        ? 'bg-barqata-lime-accent text-barqata-carbon-dark' 
                        : 'hover:bg-green-700'
                    }`}
                  >
                    Farmers
                  </Link>
                )}

                <Link
                  to="/sensors"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/sensors') 
                      ? 'bg-barqata-lime-accent text-barqata-carbon-dark' 
                      : 'hover:bg-green-700'
                  }`}
                >
                  Sensors
                </Link>

                <Link
                  to="/settings"
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive('/settings') 
                      ? 'bg-barqata-lime-accent text-barqata-carbon-dark' 
                      : 'hover:bg-green-700'
                  }`}
                >
                  Settings
                </Link>

                <div className="flex items-center space-x-2">
                  <span className="text-sm">Hello, {user.name}</span>
                  <button
                    onClick={logout}
                    className="px-3 py-2 rounded-md text-sm font-medium bg-accent text-white hover:bg-accent-600 transition-colors shadow-sm"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-3 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-2 rounded-md text-sm font-medium bg-barqata-lime-accent text-barqata-carbon-dark hover:bg-lime-200 transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};