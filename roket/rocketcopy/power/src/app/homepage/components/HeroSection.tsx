import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  onSearchClick: () => void;
}

const HeroSection = ({ onSearchClick }: HeroSectionProps) => {
  return (
    <section className="relative bg-gradient-to-br from-primary via-brand-primary to-secondary min-h-[600px] flex items-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              <Icon name="CheckBadgeIcon" size={16} className="mr-2" />
              Trusted by 50,000+ customers nationwide
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Find Verified
              <span className="block text-accent"> Local Professionals</span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl">
              Connect with trusted, background-checked service providers in your area. 
              From home repairs to business services - quality guaranteed.
            </p>
            
            {/* Search CTA */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={onSearchClick}
                className="flex-1 sm:flex-none bg-accent hover:bg-accent/90 text-gray-800 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Find Services Now
              </button>
              <button className="flex-1 sm:flex-none bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 border border-white/30">
                Join as Provider
              </button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-white/80 text-sm">
              <div className="flex items-center">
                <Icon name="ShieldCheckIcon" size={20} className="mr-2 text-accent" />
                Background Verified
              </div>
              <div className="flex items-center">
                <Icon name="ClockIcon" size={20} className="mr-2 text-accent" />
                Same-Day Service
              </div>
              <div className="flex items-center">
                <Icon name="StarIcon" size={20} className="mr-2 text-accent" />
                4.9/5 Average Rating
              </div>
            </div>
          </div>
          
          {/* Right Content - Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
              <div className="text-3xl font-bold text-accent mb-2">50K+</div>
              <div className="text-sm opacity-90">Happy Customers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
              <div className="text-3xl font-bold text-accent mb-2">5K+</div>
              <div className="text-sm opacity-90">Verified Providers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
              <div className="text-3xl font-bold text-accent mb-2">98%</div>
              <div className="text-sm opacity-90">Completion Rate</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-white">
              <div className="text-3xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm opacity-90">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;