import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');
    setError('');

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
      const response = await fetch(`${apiUrl}/contact/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setMessage('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setError(data.error || 'Failed to send message. Please try again.');
      }
    } catch (err) {
      setError('Failed to send message. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="fade-in text-center mb-12">
        <h1 className="text-4xl font-bold text-barqata-carbon-dark mb-4">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Have questions about BARQATA? We're here to help. Get in touch with our team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="slide-up">
            <CardHeader>
              <h3 className="text-lg font-semibold">Get in Touch</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <button 
                onClick={scrollToForm}
                className="w-full flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-barqata-lime-accent/30 transition-colors cursor-pointer text-left"
              >
                <div className="bg-barqata-green text-white p-2 rounded-lg">
                  <span>📧</span>
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-sm text-gray-600">isackfardosa4@gmail.com</p>
                </div>
              </button>

              <a 
                href="tel:+254746253743"
                className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-barqata-lime-accent/30 transition-colors"
              >
                <div className="bg-barqata-green text-white p-2 rounded-lg">
                  <span>📞</span>
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-sm text-gray-600">+254 746 253743</p>
                </div>
              </a>

              <button 
                onClick={scrollToForm}
                className="w-full flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-barqata-lime-accent/30 transition-colors cursor-pointer text-left"
              >
                <div className="bg-barqata-green text-white p-2 rounded-lg">
                  <span>📍</span>
                </div>
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-sm text-gray-600">Nairobi, Kenya</p>
                </div>
              </button>

              <button 
                onClick={scrollToForm}
                className="w-full flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-barqata-lime-accent/30 transition-colors cursor-pointer text-left"
              >
                <div className="bg-barqata-green text-white p-2 rounded-lg">
                  <span>🕒</span>
                </div>
                <div>
                  <p className="font-medium">Business Hours</p>
                  <p className="text-sm text-gray-600">Mon - Fri: 8:00 AM - 5:00 PM</p>
                </div>
              </button>
            </CardContent>
          </Card>

          <Card className="slide-up">
            <CardHeader>
              <h3 className="text-lg font-semibold">Technical Support</h3>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                For technical issues with your sensors or account, our support team is available to help.
              </p>
              <Button variant="outline" className="w-full" onClick={scrollToForm}>
                Open Support Ticket
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card className="slide-up">
            <CardHeader>
              <h3 className="text-lg font-semibold">Send us a Message</h3>
              <p className="text-sm text-gray-600">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </CardHeader>
            <CardContent>
              {message && (
                <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg mb-6">
                  {message}
                </div>
              )}

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
                  {error}
                </div>
              )}

              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <Input
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  required
                />

                <div>
                  <label className="block text-sm font-medium text-barqata-carbon-dark mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-barqata-green focus:border-barqata-green transition-colors"
                    required
                  />
                </div>

                <Button type="submit" isLoading={isLoading} className="w-full">
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          {/* <Card className="slide-up mt-8">
            <CardHeader>
              <h3 className="text-lg font-semibold">Frequently Asked Questions</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <h4 className="font-medium mb-2">How do I install sensors on my farm?</h4>
                <p className="text-sm text-gray-600">
                  Our sensors come with detailed installation guides. You can also schedule a professional installation through our partner network.
                </p>
              </div>

              <div className="border-b border-gray-200 pb-4">
                <h4 className="font-medium mb-2">What kind of support do you offer?</h4>
                <p className="text-sm text-gray-600">
                  We offer 24/7 technical support for all our products. Contact us via phone, email, or through the support portal in your dashboard.
                </p>
              </div>

              <div className="border-b border-gray-200 pb-4">
                <h4 className="font-medium mb-2">Can I integrate BARQATA with other farm management systems?</h4>
                <p className="text-sm text-gray-600">
                  Yes! BARQATA offers API access for integration with other agricultural management platforms and IoT systems.
                </p>
              </div>

              <div>
                <h4 className="font-medium mb-2">What is your pricing model?</h4>
                <p className="text-sm text-gray-600">
                  We offer flexible pricing based on the number of sensors and features you need. Contact our sales team for a customized quote.
                </p>
              </div>
            </CardContent>
          </Card> */}
        </div>
      </div>
    </div>
  );
};