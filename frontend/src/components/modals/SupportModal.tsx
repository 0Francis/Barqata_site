import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { apiService } from '../../services/api';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({
  isOpen,
  onClose
}) => {
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    priority: 'medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    
    try {
      // Send support request via contact API
      const response = await apiService.post('/contact/send', {
        name: 'Support Request',
        email: 'support@barqata.com',
        subject: `[${formData.priority.toUpperCase()}] ${formData.subject}`,
        message: formData.message
      }) as { success: boolean; error?: string };

      if (response.success) {
        setSubmitted(true);
      } else {
        setError(response.error || 'Failed to submit request');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormData({ subject: '', message: '', priority: 'medium' });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Support" size="md">
      {submitted ? (
        <div className="text-center py-8">
          <span className="text-5xl">✅</span>
          <h3 className="text-xl font-semibold mt-4">Request Submitted!</h3>
          <p className="text-gray-600 mt-2">
            Our support team will get back to you within 24 hours.
          </p>
          <Button onClick={handleClose} variant="primary" className="mt-6">
            Close
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Quick Contact */}
          <div className="bg-barqata-lime-accent/30 p-4 rounded-lg">
            <h4 className="font-semibold mb-2">Quick Contact</h4>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <span>📞</span>
                <a href="tel:+254746253743" className="text-barqata-green hover:underline">
                  +254 746 253743
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span>📧</span>
                <a href="mailto:isackfardosa4@gmail.com" className="text-barqata-green hover:underline">
                  isackfardosa4@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <span>💬</span>
                <span className="text-gray-600">WhatsApp: +254 746 253743</span>
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h4 className="font-semibold mb-3">Frequently Asked Questions</h4>
            <div className="space-y-2">
              <details className="border border-gray-200 rounded-lg">
                <summary className="px-4 py-2 cursor-pointer hover:bg-gray-50">
                  How do I add a new sensor?
                </summary>
                <p className="px-4 py-2 text-sm text-gray-600 border-t">
                  Click the "Add Sensor" button on your dashboard, fill in the sensor details, and submit.
                </p>
              </details>
              <details className="border border-gray-200 rounded-lg">
                <summary className="px-4 py-2 cursor-pointer hover:bg-gray-50">
                  What do the sensor alerts mean?
                </summary>
                <p className="px-4 py-2 text-sm text-gray-600 border-t">
                  Yellow alerts indicate values outside optimal range. Red alerts indicate critical conditions requiring immediate attention.
                </p>
              </details>
              <details className="border border-gray-200 rounded-lg">
                <summary className="px-4 py-2 cursor-pointer hover:bg-gray-50">
                  How is cold storage pricing calculated?
                </summary>
                <p className="px-4 py-2 text-sm text-gray-600 border-t">
                  Pricing is based on weight (per kg), storage tier, and duration. Pilot: KES 5/kg/day, Growth: KES 10/kg/day, Anchor: KES 20/kg/day.
                </p>
              </details>
            </div>
          </div>

          {/* Support Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <h4 className="font-semibold">Submit a Request</h4>
            
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Brief description of your issue"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Priority
              </label>
              <select
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              >
                <option value="low">Low - General inquiry</option>
                <option value="medium">Medium - Issue affecting operations</option>
                <option value="high">High - Urgent issue</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                placeholder="Describe your issue or question in detail..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
                rows={4}
                required
              />
            </div>

            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={handleClose} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" variant="primary" loading={isSubmitting} className="flex-1">
                Submit Request
              </Button>
            </div>
          </form>
        </div>
      )}
    </Modal>
  );
};
