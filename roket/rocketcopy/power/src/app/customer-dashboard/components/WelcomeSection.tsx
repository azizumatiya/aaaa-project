import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface WelcomeSectionProps {
  customerName: string;
  totalBookings: number;
  activeBookings: number;
  favoriteProviders: number;
}

const WelcomeSection = ({ customerName, totalBookings, activeBookings, favoriteProviders }: WelcomeSectionProps) => {
  return (
    <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-white mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
        <div className="flex items-center space-x-4 mb-4 lg:mb-0">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_166fe784e-1762249185050.png"
              alt="Professional headshot of smiling man with short brown hair in business attire"
              className="w-14 h-14 rounded-full object-cover" 
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {customerName}!</h1>
            <p className="text-white/80">Manage your services and track your bookings</p>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold">{totalBookings}</div>
            <div className="text-sm text-white/80">Total Bookings</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{activeBookings}</div>
            <div className="text-sm text-white/80">Active Services</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{favoriteProviders}</div>
            <div className="text-sm text-white/80">Favorite Providers</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;