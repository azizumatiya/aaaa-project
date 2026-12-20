// src/types/service.ts
export interface ServiceCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  providerCount: number;
  averagePrice: string;
  serviceKey: string;
}

export interface ServiceProvider {
  id: number;
  name: string;
  rating: number;
  price: number;
  location: string;
  specialties: string[];
}