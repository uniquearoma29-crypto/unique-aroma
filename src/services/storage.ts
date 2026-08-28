import { Product, SiteSettings, ClickAnalytics } from '../types';
import { INITIAL_PRODUCTS, INITIAL_SITE_SETTINGS, INITIAL_ANALYTICS } from '../data/initialData';

const STORAGE_KEYS = {
  PRODUCTS: 'uniquearoma_products_v3',
  LEGACY_PRODUCTS: 'uniquearoma_products_v2',
  SETTINGS: 'uniquearoma_settings_v2',
  ANALYTICS: 'uniquearoma_analytics_v2',
  AUTH: 'uniquearoma_admin_auth_v2',
};

export const StorageService = {
  getProducts(): Product[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      if (!stored) {
        const legacyStored = localStorage.getItem(STORAGE_KEYS.LEGACY_PRODUCTS);
        const legacyProducts: Product[] = legacyStored ? JSON.parse(legacyStored) : [];
        const existingIds = new Set(legacyProducts.map((product) => product.id));
        const products = [
          ...legacyProducts,
          ...INITIAL_PRODUCTS.filter((product) => !existingIds.has(product.id)),
        ];
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
        return products;
      }
      return JSON.parse(stored);
    } catch {
      return INITIAL_PRODUCTS;
    }
  },

  saveProducts(products: Product[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
      window.dispatchEvent(new Event('uniquearoma_products_updated'));
    } catch (e) {
      console.error('Failed to save products:', e);
    }
  },

  addProduct(product: Omit<Product, 'id' | 'createdAt'>): Product {
    const products = this.getProducts();
    const newProduct: Product = {
      ...product,
      id: 'prod-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    products.unshift(newProduct);
    this.saveProducts(products);
    return newProduct;
  },

  updateProduct(updated: Product): void {
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === updated.id);
    if (index !== -1) {
      products[index] = updated;
      this.saveProducts(products);
    }
  },

  deleteProduct(id: string): void {
    const products = this.getProducts();
    const filtered = products.filter((p) => p.id !== id);
    this.saveProducts(filtered);
  },

  getSettings(): SiteSettings {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (!stored) {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SITE_SETTINGS));
        return INITIAL_SITE_SETTINGS;
      }
      return { ...INITIAL_SITE_SETTINGS, ...JSON.parse(stored) };
    } catch {
      return INITIAL_SITE_SETTINGS;
    }
  },

  saveSettings(settings: SiteSettings): void {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      window.dispatchEvent(new Event('uniquearoma_settings_updated'));
    } catch (e) {
      console.error('Failed to save settings:', e);
    }
  },

  getAnalytics(): ClickAnalytics {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.ANALYTICS);
      if (!stored) {
        localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(INITIAL_ANALYTICS));
        return INITIAL_ANALYTICS;
      }
      return JSON.parse(stored);
    } catch {
      return INITIAL_ANALYTICS;
    }
  },

  trackClick(type: 'whatsappBuy' | 'whatsappCatalog' | 'whatsappCommunity' | 'instagram' | 'productView'): void {
    try {
      const analytics = this.getAnalytics();
      if (type === 'whatsappBuy') analytics.whatsappBuyClicks++;
      if (type === 'whatsappCatalog') analytics.whatsappCatalogClicks++;
      if (type === 'whatsappCommunity') analytics.whatsappCommunityClicks++;
      if (type === 'instagram') analytics.instagramClicks++;
      if (type === 'productView') analytics.productViews++;
      analytics.lastUpdated = new Date().toISOString();
      localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(analytics));
      window.dispatchEvent(new Event('uniquearoma_analytics_updated'));
    } catch (e) {
      console.error('Failed to record click:', e);
    }
  },

  isAdminAuthenticated(): boolean {
    return localStorage.getItem(STORAGE_KEYS.AUTH) === 'true';
  },

  setAdminAuthenticated(status: boolean): void {
    if (status) {
      localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
    }
    window.dispatchEvent(new Event('uniquearoma_auth_updated'));
  },

  /**
   * Generates a deep link for WhatsApp with encoded product details
   */
  generateWhatsAppProductLink(product: Product, settings?: SiteSettings, customNote?: string): string {
    const s = settings || this.getSettings();
    const cleanPhone = s.whatsappNumber.replace(/[^0-9]/g, '');
    
    // Replace template variables
    let message = s.whatsappMessageTemplate || 'Hi Unique Aroma! I would like to buy "{product_name}" ({product_price}).';
    message = message.replace(/{product_name}/g, product.name);
    message = message.replace(/{product_price}/g, `${s.currencySymbol}${product.price.toFixed(2)}`);
    message = message.replace(/{product_category}/g, product.category);
    
    if (customNote && customNote.trim()) {
      message += `\n\nNote: ${customNote.trim()}`;
    }

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  },

  resetToDefaults(): void {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SITE_SETTINGS));
    localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(INITIAL_ANALYTICS));
    window.dispatchEvent(new Event('uniquearoma_products_updated'));
    window.dispatchEvent(new Event('uniquearoma_settings_updated'));
    window.dispatchEvent(new Event('uniquearoma_analytics_updated'));
  }
};
