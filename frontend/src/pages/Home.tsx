import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-barqata-green to-barqata-soil-moisture text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to <span className="text-barqata-solar-yellow">BARQATA</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              Smart farming platform that helps you monitor and optimize your agricultural operations with real-time sensor data.
            </p>
            {!user ? (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="bg-barqata-solar-yellow text-barqata-carbon-dark px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition-colors"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white hover:text-barqata-green transition-colors"
                >
                  Sign In
                </Link>
              </div>
            ) : (
              <Link
                to={user.role === 'ADMIN' ? '/admin' : '/dashboard'}
                className="bg-barqata-solar-yellow text-barqata-carbon-dark px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition-colors inline-block"
              >
                Go to Dashboard
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-barqata-carbon-dark mb-4">
              Why Choose BARQATA?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform provides comprehensive solutions for modern farming needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 slide-up">
              <div className="bg-barqata-lime-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📡</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Real-time Monitoring</h3>
              <p className="text-gray-600">
                Monitor soil moisture, temperature, humidity, and pH levels in real-time from anywhere.
              </p>
            </div>

            <div className="text-center p-6 slide-up">
              <div className="bg-barqata-lime-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Data Analytics</h3>
              <p className="text-gray-600">
                Get insights from your farm data with advanced analytics and visualization tools.
              </p>
            </div>

            <div className="text-center p-6 slide-up">
              <div className="bg-barqata-lime-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Alerts</h3>
              <p className="text-gray-600">
                Receive instant notifications when sensor readings go beyond optimal ranges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-barqata-carbon-dark text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Farming?
          </h2>
          <p className="text-lg mb-8 text-barqata-clean-white">
            Join hundreds of farmers who are already using BARQATA to optimize their operations and increase yields.
          </p>
          {!user && (
            <Link
              to="/register"
              className="bg-barqata-solar-yellow text-barqata-carbon-dark px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition-colors inline-block"
            >
              Start Your Free Trial
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};