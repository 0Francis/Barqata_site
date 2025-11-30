import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const menuItems = [
    { path: user?.role === 'ADMIN' ? '/admin' : '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/sensors', label: 'Sensors', icon: '📡' },
    ...(user?.role === 'ADMIN' ? [{ path: '/farmers', label: 'Farmers', icon: '👨‍🌾' }] : []),
    { path: '/settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto
      `}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <img 
              src="/assets/BarqataLogo3.0.png" 
              alt="BARQATA" 
              className="h-8 w-8"
            />
            <span className="font-bold text-lg text-barqata-carbon-dark">BARQATA</span>
          </div>
        </div>

        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={onClose}
                  className={`
                    flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors
                    ${isActive(item.path) 
                      ? 'bg-barqata-green text-white' 
                      : 'text-barqata-carbon-dark hover:bg-barqata-clean-white'
                    }
                  `}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-barqata-clean-white rounded-lg p-3 border border-gray-200">
            <p className="text-sm font-medium text-barqata-carbon-dark">
              Welcome, {user?.name}
            </p>
            <p className="text-xs text-gray-600">{user?.farmName}</p>
          </div>
        </div>
      </div>
    </>
  );
};