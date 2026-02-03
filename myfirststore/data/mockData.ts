
import { Product, CarouselSlide, Order, Affiliate, AffiliateTransaction, AuditLog, CategorySlide, BlogPost } from '../types';

export const CATEGORIES = [
  "All", 
  "Premium Abayas", 
  "Fashion & Apparel",
  "Gadgets & Electronics",
  "Luxury Watches",
  "Beauty & Skincare"
];

export const CAROUSEL_SLIDES: CarouselSlide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=1920&q=90",
    title: "Silk Abaya Edit",
    subtitle: "Exquisite hand-stitched Nida silk collection. Redefining modest elegance for the modern woman.",
    ctaText: "Explore Collection",
    ctaLink: "/shop?category=Premium Abayas",
    theme: 'pastel',
    alignment: 'left'
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1920&q=90",
    title: "Future of Tech",
    subtitle: "Exclusive smart devices and high-fidelity audio equipment. Performance meets design.",
    ctaText: "View Gadgets",
    ctaLink: "/shop?category=Gadgets & Electronics",
    theme: 'neon',
    alignment: 'center'
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a11?auto=format&fit=crop&w=1920&q=90",
    title: "Master Timepieces",
    subtitle: "Automatic movements and sapphire glass. A legacy of precision on your wrist.",
    ctaText: "Discover Luxury",
    ctaLink: "/shop?category=Luxury Watches",
    theme: 'gold',
    alignment: 'right'
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1594932224828-b4b059b6f68e?auto=format&fit=crop&w=1920&q=90",
    title: "Luxe Apparel",
    subtitle: "Premium fabrics and tailored fits. Crafted for those who appreciate the finer details.",
    ctaText: "Shop Style",
    ctaLink: "/shop?category=Fashion & Apparel",
    theme: 'dark',
    alignment: 'left'
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1570172619666-1113304a9afc?auto=format&fit=crop&w=1920&q=90",
    title: "Pure Skincare",
    subtitle: "Organic extracts for a natural glow. Science-backed beauty routines for every skin type.",
    ctaText: "Find Your Routine",
    ctaLink: "/shop?category=Beauty & Skincare",
    theme: 'light',
    alignment: 'center'
  }
];

export const CATEGORY_SLIDES: CategorySlide[] = [
  { id: 1, name: "Premium Abayas", image: "https://images.unsplash.com/photo-1585859648564-9cb6337d23d8?auto=format&fit=crop&w=800&q=80", link: "/shop?category=Premium Abayas" },
  { id: 2, name: "Fashion", image: "https://images.unsplash.com/photo-1594932224828-b4b059b6f68e?auto=format&fit=crop&w=800&q=80", link: "/shop?category=Fashion & Apparel" },
  { id: 3, name: "Gadgets", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80", link: "/shop?category=Gadgets & Electronics" },
  { id: 4, name: "Watches", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80", link: "/shop?category=Luxury Watches" },
  { id: 5, name: "Skincare", image: "https://images.unsplash.com/photo-1570172619666-1113304a9afc?auto=format&fit=crop&w=800&q=80", link: "/shop?category=Beauty & Skincare" }
];

export const PRODUCTS: Product[] = [
  {
    id: 101,
    name: "Midnight Silk Embellished Abaya",
    price: 18500,
    offerPrice: 14999,
    category: "Premium Abayas",
    image: "https://images.unsplash.com/photo-1585859648564-9cb6337d23d8?auto=format&fit=crop&w=1200&q=90",
    description: "Experience royal elegance with our Midnight Silk Abaya. Features intricate hand-stitched beadwork and a premium Korean Nida silk finish. Perfect for weddings and formal evening events.",
    rating: 4.9,
    reviews: 215,
    stock: 12,
    offerEndDate: new Date(Date.now() + 172800000).toISOString(),
    features: ["100% Nida Silk", "Hand-stitched beads", "Breathable", "Includes Sheila"],
    variants: [
      { id: 'v1', name: 'Midnight Black', image: 'https://images.unsplash.com/photo-1585859648564-9cb6337d23d8?auto=format&fit=crop&w=1200&q=90', colorCode: '#000000', styleClass: 'bg-slate-900 text-white' },
      { id: 'v2', name: 'Pearl White', image: 'https://images.unsplash.com/photo-1563290231-15878f897f2b?auto=format&fit=crop&w=1200&q=90', colorCode: '#F5F5F5', styleClass: 'bg-slate-100 text-slate-900' },
      { id: 'v3', name: 'Desert Rose', image: 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?auto=format&fit=crop&w=1200&q=90', colorCode: '#E5A5A5', styleClass: 'bg-rose-50 text-rose-900' }
    ]
  },
  {
    id: 301,
    name: "rBay Ultra-X Wireless Earbuds",
    price: 8500,
    offerPrice: 6200,
    category: "Gadgets & Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=90",
    description: "Industry-leading noise cancellation with 40 hours of battery life. Bluetooth 5.3 and IPX7 water resistance.",
    rating: 4.8,
    reviews: 340,
    stock: 45,
    features: ["Active Noise Cancellation", "40h Battery", "Touch Controls"],
    variants: [
      { id: 'v1', name: 'Carbon Black', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=90', colorCode: '#1A1A1A', styleClass: 'bg-black text-white' },
      { id: 'v2', name: 'Arctic White', image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=90', colorCode: '#FFFFFF', styleClass: 'bg-white text-slate-900' }
    ]
  },
  {
    id: 401,
    name: "Stealth Black Automatic Watch",
    price: 35000,
    offerPrice: 28500,
    category: "Luxury Watches",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=90",
    description: "Precision Japanese automatic movement with a scratch-resistant sapphire crystal and matte black stainless steel band.",
    rating: 4.7,
    reviews: 68,
    stock: 10,
    features: ["Sapphire Glass", "21-Jewel Movement", "5ATM Water Resist"],
    variants: [
      { id: 'v1', name: 'Stealth Black', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=90', colorCode: '#000000', styleClass: 'bg-slate-950 text-white' },
      { id: 'v2', name: 'Rose Gold', image: 'https://images.unsplash.com/photo-1522312346375-d1ad5051639f?auto=format&fit=crop&w=1200&q=90', colorCode: '#B76E79', styleClass: 'bg-amber-50 text-amber-900' }
    ]
  }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "ORD-728101",
    buyerName: "Ali Ahmed",
    email: "ali.ahmed@example.pk",
    phone: "03001234567",
    amount: 14999,
    paymentMethod: "COD",
    paymentStatus: "Pending",
    date: "2024-03-15",
    status: "Confirmed",
    fraudScore: 12,
    riskLevel: "Low",
    items: [],
    shippingAddress: {},
    productName: "Midnight Silk Embellished Abaya",
    trackingId: "TCS-1029384",
    courierPartner: "TCS"
  }
];

export const USER_GROWTH_DATA = [
  { name: 'Jan', revenue: 1200000 },
  { name: 'Feb', revenue: 1800000 },
  { name: 'Mar', revenue: 4200000 },
];

export const SALES_BY_CATEGORY = [
  { name: 'Abayas', value: 45 },
  { name: 'Gadgets', value: 25 },
  { name: 'Watches', value: 20 },
  { name: 'Others', value: 10 },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: "1", action: "Admin Login", user: "Lead Architect", ip: "182.160.1.45", timestamp: "2024-03-16 10:20:00", severity: 'info' }
];

export const MOCK_AFFILIATES: Affiliate[] = [
  { id: "AFF-001", userId: "user-1", name: "Sara Malik", email: "sara@malik.com", status: "active", commissionRate: 7, totalEarnings: 124500, pendingBalance: 15400, payoutMethod: "JazzCash", payoutDetails: "03450001122", joinedAt: "2024-01-10" }
];

export const MOCK_AFFILIATE_TRANSACTIONS: AffiliateTransaction[] = [
  { id: "TX-998", orderId: "ORD-728101", date: "2024-03-15", orderAmount: 14999, commissionEarned: 1050, status: "approved" }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "Choosing Your First Premium Abaya",
    excerpt: "Discover the differences between Nida and Lex fabrics.",
    author: "Fatima Noor",
    date: "March 10, 2024",
    image: "https://images.unsplash.com/photo-1585859648564-9cb6337d23d8?auto=format&fit=crop&w=800&q=80",
    tags: ["Fashion"]
  }
];