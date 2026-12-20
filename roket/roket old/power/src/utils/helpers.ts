// src/utils/helpers.ts
import { FaWrench, FaBroom, FaLightbulb, FaCut } from 'react-icons/fa';

// Utility: Generate slug for URLs
export const generateSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
};

// Utility: Get icon component based on name
export const getIcon = (iconName: string) => {
  const iconMap: Record<string, React.ElementType> = {
    wrench: FaWrench,
    broom: FaBroom,
    lightbulb: FaLightbulb,
    cut: FaCut,
  };
  return iconMap[iconName] || FaWrench;
};