import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  name: string;
  location: string;
  quote: string;
  role?: string;
}

export interface PricingTier {
  title: string;
  price: string;
  features: string[];
  recommended?: boolean;
}