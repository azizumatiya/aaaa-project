'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Building2, Menu, X, ChevronDown, Search, PlusCircle, User, LogOut, Settings, Heart, Star, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

const categories = [
  { name: 'Electricians', icon: '⚡', href: '/technicians/electricians' },
  { name: 'Plumbers', icon: '🔧', href: '/technicians/plumbers' },
  { name: 'AC Technicians', icon: '❄️', href: '/technicians/ac-technicians' },
  { name: 'Carpenters', icon: '🔨', href: '/technicians/carpenters' },
  { name: 'Painters', icon: '🎨', href: '/technicians/painters' },
  { name: 'Mechanics', icon: '🚗', href: '/technicians/mechanics' },
  { name: 'Appliance Repair', icon: '🔌', href: '/technicians/appliance-repair' },
  { name: 'Cleaning Services', icon: '🧹', href: '/technicians/cleaning-services' },
  { name: 'Pest Control', icon: '🐛', href: '/technicians/pest-control' }
]

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false) // Simulate auth state

  return (
    <nav className="bg-white shadow-md border-b sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Wrench className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">TechFinder</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Home */}
            <Link 
              href="/" 
              className="text-gray-700 hover:text-orange-600 font-medium transition-colors"
            >
              Home
            </Link>

            {/* Categories Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center space-x-1 text-gray-700 hover:text-orange-600 font-medium transition-colors cursor-pointer">
                <span>Categories</span>
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <div className="grid grid-cols-2 gap-2 p-2">
                  {categories.map((category) => (
                    <DropdownMenuItem key={category.name} asChild>
                      <Link 
                        href={category.href}
                        className="flex items-center space-x-2 p-2 hover:bg-orange-50 rounded-lg transition-colors"
                      >
                        <span className="text-lg">{category.icon}</span>
                        <span>{category.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </div>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Quick Actions */}
            <Link href="/add-technician" className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              <PlusCircle className="h-4 w-4" />
              <span>Add Technician</span>
            </Link>

            <Link 
              href="/search-technicians" 
              className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </Link>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* User Menu */}
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 font-medium transition-colors cursor-pointer">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-orange-600" />
                  </div>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>My Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/my-technicians" className="flex items-center space-x-2">
                      <Wrench className="h-4 w-4" />
                      <span>My Technicians</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/technician-reviews" className="flex items-center space-x-2">
                      <Star className="h-4 w-4" />
                      <span>My Reviews</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/technician-settings" className="flex items-center space-x-2">
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="flex items-center space-x-2 text-red-600"
                    onClick={() => setIsLoggedIn(false)}
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="sm">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-6 mt-8">
                  {/* Mobile Logo */}
                  <div className="flex items-center space-x-2 pb-4 border-b">
                    <Wrench className="h-8 w-8 text-blue-600" />
                    <span className="text-xl font-bold text-gray-900">TechFinder</span>
                  </div>

                  {/* Mobile Navigation */}
                  <div className="space-y-4">
                    <Link 
                      href="/" 
                      className="block text-gray-700 hover:text-orange-600 font-medium transition-colors py-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Home
                    </Link>

                    {/* Mobile Categories */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900">Categories</h3>
                      <div className="grid grid-cols-2 gap-2">
                        {categories.map((category) => (
                          <Link
                            key={category.name}
                            href={category.href}
                            className="flex items-center space-x-2 p-2 text-sm text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            <span>{category.icon}</span>
                            <span>{category.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    {/* Mobile Quick Actions */}
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900">Quick Actions</h3>
                      <Link 
                        href="/add-business" 
                        className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <PlusCircle className="h-4 w-4" />
                        <span>Add Business</span>
                      </Link>
                      <Link 
                        href="/search" 
                        className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Search className="h-4 w-4" />
                        <span>Advanced Search</span>
                      </Link>
                    </div>

                    {/* Mobile Auth */}
                    {!isLoggedIn && (
                      <div className="space-y-3 pt-4 border-t">
                        <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button variant="outline" className="w-full">
                            Login
                          </Button>
                        </Link>
                        <Link href="/add-technician" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button className="w-full bg-blue-600 hover:bg-blue-700">
                            Register as Technician
                          </Button>
                        </Link>
                      </div>
                    )}

                    {/* Mobile User Menu */}
                    {isLoggedIn && (
                      <div className="space-y-2 pt-4 border-t">
                        <h3 className="font-semibold text-gray-900">My Account</h3>
                        <Link 
                          href="/dashboard" 
                          className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors py-2"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <User className="h-4 w-4" />
                          <span>Dashboard</span>
                        </Link>
                        <Link 
                          href="/favorites" 
                          className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors py-2"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <Heart className="h-4 w-4" />
                          <span>Favorites</span>
                        </Link>
                        <Link 
                          href="/reviews" 
                          className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-colors py-2"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <Star className="h-4 w-4" />
                          <span>My Reviews</span>
                        </Link>
                        <Button 
                          variant="outline" 
                          className="w-full text-red-600 hover:text-red-700"
                          onClick={() => {
                            setIsLoggedIn(false)
                            setIsMobileMenuOpen(false)
                          }}
                        >
                          <LogOut className="h-4 w-4 mr-2" />
                          Logout
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}