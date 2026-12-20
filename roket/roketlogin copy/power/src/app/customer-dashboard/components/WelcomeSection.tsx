"use client";

import React, { useEffect, useState } from "react";
import AppImage from "@/components/ui/AppImage";

interface UserType {
  name: string;
  email: string;
}

const WelcomeSection = () => {
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);

  // 👉 Listen for localStorage changes to re-fetch user data (e.g., after profile edit)
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'currentUser') {
        loadUser();
      }
    };

    const loadUser = () => {
      try {
        const currentUser = localStorage.getItem("currentUser");
        if (currentUser) {
          const parsedUser = JSON.parse(currentUser);
          // Map to UserType with fallback
          setUser({
            name: parsedUser.fullName || parsedUser.profile?.name || parsedUser.email?.split('@')[0] || 'User',
            email: parsedUser.email || parsedUser.profile?.email || ''
          });
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Error loading user:", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    // Initial load
    loadUser();

    // Listen for changes
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  if (loading || !user) {
    return (
      <div className="p-6 bg-gradient-to-r from-primary to-secondary rounded-xl text-white">
        Loading...
      </div>
    );
  }

  // Static data — (Replace with your real booking data)
  const totalBookings = 12;
  const activeBookings = 3;
  const favoriteProviders = 5;

  return (
    <div className="bg-gradient-to-r from-primary to-secondary rounded-xl p-6 text-white mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
        
        {/* Left — user image + welcome */}
        <div className="flex items-center space-x-4 mb-4 lg:mb-0">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_166fe784e-1762249185050.png"
              alt="User profile"
              className="w-14 h-14 rounded-full object-cover"
            />
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {user.name}!
            </h1>
            <p className="text-white/80">Manage your services and track your bookings</p>
          </div>
        </div>

        {/* Right — stats */}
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