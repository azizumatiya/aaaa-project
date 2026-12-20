'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

interface Provider {
  id: string;
  name: string;
  image: string;
  alt: string;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  responseTime: string;
  distance: string;
  hourlyRate: number;
  specialties: string[];
  isVerified: boolean;
  isOnline: boolean;
  badges: string[];
  description: string;
}

interface ProviderSelectionProps {
  onNext: (providerId: string) => void;
  onBack: () => void;
}

const ProviderSelection = ({ onNext, onBack }: ProviderSelectionProps) => {
  const [selectedProvider, setSelectedProvider] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('rating');

  const providers: Provider[] = [
  {
    id: 'provider-1',
    name: 'Mike Johnson Plumbing',
    image: "https://images.unsplash.com/photo-1659353591742-9fa64d94738e",
    alt: 'Professional plumber Mike Johnson in blue work uniform smiling at camera',
    rating: 4.9,
    reviewCount: 127,
    completedJobs: 340,
    responseTime: '< 1 hour',
    distance: '2.3 miles',
    hourlyRate: 85,
    specialties: ['Emergency Repairs', 'Pipe Installation', 'Water Heaters'],
    isVerified: true,
    isOnline: true,
    badges: ['Top Rated', 'Quick Response'],
    description: 'Licensed plumber with 15+ years experience. Specializing in residential and commercial plumbing solutions.'
  },
  {
    id: 'provider-2',
    name: 'Sarah\'s Reliable Plumbing',
    image: "https://images.unsplash.com/photo-1732660513320-a6b489f3fece",
    alt: 'Female plumber Sarah in professional work attire holding plumbing tools',
    rating: 4.8,
    reviewCount: 89,
    completedJobs: 210,
    responseTime: '2 hours',
    distance: '3.7 miles',
    hourlyRate: 75,
    specialties: ['Leak Detection', 'Drain Cleaning', 'Fixture Installation'],
    isVerified: true,
    isOnline: true,
    badges: ['Eco-Friendly', 'Same Day Service'],
    description: 'Certified plumber focused on sustainable solutions and excellent customer service.'
  },
  {
    id: 'provider-3',
    name: 'Rodriguez Brothers Plumbing',
    image: "https://images.unsplash.com/photo-1549149680-5d66e5b319e5",
    alt: 'Hispanic plumber with beard in company uniform standing next to service van',
    rating: 4.7,
    reviewCount: 156,
    completedJobs: 425,
    responseTime: '1.5 hours',
    distance: '4.2 miles',
    hourlyRate: 70,
    specialties: ['Sewer Lines', 'Commercial Plumbing', 'Remodeling'],
    isVerified: true,
    isOnline: false,
    badges: ['Family Business', 'Insurance Covered'],
    description: 'Family-owned business serving the community for over 20 years with comprehensive plumbing services.'
  },
  {
    id: 'provider-4',
    name: 'Elite Plumbing Solutions',
    image: "https://images.unsplash.com/photo-1659353590896-3ad327ec4b42",
    alt: 'Professional plumber in clean uniform with tool belt and clipboard',
    rating: 4.6,
    reviewCount: 203,
    completedJobs: 580,
    responseTime: '3 hours',
    distance: '5.1 miles',
    hourlyRate: 95,
    specialties: ['Luxury Fixtures', 'Smart Home Integration', 'Renovations'],
    isVerified: true,
    isOnline: true,
    badges: ['Premium Service', 'Warranty Included'],
    description: 'High-end plumbing services specializing in luxury installations and smart home integration.'
  }];


  const sortOptions = [
  { value: 'rating', label: 'Highest Rated' },
  { value: 'price', label: 'Lowest Price' },
  { value: 'distance', label: 'Closest to You' },
  { value: 'response', label: 'Fastest Response' }];


  const handleProviderSelect = (providerId: string) => {
    setSelectedProvider(providerId);
  };

  const handleContinue = () => {
    if (selectedProvider) {
      onNext(selectedProvider);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">Choose Your Provider</h2>
        <p className="text-text-secondary">Select from verified professionals in your area</p>
      </div>

      {/* Sort and Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-3 sm:space-y-0">
        <div className="flex items-center space-x-2">
          <Icon name="FunnelIcon" size={20} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input py-1 px-2 text-sm">

            {sortOptions.map((option) =>
            <option key={option.value} value={option.value}>
                {option.label}
              </option>
            )}
          </select>
        </div>
        <div className="text-sm text-muted-foreground">
          {providers.length} providers available
        </div>
      </div>

      {/* Provider List */}
      <div className="space-y-4 mb-6">
        {providers.map((provider) =>
        <div
          key={provider.id}
          onClick={() => handleProviderSelect(provider.id)}
          className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
          selectedProvider === provider.id ?
          'border-primary bg-primary/5 shadow-md' :
          'border-border hover:border-primary/50'}`
          }>

            <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
              {/* Provider Image and Basic Info */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <AppImage
                  src={provider.image}
                  alt={provider.alt}
                  className="w-16 h-16 rounded-full object-cover" />

                  {provider.isOnline &&
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-2 border-white flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                }
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-semibold text-foreground">{provider.name}</h3>
                    {provider.isVerified &&
                  <Icon name="CheckBadgeIcon" size={16} className="text-primary" />
                  }
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="StarIcon" size={14} className="text-warning fill-current" />
                      <span>{provider.rating}</span>
                      <span>({provider.reviewCount})</span>
                    </div>
                    <span>•</span>
                    <span>{provider.completedJobs} jobs</span>
                    <span>•</span>
                    <span>{provider.distance}</span>
                  </div>
                </div>
              </div>

              {/* Provider Details */}
              <div className="flex-1 lg:ml-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-text-secondary mb-2">{provider.description}</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {provider.specialties.slice(0, 3).map((specialty) =>
                    <span
                      key={specialty}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full">

                          {specialty}
                        </span>
                    )}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {provider.badges.map((badge) =>
                    <span
                      key={badge}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium">

                          {badge}
                        </span>
                    )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Hourly Rate:</span>
                      <span className="font-semibold text-foreground">${provider.hourlyRate}/hr</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Response Time:</span>
                      <span className="text-sm text-foreground">{provider.responseTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Status:</span>
                      <span className={`text-sm font-medium ${provider.isOnline ? 'text-success' : 'text-warning'}`}>
                        {provider.isOnline ? 'Available Now' : 'Busy'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Selection Indicator */}
              <div className="flex items-center">
                <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                selectedProvider === provider.id ?
                'border-primary bg-primary' : 'border-border'}`
                }>

                  {selectedProvider === provider.id &&
                <Icon name="CheckIcon" size={14} className="text-primary-foreground" />
                }
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row sm:justify-between space-y-3 sm:space-y-0 sm:space-x-4">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-border text-foreground rounded-lg font-semibold hover:bg-muted transition-colors duration-200 flex items-center justify-center space-x-2">

          <Icon name="ArrowLeftIcon" size={20} />
          <span>Back to Details</span>
        </button>
        <button
          onClick={handleContinue}
          disabled={!selectedProvider}
          className="btn-primary px-6 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2">

          <span>Continue to Scheduling</span>
          <Icon name="ArrowRightIcon" size={20} />
        </button>
      </div>
    </div>);

};

export default ProviderSelection;