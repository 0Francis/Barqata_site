import React, { useState } from 'react';
import { apiService } from '../services/api';
import { validateEmail, validateRequired } from '../utils/helpers';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Card } from './ui/Card';

interface ContactFormProps {
  onClose: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const requiredErrors = validateRequired(['name', 'email', 'subject', 'message'], formData);
    const newErrors = { ...requiredErrors };

    // Email validation
    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Message length validation
    if (formData.message && formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    // Name validation
    if (formData.name && formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setErrors({});
    
    try {
      const response = await apiService.post('/contact/send', formData) as { success: boolean; error?: string };

      if (response.success) {
        setSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => {
          setSuccess(false);
          onClose();
        }, 3000);
      } else {
        setErrors({ submit: response.error || 'Failed to send message. Please try again.' });
      }
    } catch (error: any) {
      setErrors({ submit: error.message || 'Network error. Please check your connection and try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  if (success) {
    return (
      <Card padding="lg" className="text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-green-600">✓</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Message Received!</h3>
        <p className="text-gray-600 mb-4">Thank you for contacting us. We'll get back to you soon.</p>
        <p className="text-sm text-gray-500 mb-6">
          Your message has been logged and will be reviewed by our team.
        </p>
        <Button
          onClick={onClose}
          className="w-full"
        >
          Close
        </Button>
      </Card>
    );
  }

  return (
    <Card padding="md" className="max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Contact Us</h2>
          <p className="text-sm text-gray-600 mt-1">
            Get in touch with the BARQATA team
          </p>
        </div>
        <button
          onClick={handleClose}
          disabled={loading}
          className="text-gray-400 hover:text-gray-600 transition-colors disabled:opacity-50"
        >
          <span className="text-2xl">×</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name *"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={loading}
          placeholder="Enter your full name"
          error={errors.name}
        />
        
        <Input
          label="Email Address *"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          disabled={loading}
          placeholder="your.email@example.com"
          error={errors.email}
        />

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
            Subject *
          </label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            disabled={loading}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-barqata-green focus:border-barqata-green transition-colors ${
              errors.subject 
                ? 'border-red-500 bg-red-50' 
                : 'border-gray-300'
            } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <option value="">Select a subject</option>
            <option value="partnership">Partnership Inquiry</option>
            <option value="technical">Technical Support</option>
            <option value="pricing">Pricing Information</option>
            <option value="general">General Inquiry</option>
            <option value="feedback">Feedback & Suggestions</option>
            <option value="investment">Investment Opportunity</option>
          </select>
          {errors.subject && (
            <p className="text-red-500 text-sm mt-1 flex items-center">
              <span className="mr-1">⚠</span> {errors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            disabled={loading}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-barqata-green focus:border-barqata-green transition-colors ${
              errors.message 
                ? 'border-red-500 bg-red-50' 
                : 'border-gray-300'
            } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            placeholder="Tell us about your inquiry, project, or how we can help you..."
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1 flex items-center">
              <span className="mr-1">⚠</span> {errors.message}
            </p>
          )}
          <div className="text-xs text-gray-500 mt-1">
            {formData.message.length > 0 ? `${formData.message.length} characters` : 'Minimum 10 characters required'}
          </div>
        </div>

        {errors.submit && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <p className="text-red-700 text-sm flex items-center">
              <span className="mr-2">⚠</span> {errors.submit}
            </p>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleClose}
            disabled={loading}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={loading}
            disabled={loading}
            className="flex-1"
          >
            Send Message
          </Button>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500">
            📧 <strong>fardosa.isack@barqata.org</strong> | 📞 <strong>+254 746 253743</strong>
          </p>
          <p className="text-xs text-gray-400 mt-1">
            We typically respond within 24-48 hours
          </p>
        </div>
      </form>
    </Card>
  );
};