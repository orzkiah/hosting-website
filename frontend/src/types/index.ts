// Hosting Package Types
export interface HostingPackage {
  id: string;
  name: string;
  description: string;
  price: {
    monthly: number;
    yearly: number;
  };
  currency: string;
  features: string[];
  popular?: boolean;
  specifications: {
    storage: string;
    bandwidth: string;
    domains: string;
    email: string;
    databases: string;
    ssl: boolean;
    backup: boolean;
    support: string;
  };
}

// Domain Types
export interface DomainCheckRequest {
  domain: string;
  tld: string;
}

export interface DomainCheckResponse {
  domain: string;
  available: boolean;
  price?: number;
  currency?: string;
  suggestedAlternatives?: string[];
}

export interface DomainSuggestion {
  domain: string;
  available: boolean;
  price: number;
  currency: string;
  premium?: boolean;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  company?: string;
  position?: string;
  content: string;
  date: string;
}

// FAQ Types
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

// Blog Types
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    bio?: string;
  };
  category: string;
  tags: string[];
  featuredImage: string;
  publishedAt: string;
  readingTime: number;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    keywords?: string[];
  };
}

// Navigation Types
export interface NavItem {
  id: string;
  label: string;
  href: string;
  children?: NavItem[];
  external?: boolean;
}

// Contact Types
export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

// Theme Types
export type Theme = 'light' | 'dark' | 'system';

// Pricing Toggle Types
export type BillingCycle = 'monthly' | 'yearly';

// Form Types
export interface FormState {
  isSubmitting: boolean;
  error?: string;
  success?: string;
}

import { ReactNode } from 'react';

// Layout Types
export interface LayoutProps {
  children: ReactNode;
}

// Component Props Types
export interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

// SEO Types
export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
}
