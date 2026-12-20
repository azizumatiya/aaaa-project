// src/app/services/components/Step5.tsx
import React from 'react';
import { FaCheckCircle, FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa';
import { ServiceCategory, ServiceProvider } from '@/types/service';

interface Step5Props {
  selectedCategory: ServiceCategory | null;
  selectedProvider: ServiceProvider | null;
  date: string;
  time: string;
  address: string;
  description: string;
  paymentMethod: string;
  discount: number;
  onReset: () => void;
}

const Step5: React.FC<Step5Props> = ({ 
  selectedCategory, 
  selectedProvider, 
  date, 
  time, 
  address, 
  description, 
  paymentMethod,
  discount,
  onReset 
}) => {
  const basePrice = selectedProvider?.price || 0;
  const discountedPrice = basePrice * (1 - discount / 100);
  
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm text-center">
      <FaCheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Booking Complete!</h2>
      <p className="text-gray-600 mb-8">Your service is booked. Stay in touch with your provider.</p>
      
      <div className="bg-gray-50 p-6 rounded-lg mb-6 text-left">
        <h3 className="font-bold text-lg mb-4 text-center">Booking Summary</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <h4 className="font-semibold mb-3 text-gray-900 flex items-center"><FaBriefcase className="mr-2" />Service Details</h4>
            <p><strong>Service:</strong> {selectedCategory?.name}</p>
            <p><strong>Provider:</strong> {selectedProvider?.name}</p>
            <p><strong>Date:</strong> {date}</p>
            <p><strong>Time:</strong> {time}</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3 text-gray-900 flex items-center"><FaMapMarkerAlt className="mr-2" />More Details</h4>
            <p><strong>Address:</strong> {address}</p>
            <p><strong>Description:</strong> {description}</p>
            <p><strong>Payment Method:</strong> {paymentMethod.toUpperCase()}</p>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between mb-1">
            <span>Service Fee:</span>
            <span>${basePrice.toFixed(2)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between mb-1 text-green-600">
              <span>Discount ({discount}%):</span>
              <span>-${(basePrice * discount / 100).toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-lg">
            <span>Total Paid:</span>
            <span>${discountedPrice.toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={onReset}
          className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
        >
          Book Another Service
        </button>
        <button className="bg-white text-blue-500 border border-blue-500 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
          Download Receipt
        </button>
      </div>
    </div>
  );
};

export default Step5;