import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-barqata-carbon-dark text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src="/BarqataLogo.png" 
                alt="BARQATA" 
                className="h-8 w-8"
              />
              <span className="font-bold text-xl">BARQATA</span>
            </div>
            <p className="text-barqata-clean-white text-sm mb-4">
              Smart farming platform for modern agriculture. Monitor your farm sensors, 
              analyze data, and optimize your farming operations with BARQATA.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-barqata-lime-accent transition-colors">Home</Link></li>
              <li><Link to="/contact" className="hover:text-barqata-lime-accent transition-colors">Contact</Link></li>
              <li><Link to="/about" className="hover:text-barqata-lime-accent transition-colors">About</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: fardosa.isack@barqata.org</li>
              <li>Phone: +254 746 253743</li>
              <li>Nairobi, Kenya</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-600 mt-8 pt-6 text-center text-sm">
          <p>&copy; 2025 BARQATA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};