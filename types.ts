
// Added React import to provide access to the React namespace for ElementType
import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  isHighlighted?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}