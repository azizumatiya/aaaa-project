// src/app/services/components/CategoryCard.tsx
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { ServiceCategory } from '@/types/service';
import { getIcon } from '@/utils/helpers';

interface CategoryCardProps {
  category: ServiceCategory;
  onSelect: (category: ServiceCategory) => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onSelect }) => {
  const IconComponent = getIcon(category.icon);
  return (
    <div
      onClick={() => onSelect(category)}
      className="group border border-gray-200 bg-white rounded-xl p-6 shadow-sm hover:shadow-lg cursor-pointer transition-all duration-300"
    >
      <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
        <IconComponent className="w-8 h-8 text-blue-500" />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{category.name}</h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">
        {category.description}
      </p>
      <div className="text-sm mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-gray-600">Providers:</span>
          <span className="font-medium text-gray-900">{category.providerCount}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Starting at:</span>
          <span className="font-medium text-blue-500">{category.averagePrice}</span>
        </div>
      </div>
      <div className="flex justify-end">
        <FaArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
      </div>
    </div>
  );
};

export default CategoryCard;