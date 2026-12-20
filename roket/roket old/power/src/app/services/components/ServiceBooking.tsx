// src/app/services/components/ServiceBooking.tsx
"use client";

import React, { useState, useEffect } from "react";
import { categoriesData, providersData } from "@/utils/data";

// Import components
import CategoryCard from "./CategoryCard";
import Stepper from "./Stepper";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import Step5 from "./Step5";

// Import types
import { ServiceCategory, ServiceProvider } from "@/types/service";

export default function ServiceBooking() {
  // State Management
  const [currentView, setCurrentView] = useState<'grid' | 'stepper'>('grid');
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [selectedServiceKey, setSelectedServiceKey] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<ServiceProvider | null>(null);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [time, setTime] = useState('10:00 AM');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('online');
  const [searchTerm, setSearchTerm] = useState('');
  const [filtered, setFiltered] = useState<ServiceCategory[]>(categoriesData);
  const [sortBy, setSortBy] = useState('rating');
  const [locationFilter, setLocationFilter] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  
  // Mock booked slots for demonstration
  const [bookedSlots] = useState([
    { date: new Date(Date.now() + 86400000).toISOString().split('T')[0], time: '10:00 AM' },
    { date: new Date(Date.now() + 86400000).toISOString().split('T')[0], time: '02:00 PM' },
    { date: new Date(Date.now() + 172800000).toISOString().split('T')[0], time: '11:00 AM' },
  ]);

  // Handlers
  const handleSelectCategory = (cat: ServiceCategory) => {
    setSelectedCategory(cat);
    setSelectedServiceKey(cat.serviceKey);
    setCurrentView('stepper');
    setCurrentStep(1);
  };

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const resetForm = () => {
    setCurrentView('grid');
    setCurrentStep(1);
    setSelectedCategory(null);
    setSelectedServiceKey('');
    setDescription('');
    setAddress('');
    setSelectedProvider(null);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDate(tomorrow.toISOString().split('T')[0]);
    setTime('10:00 AM');
    setNotes('');
    setPaymentMethod('online');
    setSearchTerm('');
    setFiltered(categoriesData);
    setSortBy('rating');
    setLocationFilter('');
    setPromoCode('');
    setDiscount(0);
  };

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === 'FIRST10') {
      setDiscount(10);
    } else if (promoCode.toUpperCase() === 'SAVE20') {
      setDiscount(20);
    } else {
      setDiscount(0);
      alert('Invalid promo code');
    }
  };

  // Effects
  useEffect(() => {
    const results = categoriesData.filter(cat =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(results);
  }, [searchTerm]);

  // Render: Category Grid View
  if (currentView === 'grid') {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Popular Service Categories</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto mt-4">
              Explore our most requested services from verified professionals.
            </p>
          </div>
          <div className="max-w-md mx-auto mb-10">
            <div className="relative">
              <input
                type="text"
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none shadow-sm"
              />
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.length === 0 ? (
              <div className="col-span-full text-center text-gray-500 py-8">
                No categories found.
              </div>
            ) : (
              filtered.map((cat) => (
                <CategoryCard key={cat.id} category={cat} onSelect={handleSelectCategory} />
              ))
            )}
          </div>
        </div>
      </section>
    );
  }

  // Render: Stepper Views
  return (
    <section className="py-8 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto px-4">
        <Stepper currentStep={currentStep} />
        {currentStep === 1 && (
          <Step1
            description={description}
            onDescriptionChange={setDescription}
            address={address}
            onAddressChange={setAddress}
            onNext={nextStep}
          />
        )}
        {currentStep === 2 && (
          <Step2
            providers={providersData[selectedServiceKey] || []}
            selectedProvider={selectedProvider}
            onProviderSelect={setSelectedProvider}
            onNext={nextStep}
            sortBy={sortBy}
            onSortChange={setSortBy}
            locationFilter={locationFilter}
            onLocationFilterChange={setLocationFilter}
          />
        )}
        {currentStep === 3 && (
          <Step3
            date={date}
            onDateChange={setDate}
            time={time}
            onTimeChange={setTime}
            notes={notes}
            onNotesChange={setNotes}
            onNext={nextStep}
            bookedSlots={bookedSlots}
          />
        )}
        {currentStep === 4 && (
          <Step4
            selectedProvider={selectedProvider}
            paymentMethod={paymentMethod}
            onPaymentMethodChange={setPaymentMethod}
            onNext={nextStep}
            promoCode={promoCode}
            onPromoCodeChange={setPromoCode}
            discount={discount}
            onApplyPromo={applyPromoCode}
          />
        )}
        {currentStep === 5 && (
          <Step5
            selectedCategory={selectedCategory}
            selectedProvider={selectedProvider}
            date={date}
            time={time}
            address={address}
            description={description}
            paymentMethod={paymentMethod}
            discount={discount}
            onReset={resetForm}
          />
        )}
      </div>
    </section>
  );
}