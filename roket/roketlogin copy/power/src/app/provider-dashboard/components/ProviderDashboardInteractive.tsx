'use client';

import React, { useState, useEffect } from 'react';
import DashboardStats from './DashboardStats';
import LeadManagement from './LeadManagement';
import EarningsOverview from './EarningsOverview';
import AvailabilityCalendar from './AvailabilityCalendar';
import ProfileProgress from './ProfileProgress';
import NotificationCenter from './NotificationCenter';
import Icon from '@/components/ui/AppIcon';

interface ProviderDashboardInteractiveProps {
  className?: string;
}

const ProviderDashboardInteractive = ({ className = '' }: ProviderDashboardInteractiveProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className={`min-h-screen bg-background ${className}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded-lg"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-96 bg-muted rounded-lg"></div>
              <div className="h-96 bg-muted rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'ChartBarIcon' },
    { id: 'leads', name: 'Leads', icon: 'BriefcaseIcon' },
    { id: 'earnings', name: 'Earnings', icon: 'CurrencyDollarIcon' },
    { id: 'calendar', name: 'Calendar', icon: 'CalendarIcon' },
    { id: 'profile', name: 'Profile', icon: 'UserIcon' },
    { id: 'notifications', name: 'Notifications', icon: 'BellIcon' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <DashboardStats />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <LeadManagement />
              <div className="space-y-8">
                <ProfileProgress />
                <NotificationCenter />
              </div>
            </div>
          </div>
        );
      case 'leads':
        return <LeadManagement />;
      case 'earnings':
        return <EarningsOverview />;
      case 'calendar':
        return <AvailabilityCalendar />;
      case 'profile':
        return <ProfileProgress />;
      case 'notifications':
        return <NotificationCenter />;
      default:
        return (
          <div className="space-y-8">
            <DashboardStats />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <LeadManagement />
              <div className="space-y-8">
                <ProfileProgress />
                <NotificationCenter />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Provider Dashboard</h1>
              <p className="text-text-secondary mt-2">
                Manage your business, track earnings, and grow your customer base
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors duration-200">
                <Icon name="PlusIcon" size={16} />
                <span className="hidden sm:inline">Quick Action</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="border-b border-border">
            <nav className="-mb-px flex space-x-8 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-foreground hover:border-border'
                  }`}
                >
                  <Icon name={tab.icon as any} size={16} />
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};

export default ProviderDashboardInteractive;