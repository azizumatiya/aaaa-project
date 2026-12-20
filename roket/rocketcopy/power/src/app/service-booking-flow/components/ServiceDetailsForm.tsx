'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
}

interface ServiceDetailsFormProps {
  onNext: (data: any) => void;
}

const ServiceDetailsForm = ({ onNext }: ServiceDetailsFormProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [urgency, setUrgency] = useState<string>('');
  const [budget, setBudget] = useState<string>('');
  const [location, setLocation] = useState<string>('');

  const serviceCategories: ServiceCategory[] = [
    {
      id: 'plumbing',
      name: 'Plumbing',
      icon: 'WrenchScrewdriverIcon',
      description: 'Repairs, installations, maintenance'
    },
    {
      id: 'electrical',
      name: 'Electrical',
      icon: 'BoltIcon',
      description: 'Wiring, outlets, lighting'
    },
    {
      id: 'hvac',
      name: 'HVAC',
      icon: 'FireIcon',
      description: 'Heating, cooling, ventilation'
    },
    {
      id: 'cleaning',
      name: 'Cleaning',
      icon: 'SparklesIcon',
      description: 'House, office, deep cleaning'
    },
    {
      id: 'handyman',
      name: 'Handyman',
      icon: 'BuildingOfficeIcon',
      description: 'General repairs, maintenance'
    },
    {
      id: 'landscaping',
      name: 'Landscaping',
      icon: 'HomeIcon',
      description: 'Lawn care, garden maintenance'
    }
  ];

  const urgencyOptions = [
    { value: 'asap', label: 'ASAP (Same Day)', extra: '+$50 rush fee' },
    { value: 'within-week', label: 'Within a Week', extra: 'Standard rate' },
    { value: 'flexible', label: 'Flexible Timing', extra: '10% discount' }
  ];

  const budgetRanges = [
    { value: 'under-100', label: 'Under $100' },
    { value: '100-300', label: '$100 - $300' },
    { value: '300-500', label: '$300 - $500' },
    { value: '500-1000', label: '$500 - $1,000' },
    { value: 'over-1000', label: 'Over $1,000' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCategory && description && urgency && budget && location) {
      onNext({
        category: selectedCategory,
        description,
        urgency,
        budget,
        location
      });
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">What service do you need?</h2>
        <p className="text-text-secondary">Tell us about your project to find the right professional</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Service Category Selection */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            Select Service Category *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {serviceCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 border rounded-lg text-left transition-all duration-200 hover:shadow-md ${
                  selectedCategory === category.id
                    ? 'border-primary bg-primary/5 shadow-md'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center space-x-3 mb-2">
                  <Icon 
                    name={category.icon as any} 
                    size={20} 
                    className={selectedCategory === category.id ? 'text-primary' : 'text-text-secondary'} 
                  />
                  <span className={`font-medium ${selectedCategory === category.id ? 'text-primary' : 'text-foreground'}`}>
                    {category.name}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{category.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Service Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-foreground mb-2">
            Describe Your Project *
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Please provide details about what you need done, any specific requirements, and the scope of work..."
            className="input min-h-[120px] resize-none"
            required
          />
          <p className="text-xs text-muted-foreground mt-1">
            Be specific to get accurate quotes and find the right professional
          </p>
        </div>

        {/* Location */}
        <div>
          <label htmlFor="location" className="block text-sm font-semibold text-foreground mb-2">
            Service Location *
          </label>
          <div className="relative">
            <Icon name="MapPinIcon" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter your address or zip code"
              className="input pl-10"
              required
            />
          </div>
        </div>

        {/* Urgency */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            When do you need this done? *
          </label>
          <div className="space-y-2">
            {urgencyOptions.map((option) => (
              <label key={option.value} className="flex items-center p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors duration-200">
                <input
                  type="radio"
                  name="urgency"
                  value={option.value}
                  checked={urgency === option.value}
                  onChange={(e) => setUrgency(e.target.value)}
                  className="w-4 h-4 text-primary border-border focus:ring-primary"
                />
                <div className="ml-3 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{option.label}</span>
                    <span className="text-xs text-muted-foreground">{option.extra}</span>
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Budget Range */}
        <div>
          <label className="block text-sm font-semibold text-foreground mb-3">
            What's your budget range? *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {budgetRanges.map((range) => (
              <button
                key={range.value}
                type="button"
                onClick={() => setBudget(range.value)}
                className={`p-3 border rounded-lg text-sm font-medium transition-all duration-200 ${
                  budget === range.value
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border text-foreground hover:border-primary/50 hover:bg-muted/50'
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={!selectedCategory || !description || !urgency || !budget || !location}
            className="w-full btn-primary px-6 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <span>Find Matching Providers</span>
            <Icon name="ArrowRightIcon" size={20} />
          </button>
        </div>
      </form>
    </div>
  );
};

export default ServiceDetailsForm;