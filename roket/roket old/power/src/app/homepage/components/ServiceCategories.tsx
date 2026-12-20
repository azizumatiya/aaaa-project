"use client";

import React, { useState, useEffect } from "react";
import Icon from "@/components/ui/AppIcon";

const API_BASE_URL = "http://127.0.0.1:5000/api";

interface ServiceCategory {
  _id: string;
  name: string;
  icon: string;
  description: string;
  providerCount: number;
  averagePrice: string;
}

interface ServiceCategoriesProps {
  onCategoryClick: (category: ServiceCategory) => void;
}

export default function ServiceCategories({ onCategoryClick }: ServiceCategoriesProps) {
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/categories`);
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error("Error fetching:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <div className="text-center p-10">Loading categories...</div>;

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-3xl font-bold mb-6 text-center">
          Popular Service Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category._id}
              onClick={() => onCategoryClick(category)}
              className="p-6 bg-white shadow hover:shadow-lg rounded-xl cursor-pointer"
            >
              <div className="w-16 h-16 bg-primary/10 flex items-center justify-center rounded-xl mb-4">
                <Icon name={category.icon as any} size={32} />
              </div>

              <h3 className="text-xl font-bold">{category.name}</h3>
              <p className="text-gray-500 text-sm mt-1">{category.description}</p>

              <div className="mt-4 text-sm text-gray-600">
                <p>Providers: {category.providerCount}</p>
                <p>Starting at: {category.averagePrice}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
