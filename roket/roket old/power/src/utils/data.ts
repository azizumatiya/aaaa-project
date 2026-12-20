// src/utils/data.ts
import { ServiceCategory, ServiceProvider } from '@/types/service';

// Static categories data
export const categoriesData: ServiceCategory[] = [
  {
    id: "1",
    name: "Plumber",
    icon: "wrench",
    description: "Water line and plumbing services.",
    providerCount: 50,
    averagePrice: "$50",
    serviceKey: "plumber"
  },
  {
    id: "2",
    name: "Home Cleaning",
    icon: "broom",
    description: "Professional home cleaning services.",
    providerCount: 120,
    averagePrice: "$75",
    serviceKey: "home-cleaning"
  },
  {
    id: "3",
    name: "Electrician",
    icon: "lightbulb",
    description: "Electrical work and maintenance.",
    providerCount: 80,
    averagePrice: "$60",
    serviceKey: "electrician"
  },
  {
    id: "4",
    name: "Salon",
    icon: "cut",
    description: "Beauty and haircut services.",
    providerCount: 200,
    averagePrice: "$30",
    serviceKey: "salon"
  },
];

// Static data for providers
export const providersData: Record<string, ServiceProvider[]> = {
  plumber: [
    { id: 1, name: 'Raju Plumber', rating: 4.8, price: 50, location: 'Downtown', specialties: ['Pipe Repair', 'Installation'] },
    { id: 2, name: 'Amit Plumbing', rating: 4.5, price: 45, location: 'Suburb', specialties: ['Leak Detection', 'Maintenance'] },
    { id: 3, name: 'Sanjay Works', rating: 4.9, price: 55, location: 'Westside', specialties: ['Emergency Services', 'Renovation'] }
  ],
  'home-cleaning': [
    { id: 4, name: 'Meena Cleaners', rating: 4.7, price: 75, location: 'Downtown', specialties: ['Deep Cleaning', 'Move-in/Move-out'] },
    { id: 5, name: 'Rita Home', rating: 4.6, price: 65, location: 'Eastside', specialties: ['Regular Cleaning', 'Office Cleaning'] },
    { id: 6, name: 'Sunita Service', rating: 4.9, price: 80, location: 'Suburb', specialties: ['Eco-friendly Cleaning', 'Post-renovation'] }
  ],
  electrician: [
    { id: 7, name: 'Govind Electrician', rating: 4.8, price: 60, location: 'Westside', specialties: ['Wiring', 'Panel Upgrades'] },
    { id: 8, name: 'Ravi Wiring', rating: 4.4, price: 55, location: 'Downtown', specialties: ['Lighting', 'Home Automation'] },
    { id: 9, name: 'Kiran Lights', rating: 4.7, price: 65, location: 'Eastside', specialties: ['Emergency Repairs', 'Commercial'] }
  ],
  salon: [
    { id: 10, name: 'Lakshmi Salon', rating: 4.9, price: 30, location: 'Downtown', specialties: ['Hair Styling', 'Coloring'] },
    { id: 11, name: 'Rohit Hair', rating: 4.6, price: 25, location: 'Suburb', specialties: ['Men\'s Cuts', 'Beard Trimming'] },
    { id: 12, name: 'Priya Beauty', rating: 4.8, price: 35, location: 'Westside', specialties: ['Bridal Makeup', 'Skincare'] }
  ]
};