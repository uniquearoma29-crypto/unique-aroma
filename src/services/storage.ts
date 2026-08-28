import { Product, SiteSettings, ClickAnalytics } from '../types';
import { INITIAL_PRODUCTS, INITIAL_SITE_SETTINGS, INITIAL_ANALYTICS } from '../data/initialData';

const STORAGE_KEYS = {
  PRODUCTS: 'uniquearoma_products_v3',
  LEGACY_PRODUCTS: 'uniquearoma_products_v2',
  SETTINGS: 'uniquearoma_settings_v2',
  ANALYTICS: 'uniquearoma_analytics_v2',
  AUTH: 'uniquearoma_admin_auth_v2',
  SESSION: 'uniquearoma_admin_session_v1',
};

const apiRequest = (path: string, options: RequestInit = {}) => fetch(`/api${path}`, {
  ...options,
  headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
});

export const StorageService = {
  async hydrateFromApi(): Promise<void> {
    try {
      const response = await apiRequest('/bootstrap');
      if (!response.ok) return;
      const data = await response.json();
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(data.products));
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(data.settings));
      localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(data.analytics));
      window.dispatchEvent(new Event('uniquearoma_products_updated'));
      window.dispatchEvent(new Event('uniquearoma_settings_updated'));
      window.dispatchEvent(new Event('uniquearoma_analytics_updated'));
    } catch { /* Local defaults keep the storefront usable during offline development. */ }
  },

  async login(username: string, password: string): Promise<boolean> {
    const response = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
    if (!response.ok) return false;
    const { token } = await response.json();
    localStorage.setItem(STORAGE_KEYS.SESSION, token);
    localStorage.setItem(STORAGE_KEYS.AUTH, 'true');
    window.dispatchEvent(new Event('uniquearoma_auth_updated'));
    return true;
  },

  async logout(): Promise<void> {
    const token = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (token) await apiRequest('/auth/logout', { method: 'POST', headers: { 'x-admin-session': token } });
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    localStorage.removeItem(STORAGE_KEYS.AUTH);
    window.dispatchEvent(new Event('uniquearoma_auth_updated'));
  },

  async resetAnalytics(): Promise<void> {
    const analytics = { ...INITIAL_ANALYTICS, lastUpdated: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(analytics));
    await apiRequest('/analytics/reset', {
      method: 'POST',
      headers: { 'x-admin-session': localStorage.getItem(STORAGE_KEYS.SESSION) || '' },
    });
    window.dispatchEvent(new Event('uniquearoma_analytics_updated'));
  },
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

  async saveProducts(products: Product[]): Promise<void> {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (token) {
        const response = await apiRequest('/products', { method: 'PUT', headers: { 'x-admin-session': token }, body: JSON.stringify(products) });
        if (!response.ok) throw new Error('The server rejected the product update');
      }
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
      window.dispatchEvent(new Event('uniquearoma_products_updated'));
    } catch (e) {
      console.error('Failed to save products:', e);
    }
  },

  async addProduct(product: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
    const products = this.getProducts();
    const newProduct: Product = {
      ...product,
      id: 'prod-' + Date.now(),
      createdAt: new Date().toISOString(),
    };
    products.unshift(newProduct);
    await this.saveProducts(products);
    return newProduct;
  },

  async updateProduct(updated: Product): Promise<void> {
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === updated.id);
    if (index !== -1) {
      products[index] = updated;
      await this.saveProducts(products);
    }
  },

  async deleteProduct(id: string): Promise<void> {
    const products = this.getProducts();
    const filtered = products.filter((p) => p.id !== id);
    await this.saveProducts(filtered);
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

  async saveSettings(settings: SiteSettings): Promise<void> {
    try {
      const token = localStorage.getItem(STORAGE_KEYS.SESSION);
      if (token) {
        const response = await apiRequest('/settings', { method: 'PUT', headers: { 'x-admin-session': token }, body: JSON.stringify(settings) });
        if (!response.ok) throw new Error('The server rejected the settings update');
      }
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      window.dispatchEvent(new Event('uniquearoma_settings_updated'));
    } catch (e) {
      console.error('Failed to save settings:', e);
      throw e;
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
      void apiRequest('/analytics', { method: 'PUT', body: JSON.stringify(analytics) });
      window.dispatchEvent(new Event('uniquearoma_analytics_updated'));
    } catch (e) {
      console.error('Failed to record click:', e);
    }
  },

  isAdminAuthenticated(): boolean {
    return Boolean(localStorage.getItem(STORAGE_KEYS.SESSION));
  },

  setAdminAuthenticated(status: boolean): void {
    if (!status) void this.logout();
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

  async resetToDefaults(): Promise<void> {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(INITIAL_SITE_SETTINGS));
    localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(INITIAL_ANALYTICS));
    const token = localStorage.getItem(STORAGE_KEYS.SESSION);
    if (token) {
      const headers = { 'x-admin-session': token };
      await Promise.all([
        apiRequest('/products', { method: 'PUT', headers, body: JSON.stringify(INITIAL_PRODUCTS) }),
        apiRequest('/settings', { method: 'PUT', headers, body: JSON.stringify(INITIAL_SITE_SETTINGS) }),
        apiRequest('/analytics/reset', { method: 'POST', headers }),
      ]);
    }
    window.dispatchEvent(new Event('uniquearoma_products_updated'));
    window.dispatchEvent(new Event('uniquearoma_settings_updated'));
    window.dispatchEvent(new Event('uniquearoma_analytics_updated'));
  }
};
