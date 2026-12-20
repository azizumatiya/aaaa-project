// src/app/services/components/Step1.tsx
import React from 'react';

interface Step1Props {
  description: string;
  onDescriptionChange: (value: string) => void;
  address: string;
  onAddressChange: (value: string) => void;
  onNext: () => void;
}

const Step1: React.FC<Step1Props> = ({ 
  description, 
  onDescriptionChange, 
  address, 
  onAddressChange, 
  onNext 
}) => (
  <div className="bg-white rounded-xl p-6 shadow-sm">
    <h2 className="text-2xl font-bold mb-4 text-gray-900">Tell Us What You Need</h2>
    <textarea
      value={description}
      onChange={(e) => onDescriptionChange(e.target.value)}
      placeholder="e.g., Fix water leakage"
      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-4"
      rows={4}
    />
    <input
      type="text"
      value={address}
      onChange={(e) => onAddressChange(e.target.value)}
      placeholder="Enter your address"
      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-6"
    />
    <div className="text-center">
      <button
        onClick={onNext}
        className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
      >
        Next
      </button>
    </div>
  </div>
);

export default Step1;