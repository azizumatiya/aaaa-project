// src/app/services/components/Step4.tsx
import React from 'react';
import { ServiceProvider } from '@/types/service';

interface Step4Props {
  selectedProvider: ServiceProvider | null;
  paymentMethod: string;
  onPaymentMethodChange: (value: string) => void;
  onNext: () => void;
  promoCode: string;
  onPromoCodeChange: (value: string) => void;
  discount: number;
  onApplyPromo: () => void;
}

const Step4: React.FC<Step4Props> = ({ 
  selectedProvider, 
  paymentMethod, 
  onPaymentMethodChange, 
  onNext,
  promoCode,
  onPromoCodeChange,
  discount,
  onApplyPromo
}) => {
  const basePrice = selectedProvider?.price || 0;
  const discountedPrice = basePrice * (1 - discount / 100);
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Select Payment Method</h2>
      
      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-semibold text-gray-900">Service Fee:</h3>
          <span className="font-medium text-gray-900">${basePrice}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between items-center mb-1">
            <span className="text-gray-600">Discount ({discount}%):</span>
            <span className="font-medium text-green-600">-${(basePrice * discount / 100).toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-gray-900">Total Amount:</h3>
          <span className="font-bold text-lg text-blue-600">${discountedPrice.toFixed(2)}</span>
        </div>
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">Promo Code</label>
        <div className="flex">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => onPromoCodeChange(e.target.value)}
            placeholder="Enter promo code"
            className="flex-1 p-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={onApplyPromo}
            className="bg-gray-200 text-gray-800 px-4 py-3 rounded-r-lg font-medium hover:bg-gray-300 transition-colors"
          >
            Apply
          </button>
        </div>
        {discount > 0 && (
          <p className="text-green-600 text-sm mt-1">Promo code applied successfully!</p>
        )}
      </div>
      
      <div className="space-y-3 mb-6">
        {[
          { value: 'online', label: 'Online (Card/UPI)' },
          { value: 'offline', label: 'Offline (Cash)' },
          { value: 'cod', label: 'Pay After Work (COD)' }
        ].map((method) => (
          <label key={method.value} className="flex items-center cursor-pointer p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
            <input
              type="radio"
              value={method.value}
              checked={paymentMethod === method.value}
              onChange={(e) => onPaymentMethodChange(e.target.value)}
              className="mr-3"
            />
            <span>{method.label}</span>
          </label>
        ))}
      </div>
      
      {paymentMethod === 'online' && (
        <div className="space-y-3 mb-6 p-4 border border-gray-200 rounded-lg">
          <h3 className="font-medium text-gray-700 mb-2">Card Information</h3>
          <input placeholder="Card Number" className="w-full p-3 border rounded-lg" />
          <div className="grid grid-cols-2 gap-3">
            <input placeholder="MM/YY" className="p-3 border rounded-lg" />
            <input placeholder="CVV" className="p-3 border rounded-lg" />
          </div>
          <input placeholder="Name on Card" className="w-full p-3 border rounded-lg" />
        </div>
      )}
      
      {paymentMethod === 'offline' && (
        <div className="bg-yellow-50 p-4 rounded-lg mb-6">
          <p className="text-yellow-800">Pay in cash during service</p>
        </div>
      )}
      
      {paymentMethod === 'cod' && (
        <div className="bg-yellow-50 p-4 rounded-lg mb-6">
          <p className="text-yellow-800">Pay after work completion via cash/UPI</p>
        </div>
      )}
      
      <div className="text-center">
        <button
          onClick={onNext}
          className="bg-green-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default Step4;