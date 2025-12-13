import React, { useState, useEffect } from 'react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { coldStorageService } from '../../services/coldStorage';
import { PricingTier, ProductType, StorageTier, ColdStoragePricing } from '../../types';

interface ColdStorageModalProps {
  isOpen: boolean;
  onClose: () => void;
  farmerId: string;
}

export const ColdStorageModal: React.FC<ColdStorageModalProps> = ({
  isOpen,
  onClose,
  farmerId
}) => {
  const [step, setStep] = useState<'info' | 'form' | 'confirm'>('info');
  const [pricingTiers, setPricingTiers] = useState<PricingTier[]>([]);
  const [productTypes, setProductTypes] = useState<ProductType[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<ColdStoragePricing | null>(null);

  const [formData, setFormData] = useState({
    productType: 'vegetables',
    quantity: 100,
    tier: 'PILOT' as StorageTier,
    durationDays: 7,
    notes: ''
  });

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  useEffect(() => {
    if (formData.quantity > 0 && formData.tier) {
      calculateCost();
    }
  }, [formData.quantity, formData.tier, formData.durationDays]);

  const loadData = async () => {
    try {
      const [tiers, products] = await Promise.all([
        coldStorageService.getPricingTiers(),
        coldStorageService.getProductTypes()
      ]);
      setPricingTiers(tiers);
      setProductTypes(products);
    } catch (err) {
      console.error('Failed to load cold storage data:', err);
    }
  };

  const calculateCost = async () => {
    try {
      const cost = await coldStorageService.calculateCost(
        formData.quantity,
        formData.tier,
        formData.durationDays
      );
      setEstimatedCost(cost);
    } catch (err) {
      console.error('Failed to calculate cost:', err);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await coldStorageService.createBooking({
        productType: formData.productType,
        quantity: formData.quantity,
        tier: formData.tier,
        durationDays: formData.durationDays,
        notes: formData.notes || undefined
      });
      
      onClose();
      setStep('info');
      setFormData({
        productType: 'vegetables',
        quantity: 100,
        tier: 'PILOT',
        durationDays: 7,
        notes: ''
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create booking');
    } finally {
      setIsLoading(false);
    }
  };

  const selectedProduct = productTypes.find(p => p.type === formData.productType);
  const selectedTier = pricingTiers.find(t => t.tier === formData.tier);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cold Storage Service" size="lg">
      {step === 'info' && (
        <div className="space-y-6">
          <div className="text-center">
            <span className="text-5xl">❄️</span>
            <h3 className="text-xl font-semibold mt-4">Solar-Powered Cold Storage</h3>
            <p className="text-gray-600 mt-2">
              Reduce post-harvest losses with our reliable cold storage facilities.
              Pay only for what you use.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {pricingTiers.map(tier => (
              <div
                key={tier.tier}
                className={`p-3 sm:p-4 border rounded-lg ${
                  tier.tier === 'GROWTH' ? 'border-barqata-green bg-barqata-lime-accent/20' : 'border-gray-200'
                }`}
                role="article"
                aria-label={`${tier.name} tier - KES ${tier.ratePerKgPerDay} per kg per day`}
              >
                <h4 className="font-semibold text-base sm:text-lg">{tier.name}</h4>
                <p className="text-xl sm:text-2xl font-bold text-barqata-green mt-1 sm:mt-2">
                  KES {tier.ratePerKgPerDay}<span className="text-xs sm:text-sm font-normal text-gray-500">/kg/day</span>
                </p>
                <p className="text-xs sm:text-sm text-gray-600 mt-1 sm:mt-2 line-clamp-2">{tier.description}</p>
                <ul className="mt-2 sm:mt-3 space-y-1">
                  {tier.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="text-xs sm:text-sm text-gray-600 flex items-start gap-1.5 sm:gap-2">
                      <span className="text-green-500 flex-shrink-0" aria-hidden="true">✓</span> 
                      <span className="line-clamp-1">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <Button onClick={() => setStep('form')} variant="primary" size="lg">
              Book Storage Now
            </Button>
          </div>
        </div>
      )}

      {step === 'form' && (
        <div className="space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Type
            </label>
            <select
              value={formData.productType}
              onChange={e => setFormData({ ...formData, productType: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
            >
              {productTypes.map(product => (
                <option key={product.type} value={product.type}>
                  {product.type.charAt(0).toUpperCase() + product.type.slice(1)} - {product.description}
                </option>
              ))}
            </select>
            {selectedProduct && (
              <p className="text-sm text-gray-500 mt-1">
                Recommended temperature: {selectedProduct.recommendedTemp}°C
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity (kg)
            </label>
            <input
              type="number"
              min="1"
              value={formData.quantity}
              onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1" id="tier-label">
              Storage Tier
            </label>
            <div 
              className="grid grid-cols-1 xs:grid-cols-3 gap-2" 
              role="radiogroup" 
              aria-labelledby="tier-label"
            >
              {pricingTiers.map(tier => (
                <button
                  key={tier.tier}
                  type="button"
                  onClick={() => setFormData({ ...formData, tier: tier.tier })}
                  className={`p-2.5 sm:p-3 border rounded-lg text-center transition-colors min-h-[60px] ${
                    formData.tier === tier.tier
                      ? 'border-barqata-green bg-barqata-lime-accent ring-2 ring-barqata-green ring-offset-1'
                      : 'border-gray-200 hover:border-gray-300 focus:ring-2 focus:ring-barqata-green focus:ring-offset-1'
                  }`}
                  role="radio"
                  aria-checked={formData.tier === tier.tier}
                  aria-label={`${tier.name} tier at KES ${tier.ratePerKgPerDay} per kg per day`}
                >
                  <p className="font-medium text-sm sm:text-base">{tier.name}</p>
                  <p className="text-xs sm:text-sm text-gray-600">KES {tier.ratePerKgPerDay}/kg/day</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration (days)
            </label>
            <input
              type="number"
              min="1"
              max="90"
              value={formData.durationDays}
              onChange={e => setFormData({ ...formData, durationDays: parseInt(e.target.value) || 7 })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes (optional)
            </label>
            <textarea
              value={formData.notes}
              onChange={e => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any special requirements..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-barqata-green"
              rows={2}
            />
          </div>

          {estimatedCost && (
            <div 
              className="bg-barqata-lime-accent/30 p-3 sm:p-4 rounded-lg"
              role="status"
              aria-live="polite"
              aria-label={`Estimated cost: KES ${estimatedCost.estimatedCost.toLocaleString()}`}
            >
              <h4 className="font-semibold text-sm sm:text-base">Estimated Cost</h4>
              <div className="flex flex-col xs:flex-row xs:justify-between mt-2 gap-1">
                <span className="text-xs sm:text-sm text-gray-700">
                  {estimatedCost.quantity} kg × KES {estimatedCost.ratePerKgPerDay}/kg × {estimatedCost.estimatedDays} days
                </span>
                <span className="font-bold text-base sm:text-lg text-barqata-green">
                  KES {estimatedCost.estimatedCost.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setStep('info')} className="flex-1">
              Back
            </Button>
            <Button 
              type="button" 
              variant="primary" 
              onClick={handleSubmit}
              loading={isLoading}
              className="flex-1"
            >
              Confirm Booking
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};
