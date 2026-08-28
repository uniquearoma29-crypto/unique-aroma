export type ProductCategory =
  | 'candles'
  | 'luxury-jars'
  | 'diy-kits'
  | 'diffusers'
  | 'wax-melts'
  | 'gift-hampers'
  | 'aromatherapy'
  | 'seasonal';

export interface ScentPyramid {
  top?: string;
  middle?: string;
  heart?: string;
  base?: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory | string;
  price: number;
  originalPrice?: number;
  description: string;
  imageUrl: string;
  secondaryImages?: string[];
  scentFamily?: string; // e.g. "Floral & Woody", "Warm Gourmand"
  scentNotes?: ScentPyramid;
  fragranceNotes?: string[]; // e.g. ["French Lavender", "Madagascar Vanilla"]
  waxType?: string; // e.g. "100% Pure Natural Soy Wax"
  burnTime?: string; // e.g. "45-50 Hours"
  burnTimeHours?: number; // e.g. 50
  weight?: string; // e.g. "220g / 7.7 oz"
  wickType?: string; // e.g. "Lead-Free Braided Cotton Wick"
  ingredients?: string[];
  kitFeatures?: string[]; // e.g. ["2 Ceramic Candle Vessels", "12 Acrylic Paint Pots"]
  customizations?: string[]; // e.g. ["Amber Apothecary Jar", "Matte Black Ceramic"]
  customizationOptions?: string[];
  inStock: boolean;
  isFeatured: boolean;
  badge?: string; // e.g. "Bestseller", "Hand-Poured", "Gift Ready"
  createdAt: string;
}

// Backward compatibility alias
export type FoodItem = Product;
export type FoodCategory = ProductCategory;

export interface CartItem {
  product: Product;
  quantity: number;
  customization?: string;
  giftNote?: string;
}

export interface SiteSettings {
  brandName: string;
  brandTagline: string;
  locationName: string; // e.g. "Artisan Studio, India"
  address: string;
  operatingHours: string; // e.g. "Mon - Sat: 10:00 AM - 8:00 PM"
  whatsappNumber: string; // e.g. "919643479688"
  whatsappMessageTemplate: string;
  whatsappCatalogUrl: string;
  whatsappCommunityUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  email: string;
  announcementText: string;
  showAnnouncement: boolean;
  currencySymbol: string;
  brandStoryHeading: string;
  brandStoryText: string;
  freeShippingThreshold?: number;
}

export interface ClickAnalytics {
  whatsappBuyClicks: number;
  whatsappCatalogClicks: number;
  whatsappCommunityClicks: number;
  instagramClicks: number;
  productViews: number;
  lastUpdated: string;
}
