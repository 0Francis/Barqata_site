import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm';

// TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
// Original import: import { useAuth } from '../hooks/useAuth';

export const Home: React.FC = () => {
  // TEMPORARY: Authentication bypass for investor demo. Restore after backend fixes.
  // const { user } = useAuth();
  const [showContactForm, setShowContactForm] = useState(false);

  const features = [
    {
      icon: '☀️',
      title: 'Solar Powered',
      description: 'Sustainable energy solutions for off-grid farming communities'
    },
    {
      icon: '💧',
      title: 'Smart Irrigation',
      description: 'Sensor-driven irrigation optimizing water usage in arid lands'
    },
    {
      icon: '❄️',
      title: 'Cold Storage',
      description: 'Solar-powered refrigeration reducing post-harvest losses'
    },
    {
      icon: '📊',
      title: 'Real-time Monitoring',
      description: 'Live sensor data and analytics for informed decision making'
    }
  ];

  const stats = [
    { value: '7+', label: 'Acres in Pilot' },
    { value: '50%', label: 'Water Savings' },
    { value: '24/7', label: 'Solar Power' },
    { value: '0', label: 'Grid Dependency' }
  ];

  return (
    <div className="min-h-screen fade-in">
      {/* Hero Section - TEMPORARY: Modified for investor demo */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Powering <span className="text-primary">ASAL Agriculture</span> with Solar Innovation
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                BARQATA's Solar-Powered Micro-Enterprise Hub provides irrigation, cold storage, 
                and sensor-driven insights, made accessible through a PAYG model for smallholder farmers.
              </p>
              {/* TEMPORARY: Demo navigation buttons - Replace with auth-based navigation after backend fixes */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link 
                  to="/admin-dashboard" 
                  className="px-8 py-4 bg-primary text-white rounded-xl font-semibold text-center
                    hover:bg-primary-700 transition-all duration-300 hover:shadow-xl 
                    transform hover:-translate-y-1 hover:scale-105"
                >
                  Admin Dashboard
                </Link>
                <Link 
                  to="/farmer-dashboard" 
                  className="px-8 py-4 bg-accent text-white rounded-xl font-semibold text-center
                    hover:bg-accent-600 transition-all duration-300 hover:shadow-xl 
                    transform hover:-translate-y-1 hover:scale-105"
                >
                  Farmer Dashboard
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-300">
                <h3 className="font-semibold text-lg mb-4 text-gray-900">Merti Pilot : Live Snapshot</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Location</span>
                    <span className="font-semibold">Ewaso Ng'iro Basin</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Farm Size</span>
                    <span className="font-semibold">7 Acres</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span className="text-gray-600">Active Sensors</span>
                    <span className="font-semibold text-primary">12 Units</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Farmers Served</span>
                    <span className="font-semibold">25+ Families</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose BARQATA?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our integrated approach combines sustainable technology with community-focused solutions
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow slide-up">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAYG Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Pay-As-You-Grow Model</h2>
              <p className="text-lg text-gray-600 mb-6">
                Our innovative PAYG system makes advanced agricultural technology accessible to smallholder farmers 
                through flexible payment plans aligned with harvest cycles.
              </p>
              <ul className="space-y-4">
                {[
                  'No upfront capital investment',
                  'Payments based on actual usage',
                  'Mobile payment integration',
                  'Scalable service packages'
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm">✓</span>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-primary to-primary-700 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Farmer Success Story</h3>
              <blockquote className="text-lg italic mb-4">
                "BARQATA's solar irrigation helped me increase my tomato yield by 300% while reducing water usage. The Pay-As-You-Grow model made it affordable from day one."
              </blockquote>
              <div className="font-semibold">Amina Hussein, Merti Farmer</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-600">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Farming?</h2>
          <p className="text-xl text-green-100 mb-8">
            Join the growing community of farmers harnessing solar power for sustainable agriculture
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4">
            <Link 
              to="/admin-dashboard" 
              className="px-8 py-4 bg-white text-primary rounded-xl font-semibold 
                hover:bg-gray-100 transition-all duration-300 hover:shadow-xl 
                transform hover:-translate-y-1 hover:scale-105"
            >
              Admin Dashboard
            </Link>
            <Link 
              to="/farmer-dashboard" 
              className="px-8 py-4 bg-accent text-white rounded-xl font-semibold 
                hover:bg-accent-600 transition-all duration-300 hover:shadow-xl 
                transform hover:-translate-y-1 hover:scale-105"
            >
              Farmer Dashboard
            </Link>
            <button 
              onClick={() => setShowContactForm(true)}
              className="px-8 py-4 bg-white/20 backdrop-blur text-white border-2 border-white/50 
                rounded-xl font-semibold hover:bg-white/30 transition-all duration-300 
                hover:shadow-xl transform hover:-translate-y-1 hover:scale-105"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <ContactForm onClose={() => setShowContactForm(false)} />
          </div>
        </div>
      )}
    </div>
  );
};