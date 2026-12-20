// src/app/services/components/Step2.tsx
import React from 'react';
import { FaSearch, FaStar } from 'react-icons/fa';
import { ServiceProvider } from '@/types/service';

interface Step2Props {
  providers: ServiceProvider[];
  selectedProvider: ServiceProvider | null;
  onProviderSelect: (provider: ServiceProvider) => void;
  onNext: () => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  locationFilter: string;
  onLocationFilterChange: (value: string) => void;
}

const Step2: React.FC<Step2Props> = ({ 
  providers, 
  selectedProvider, 
  onProviderSelect, 
  onNext,
  sortBy,
  onSortChange,
  locationFilter,
  onLocationFilterChange
}) => {
  // Filter and sort providers
  const filteredProviders = providers
    .filter(provider => {
      if (locationFilter && provider.location !== locationFilter) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Choose Your Professional</h2>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <input
              type="text"
              placeholder="Search providers..."
              className="w-full p-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
        
        <div className="flex gap-4">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="rating">Sort by Rating</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
          
          <select
            value={locationFilter}
            onChange={(e) => onLocationFilterChange(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Locations</option>
            <option value="Downtown">Downtown</option>
            <option value="Suburb">Suburb</option>
            <option value="Westside">Westside</option>
            <option value="Eastside">Eastside</option>
          </select>
        </div>
      </div>
      
      <ul className="space-y-3">
        {filteredProviders?.map((provider) => (
          <li
            key={provider.id}
            onClick={() => onProviderSelect(provider)}
            className={`p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors ${
              selectedProvider?.id === provider.id ? 'bg-blue-50 border-blue-300' : ''
            }`}
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4">
                {provider.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h4 className="font-semibold text-gray-900">{provider.name}</h4>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {provider.location}
                  </span>
                </div>
                <div className="flex items-center mt-1">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < Math.floor(provider.rating) ? 'fill-current' : 'text-gray-300'} />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">Rating: {provider.rating}</span>
                </div>
                <p className="text-sm text-gray-600">Price: ${provider.price}/hour</p>
              </div>
            </div>
          </li>
        )) || <p className="text-gray-500">No providers available.</p>}
      </ul>
      <div className="text-center mt-6">
        <button
          onClick={onNext}
          disabled={!selectedProvider}
          className="bg-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Step2;