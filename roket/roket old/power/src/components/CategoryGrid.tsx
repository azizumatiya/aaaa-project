// src/components/CategoryGrid.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Icon from "@/components/ui/AppIcon";

const API_BASE_URL = "http://127.0.0.1:5000/api";

interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  providerCount: number;
  averagePrice: string;
  href?: string;
}

const generateSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
};

export default function CategoryGrid() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [filtered, setFiltered] = useState<Category[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/categories`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data: Category[] = await response.json();
        
        // For each category, fetch the provider count and average price
        const categoriesWithStats = await Promise.all(
          data.map(async (cat) => {
            try {
              const providersResponse = await fetch(`${API_BASE_URL}/providers?category=${cat.id}`);
              if (providersResponse.ok) {
                const providersData = await providersResponse.json();
                const providers = providersData.data || [];
                
                // Calculate provider count
                const providerCount = providers.length;
                
                // Calculate average price
                let totalPrice = 0;
                let priceCount = 0;
                
                providers.forEach((provider) => {
                  if (provider.pricing && provider.pricing.length > 0) {
                    provider.pricing.forEach((priceItem: any) => {
                      totalPrice += priceItem.price;
                      priceCount++;
                    });
                  }
                });
                
                const averagePrice = priceCount > 0 
                  ? `₹${Math.round(totalPrice / priceCount)}` 
                  : "Contact for price";
                
                return {
                  ...cat,
                  providerCount,
                  averagePrice,
                  href: `/services/${generateSlug(cat.name)}`
                };
              } else {
                return {
                  ...cat,
                  providerCount: 0,
                  averagePrice: "Contact for price",
                  href: `/services/${generateSlug(cat.name)}`
                };
              }
            } catch (error) {
              console.error(`Failed to fetch providers for category ${cat.name}:`, error);
              return {
                ...cat,
                providerCount: 0,
                averagePrice: "Contact for price",
                href: `/services/${generateSlug(cat.name)}`
              };
            }
          })
        );

        setCategories(categoriesWithStats);
        setFiltered(categoriesWithStats);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Filter function
  useEffect(() => {
    const results = categories.filter(cat =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
      
    setFiltered(results);
  }, [searchTerm, categories]);

  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4">Loading categories...</p>
      </div>
    );
  }

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold">Popular Service Categories</h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Explore our most requested services from verified professionals.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-10">
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary outline-none"
          />
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.length === 0 ? (
            <div className="col-span-full text-center text-gray-500">
              No categories found.
            </div>
          ) : (
            filtered.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href || "#"}
                className="group border border-border bg-card rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-200"
              >

                {/* Icon */}
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon name={cat.icon as any} size={32} />
                </div>

                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{cat.name}</h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                  {cat.description}
                </p>

                {/* Stats */}
                <div className="text-sm">
                  <div className="flex justify-between">
                    <span>Providers:</span>
                    <span className="font-medium">{cat.providerCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Starting at:</span>
                    <span className="font-medium text-primary">
                      {cat.averagePrice}
                    </span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-end mt-4">
                  <Icon name="ArrowRightIcon" size={20} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))
          )}
        </div>

      </div>
    </section>
  );
}