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
  href?: string; // Optional, will be generated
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/categories`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: Category[] = await response.json();
        // Generate href for each category if not present
        const categoriesWithHref = data.map(cat => ({
          ...cat,
          href: `/services/${generateSlug(cat.name)}`
        }));
        setCategories(categoriesWithHref);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading categories...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Popular Service Categories
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Explore our most requested services from verified professionals ready to help.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href || "#"}
              className="group border border-border bg-card rounded-xl p-6 shadow-sm hover:shadow-lg hover:bg-muted transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                <Icon
                  name={cat.icon as any}
                  size={32}
                  className="text-primary group-hover:text-primary/80 transition-all duration-300"
                />
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {cat.name}
              </h3>
              <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                {cat.description}
              </p>

              {/* Stats */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-text-secondary">
                  <span>Providers:</span>
                  <span className="font-medium text-foreground">
                    {cat.providerCount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-text-secondary">
                  <span>Starting at:</span>
                  <span className="font-medium text-primary">
                    {cat.averagePrice}
                  </span>
                </div>
              </div>

              {/* Arrow Icon */}
              <div className="flex justify-end mt-4">
                <Icon
                  name="ArrowRightIcon"
                  size={20}
                  className="text-text-secondary group-hover:text-primary group-hover:translate-x-1 transition-all duration-300"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-block bg-secondary hover:bg-secondary/90 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            View All Categories
          </Link>
        </div>
      </div>
    </section>
  );
}