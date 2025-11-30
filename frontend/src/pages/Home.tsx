import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ContactForm } from '../components/contactForm';

export const Home: React.FC = () => {
  const { user } = useAuth();
  const [showContactForm, setShowContactForm] = useState(false);
      return (
        <main className="min-h-screen bg-gradient-to-br from-blue-50 to-green-100 flex flex-col items-center justify-center px-4">
          <section className="w-full max-w-3xl text-center py-16">
            <h1 className="text-5xl md:text-6xl font-extrabold text-green-700 mb-6 drop-shadow-lg">Barqata MVP</h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 font-medium">Empowering farmers with smart sensor analytics and seamless management.</p>
            <a
              href="/register"
              className="inline-block px-8 py-3 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition font-semibold text-lg"
            >
              Get Started
            </a>
          </section>
          <section className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center hover:scale-105 transition">
              <span className="text-3xl font-bold text-green-600 mb-3">🌱 Smart Sensors</span>
              <p className="text-gray-600 text-center">Monitor farm conditions in real-time with advanced IoT sensors.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center hover:scale-105 transition">
              <span className="text-3xl font-bold text-blue-600 mb-3">📊 Analytics Dashboard</span>
              <p className="text-gray-600 text-center">Visualize sensor data and gain actionable insights for better decisions.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center hover:scale-105 transition">
              <span className="text-3xl font-bold text-yellow-600 mb-3">🛠️ Easy Management</span>
              <p className="text-gray-600 text-center">Manage farmers, sensors, and contacts with a user-friendly interface.</p>
            </div>
          </section>
          <footer className="w-full text-center py-6 text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Barqata MVP. All rights reserved.
          </footer>
        </main>
        <main className="min-h-screen bg-gradient-to-br from-blue-50 to-green-100 flex flex-col items-center justify-center px-4">
          <section className="w-full max-w-3xl text-center py-16">
            <h1 className="text-5xl md:text-6xl font-extrabold text-green-700 mb-6 drop-shadow-lg">Welcome to Barqata MVP</h1>
            <p className="text-lg md:text-xl text-gray-700 mb-10 text-center max-w-2xl">Empowering farmers with smart sensor analytics and seamless management.</p>
          </section>
        </header>

        {/* Hero Section */}
        <section className="hero pt-36 pb-24 bg-gradient-to-r from-green-100 to-yellow-50 relative overflow-hidden">
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-10 px-4">
            <div className="flex-1 animate-fadeInUp">
              <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-green-900 leading-tight">
                Powering Agriculture with <span className="text-orange-500">Solar Innovation</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-600 max-w-lg">
                BARQATA's Solar-Powered Micro Enterprise Hub provides irrigation, cold storage, and sensor-driven insights — empowering sustainable farmers with cutting-edge technology.
              </p>
              <button className="bg-green-700 text-white px-6 py-2 rounded-full font-semibold shadow hover:bg-green-900 transition">Get Started</button>
            </div>
            <div className="flex-1 text-center animate-fadeIn">
              <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Solar-powered agriculture" className="rounded-lg shadow-lg max-w-full" />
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

        {/* Testimonials Section */}
        <section className="py-16 bg-barqata-clean-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-barqata-carbon-dark mb-4">
                What Farmers Say
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Hear from farmers who have transformed their operations with BARQATA
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 slide-up">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-barqata-lime-accent rounded-full flex items-center justify-center mr-4">
                    <span className="text-lg">👨‍🌾</span>
                  </div>
                  <div>
                    <div className="font-semibold text-barqata-carbon-dark">— John Mwangi, Green Valley Farm</div>
                    <div className="text-sm text-gray-500">Nakuru County</div>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "BARQATA's soil moisture sensors helped me reduce water usage by 40% while increasing my maize yield. The real-time alerts are a game-changer!"
                </p>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 slide-up">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-barqata-lime-accent rounded-full flex items-center justify-center mr-4">
                    <span className="text-lg">👩‍🌾</span>
                  </div>
                  <div>
                    <div className="font-semibold text-barqata-carbon-dark">— Mary Wanjiku, Sunrise Acres</div>
                    <div className="text-sm text-gray-500">Kiambu County</div>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "The pH monitoring feature saved my tomato farm from soil acidity issues. Now I can make data-driven decisions for fertilizer application."
                </p>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 slide-up">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-barqata-lime-accent rounded-full flex items-center justify-center mr-4">
                    <span className="text-lg">👨‍🌾</span>
                  </div>
                  <div>
                    <div className="font-semibold text-barqata-carbon-dark">— Amina Hussein, Merti Farm</div>
                    <div className="text-sm text-gray-500">Isiolo County</div>
                  </div>
                </div>
                <p className="text-gray-600 italic">
                  "As a farmer in a semi-arid area, BARQATA's weather and soil sensors have been invaluable for optimizing irrigation and conserving water."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-barqata-green">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Farming?</h2>
            <p className="text-xl text-green-100 mb-8">
              Join the growing community of farmers using smart technology for sustainable agriculture
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {!user && (
                <Link 
                  to="/login" 
                  className="px-8 py-4 bg-white text-barqata-green rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  Start Your Journey
                </Link>
              )}
              <button 
                onClick={() => setShowContactForm(true)}
                className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-barqata-green transition-colors"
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
  }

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

      {/* Testimonials Section */}
      <section className="py-16 bg-barqata-clean-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-barqata-carbon-dark mb-4">
              What Farmers Say
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Hear from farmers who have transformed their operations with BARQATA
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 slide-up">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-barqata-lime-accent rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg">👨‍🌾</span>
                </div>
                <div>
                  <div className="font-semibold text-barqata-carbon-dark">— John Mwangi, Green Valley Farm</div>
                  <div className="text-sm text-gray-500">Nakuru County</div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "BARQATA's soil moisture sensors helped me reduce water usage by 40% while increasing my maize yield. The real-time alerts are a game-changer!"
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 slide-up">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-barqata-lime-accent rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg">👩‍🌾</span>
                </div>
                <div>
                  <div className="font-semibold text-barqata-carbon-dark">— Mary Wanjiku, Sunrise Acres</div>
                  <div className="text-sm text-gray-500">Kiambu County</div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "The pH monitoring feature saved my tomato farm from soil acidity issues. Now I can make data-driven decisions for fertilizer application."
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 slide-up">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-barqata-lime-accent rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg">👨‍🌾</span>
                </div>
                <div>
                  <div className="font-semibold text-barqata-carbon-dark">— Amina Hussein, Merti Farm</div>
                  <div className="text-sm text-gray-500">Isiolo County</div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "As a farmer in a semi-arid area, BARQATA's weather and soil sensors have been invaluable for optimizing irrigation and conserving water."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-barqata-green">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Farming?</h2>
          <p className="text-xl text-green-100 mb-8">
            Join the growing community of farmers using smart technology for sustainable agriculture
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {!user && (
              <Link 
                to="/login" 
                className="px-8 py-4 bg-white text-barqata-green rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Your Journey
              </Link>
            )}
            <button 
              onClick={() => setShowContactForm(true)}
              className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-barqata-green transition-colors"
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