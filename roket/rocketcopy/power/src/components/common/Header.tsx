'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

// આયકોન નામો માટે ટાઇપ ડિફાઇન કરો
type IconName = 
  | 'MagnifyingGlassIcon'
  | 'UserGroupIcon'
  | 'ChartBarIcon'
  | 'BriefcaseIcon'
  | 'ArrowRightOnRectangleIcon'
  | 'EllipsisHorizontalIcon'
  | 'CogIcon'
  | 'QuestionMarkCircleIcon'
  | 'AdjustmentsHorizontalIcon'
  | 'XMarkIcon'
  | 'Bars3Icon'
  | 'UserIcon'
  | 'LockIcon'
  | 'EyeIcon'
  | 'EyeSlashIcon';

// નેવિગેશન આઇટમ માટે ઇન્ટરફેસ બનાવો
interface NavigationItem {
  name: string;
  href: string;
  icon: IconName;
}

// વપરાશકર્તા ઇન્ટરફેસ
interface User {
  fullName: string;
  email: string;
  role: 'admin' | 'technician' | 'customer';
}

interface HeaderProps {
  className?: string;
}

const Header = ({ className = '' }: HeaderProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check if user is logged in
    const checkAuthStatus = () => {
      try {
        const currentUser = localStorage.getItem('currentUser');
        if (currentUser) {
          const userData = JSON.parse(currentUser);
          setUser(userData);
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // નેવિગેશન આઇટમ્સ એરે ડિફાઇન કરો
  const navigationItems: NavigationItem[] = [
    { name: 'Find Services', href: '/service-booking-flow', icon: 'MagnifyingGlassIcon' },
    { name: 'services', href: '/services', icon: 'UserGroupIcon' },
    { name: 'Customer Dashboard', href: '/customer-dashboard', icon: 'ChartBarIcon' },
    { name: 'Provider Dashboard', href: '/provider-dashboard', icon: 'BriefcaseIcon' },
  ];

  const moreMenuItems: NavigationItem[] = [
    { name: 'Admin Dashboard', href: '/admin-dashboard', icon: 'CogIcon' },
    { name: 'Help Center', href: '/help', icon: 'QuestionMarkCircleIcon' },
    { name: 'Settings', href: '/settings', icon: 'AdjustmentsHorizontalIcon' },
  ];

  // લોગિન લિંક આઇટમ અલગ રીતે ડિફાઇન કરો
  const loginItem: NavigationItem = {
    name: 'Sign In',
    href: '/auth/login',
    icon: 'ArrowRightOnRectangleIcon'
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('rememberedUser');
      setUser(null);
      router.push('/auth/login');
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  const getDashboardLink = (role: string) => {
    switch(role) {
      case 'admin':
        return '/admin-dashboard';
      case 'technician':
        return '/provider-dashboard';
      case 'customer':
        return '/customer-dashboard';
      default:
        return '/customer-dashboard';
    }
  };

  if (isLoading) {
    return (
      <header className={`bg-card border-b border-border shadow-sm sticky top-0 z-50 ${className}`}>
        <div className="w-full">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            {/* Logo */}
            <div className="flex items-center">
              <Link href="/homepage" className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-white"
                    fill="currentColor"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <div className="hidden sm:block">
                  <span className="text-xl font-bold text-foreground font-inter">ServiceHub</span>
                  <span className="text-xl font-bold text-primary font-inter ml-1">Pro</span>
                </div>
              </Link>
            </div>
            {/* Loading skeleton */}
            <div className="animate-pulse">
              <div className="h-8 w-8 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`bg-card border-b border-border shadow-sm sticky top-0 z-50 ${className}`}>
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/homepage" className="flex items-center space-x-2 hover:opacity-80 transition-opacity duration-200">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold text-foreground font-inter">ServiceHub</span>
                <span className="text-xl font-bold text-primary font-inter ml-1">Pro</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-primary hover:bg-muted rounded-md transition-all duration-200"
              >
                <Icon name={item.icon} size={16} className="text-current" />
                <span>{item.name}</span>
              </Link>
            ))}
            
            {/* More Menu */}
            <div className="relative group">
              <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-primary hover:bg-muted rounded-md transition-all duration-200">
                <Icon name="EllipsisHorizontalIcon" size={16} className="text-current" />
                <span>More</span>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-md shadow-modal opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="py-1">
                  {moreMenuItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-2 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200"
                    >
                      <Icon name={item.icon} size={16} className="text-current" />
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            {user ? (
              <>
                {/* User Menu */}
                <div className="relative group">
                  <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-text-primary hover:text-primary hover:bg-muted rounded-md transition-all duration-200">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-semibold">
                        {user.fullName.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <span>{user.fullName}</span>
                  </button>
                  
                  {/* User Dropdown */}
                  <div className="absolute right-0 mt-2 w-56 bg-popover border border-border rounded-md shadow-modal opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-1">
                      <div className="px-4 py-2 border-b border-border">
                        <p className="text-sm font-medium text-popover-foreground">{user.fullName}</p>
                        <p className="text-xs text-popover-foreground/60">{user.email}</p>
                        <p className="text-xs text-popover-foreground/60 capitalize">{user.role}</p>
                      </div>
                      <Link
                        href={getDashboardLink(user.role)}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200"
                      >
                        <Icon name="ChartBarIcon" size={16} className="text-current" />
                        <span>Dashboard</span>
                      </Link>
                      <Link
                        href="/settings"
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200"
                      >
                        <Icon name="AdjustmentsHorizontalIcon" size={16} className="text-current" />
                        <span>Settings</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200 w-full text-left"
                      >
                        <Icon name="ArrowRightOnRectangleIcon" size={16} className="text-current" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                {/* લોગિન લિંક અલગ રીતે ઉમેડો */}
                <Link
                  href={loginItem.href}
                  className="flex items-center space-x-2 px-4 py-2 text-sm font-semibold text-text-primary hover:text-primary transition-colors duration-200"
                >
                  <Icon name={loginItem.icon} size={16} className="text-current" />
                  <span>{loginItem.name}</span>
                </Link>
                
                <Link
                  href="/auth/register"
                  className="px-4 py-2 bg-brand-accent hover:bg-brand-accent/90 text-white text-sm font-semibold rounded-md transition-all duration-200 hover:scale-105"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-md text-text-secondary hover:text-primary hover:bg-muted transition-all duration-200"
            aria-label="Toggle mobile menu"
          >
            <Icon 
              name={isMobileMenuOpen ? "XMarkIcon" : "Bars3Icon"} 
              size={24} 
              className="text-current" 
            />
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-card animate-slide-up">
            <div className="px-4 py-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center space-x-3 px-3 py-3 text-base font-medium text-text-secondary hover:text-primary hover:bg-muted rounded-md transition-all duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Icon name={item.icon} size={20} className="text-current" />
                  <span>{item.name}</span>
                </Link>
              ))}
              
              <div className="border-t border-border pt-4 mt-4">
                <div className="text-xs font-semibold text-text-secondary uppercase tracking-wide px-3 mb-2">
                  More Options
                </div>
                {moreMenuItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center space-x-3 px-3 py-3 text-base font-medium text-text-secondary hover:text-primary hover:bg-muted rounded-md transition-all duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon name={item.icon} size={20} className="text-current" />
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
              
              <div className="border-t border-border pt-4 mt-4 space-y-2">
                {user ? (
                  <>
                    <div className="px-3 py-3">
                      <p className="text-sm font-medium text-text-primary">{user.fullName}</p>
                      <p className="text-xs text-text-secondary">{user.email}</p>
                      <p className="text-xs text-text-secondary capitalize">{user.role}</p>
                    </div>
                    <Link
                      href={getDashboardLink(user.role)}
                      className="flex items-center space-x-3 px-3 py-3 text-base font-medium text-text-primary hover:text-primary hover:bg-muted rounded-md transition-all duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon name="ChartBarIcon" size={20} className="text-current" />
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      href="/settings"
                      className="flex items-center space-x-3 px-3 py-3 text-base font-medium text-text-primary hover:text-primary hover:bg-muted rounded-md transition-all duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon name="AdjustmentsHorizontalIcon" size={20} className="text-current" />
                      <span>Settings</span>
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 px-3 py-3 text-base font-medium text-text-primary hover:text-primary hover:bg-muted rounded-md transition-all duration-200 w-full text-left"
                    >
                      <Icon name="ArrowRightOnRectangleIcon" size={20} className="text-current" />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <>
                    {/* લોગિન લિંક અલગ રીતે ઉમેડો */}
                    <Link
                      href={loginItem.href}
                      className="flex items-center space-x-3 px-3 py-3 text-base font-medium text-center text-text-primary hover:text-primary hover:bg-muted rounded-md transition-all duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Icon name={loginItem.icon} size={20} className="text-current" />
                      <span>{loginItem.name}</span>
                    </Link>
                    
                    <Link
                      href="/auth/register"
                      className="block w-full px-3 py-3 bg-brand-accent hover:bg-brand-accent/90 text-white text-base font-semibold text-center rounded-md transition-all duration-200"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;