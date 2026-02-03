
import React from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'developer' | 'affiliate' | 'admin';
  avatar?: string;
  provider?: 'local' | 'google';
}

export interface Variant {
  id: string;
  name: string;
  image: string;
  colorCode?: string;
  styleClass: string; 
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
  isVerified?: boolean;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  offerPrice?: number;
  offerEndDate?: string;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  stock: number;
  variants?: Variant[];
  features?: string[];
  reviewsList?: Review[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedVariant?: Variant;
}

export enum SortOption {
  NEWEST = 'Newest',
  PRICE_LOW_HIGH = 'Price: Low to High',
  PRICE_HIGH_LOW = 'Price: High to Low',
  POPULAR = 'Most Popular'
}

export interface CarouselSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  theme: 'dark' | 'light' | 'pastel' | 'gold' | 'neon';
  alignment: 'left' | 'right' | 'center';
}

export interface CategorySlide {
  id: number;
  image: string;
  name: string;
  link: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  tags: string[];
}

export interface Order {
  id: string;
  buyerName: string;
  email: string; 
  phone: string; 
  amount: number;
  paymentMethod: string;
  paymentStatus: string;
  date: string;
  status: string;
  fraudScore: number; 
  riskLevel: string;
  items: CartItem[]; // Corrected to use CartItem[]
  shippingAddress: any;
  productName?: string; // Kept for legacy compatibility if needed
  trackingId?: string;
  courierPartner?: string;
}

export interface Affiliate {
  id: string;
  userId: string;
  name: string;
  email: string;
  status: string;
  commissionRate: number;
  totalEarnings: number;
  pendingBalance: number;
  payoutMethod: string;
  payoutDetails: string;
  joinedAt: string;
}

export interface AffiliateTransaction {
  id: string;
  orderId: string;
  date: string;
  orderAmount: number;
  commissionEarned: number;
  status: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  ip: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
}

// New Interface for Dynamic Site Settings
export interface SiteSettings {
  siteName: string;
  logoUrl: string | null; // If null, use default SVG
  heroSlides: CarouselSlide[];
}
