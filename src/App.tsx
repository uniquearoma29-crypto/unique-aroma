/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Product, SiteSettings, ClickAnalytics } from './types';
import { StorageService } from './services/storage';
import { Navbar } from './components/public/Navbar';
import { Hero } from './components/public/Hero';
import { BrandStory } from './components/public/BrandStory';
import { ProductGrid } from './components/public/ProductGrid';
import { ProductCard } from './components/public/ProductCard';
import { QuickViewModal } from './components/public/QuickViewModal';
import { CraftsmanshipShowcase } from './components/public/CraftsmanshipShowcase';
import { SocialCommunitySection } from './components/public/SocialCommunitySection';
import { FloatingStickyActions } from './components/public/FloatingStickyActions';
import { Footer } from './components/public/Footer';
import { AdminAuthModal } from './components/admin/AdminAuthModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { DeliverablesModal } from './components/DeliverablesModal';

export default function App() {
  const getViewFromPath = (): 'home' | 'products' | 'why' | 'admin' => {
    if (window.location.pathname.startsWith('/admin')) return 'admin';
    if (window.location.pathname.startsWith('/products')) return 'products';
    if (window.location.pathname.startsWith('/why-unique-aroma')) return 'why';
    return 'home';
  };

  const [currentView, setCurrentView] = useState<'home' | 'products' | 'why' | 'admin' | 'deliverables'>(getViewFromPath);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(StorageService.getSettings());
  const [analytics, setAnalytics] = useState<ClickAnalytics>(StorageService.getAnalytics());
  const [isAdminAuth, setIsAdminAuth] = useState<boolean>(StorageService.isAdminAuthenticated());
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isDeliverablesOpen, setIsDeliverablesOpen] = useState<boolean>(false);

  // Sync state from storage
  const refreshAllData = () => {
    setProducts(StorageService.getProducts());
    setSettings(StorageService.getSettings());
    setAnalytics(StorageService.getAnalytics());
    setIsAdminAuth(StorageService.isAdminAuthenticated());
  };

  useEffect(() => {
    refreshAllData();

    const handlePopState = () => setCurrentView(getViewFromPath());
    window.addEventListener('popstate', handlePopState);

    const handleProductsUpdate = () => setProducts(StorageService.getProducts());
    const handleSettingsUpdate = () => setSettings(StorageService.getSettings());
    const handleAnalyticsUpdate = () => setAnalytics(StorageService.getAnalytics());
    const handleAuthUpdate = () => setIsAdminAuth(StorageService.isAdminAuthenticated());

    window.addEventListener('uniquearoma_products_updated', handleProductsUpdate);
    window.addEventListener('uniquearoma_settings_updated', handleSettingsUpdate);
    window.addEventListener('uniquearoma_analytics_updated', handleAnalyticsUpdate);
    window.addEventListener('uniquearoma_auth_updated', handleAuthUpdate);

    return () => {
      window.removeEventListener('uniquearoma_products_updated', handleProductsUpdate);
      window.removeEventListener('uniquearoma_settings_updated', handleSettingsUpdate);
      window.removeEventListener('uniquearoma_analytics_updated', handleAnalyticsUpdate);
      window.removeEventListener('uniquearoma_auth_updated', handleAuthUpdate);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const handleNavigate = (view: 'home' | 'products' | 'why' | 'admin' | 'deliverables', category?: string) => {
    if (view === 'deliverables') {
      setIsDeliverablesOpen(true);
      return;
    }
    if (category) {
      setActiveCategory(category);
      setCurrentView('products');
    } else {
      setCurrentView(view);
    }
    const path = view === 'admin' ? '/admin' : view === 'products' || category ? '/products' : view === 'why' ? '/why-unique-aroma' : '/';
    window.history.pushState({}, '', path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrackClick = (type: 'whatsappBuy' | 'whatsappCatalog' | 'whatsappCommunity' | 'instagram' | 'productView') => {
    StorageService.trackClick(type);
  };

  // Featured limited highlights for homepage
  const featuredHighlights = products.filter((p) => p.isFeatured).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#231F1C] flex flex-col selection:bg-[#EFE9DF] selection:text-[#231F1C]">
      {/* Navigation Header */}
      <Navbar
        settings={settings}
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenDeliverables={() => setIsDeliverablesOpen(true)}
        onTrackClick={(t) => handleTrackClick(t)}
      />

      {/* Main View Router */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            <section className="bg-[#231F1C] py-6 sm:py-8" aria-label="Shop by ritual">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 text-left">
                  <div>
                    <span className="font-sans text-[10px] uppercase tracking-[0.28em] text-[#C5A059] font-bold">
                      Find your ritual
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] mt-1">
                      Made for the mood you are in.
                    </h2>
                  </div>
                  <button
                    onClick={() => handleNavigate('products')}
                    className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#EAE3D9] hover:text-[#C5A059] transition-colors self-start sm:self-auto"
                  >
                    Browse every creation <ArrowRight className="inline w-3.5 h-3.5 ml-1" />
                  </button>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {[
                    { category: 'candles', label: 'Slow evenings', fallback: 'Scented Candles' },
                    { category: 'diy-kits', label: 'Make something', fallback: 'DIY Candle Kits' },
                    { category: 'gift-hampers', label: 'Give beautifully', fallback: 'Gift Hampers' },
                    { category: 'aromatherapy', label: 'Clear the air', fallback: 'Aromatherapy' },
                  ].map((ritual) => {
                    const image = products.find((product) => product.category === ritual.category)?.imageUrl;
                    return (
                      <button
                        key={ritual.category}
                        onClick={() => handleNavigate('products', ritual.category)}
                        className="group relative min-h-36 sm:min-h-44 overflow-hidden rounded-2xl border border-white/15 bg-[#342E29] text-left"
                      >
                        {image && (
                          <img
                            src={image}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover opacity-65 transition duration-700 group-hover:scale-105 group-hover:opacity-80"
                          />
                        )}
                        <span className="absolute inset-0 bg-gradient-to-t from-[#231F1C] via-[#231F1C]/25 to-transparent" />
                        <span className="absolute inset-x-4 bottom-4">
                          <span className="block font-sans text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-bold">
                            {ritual.label}
                          </span>
                          <span className="block font-serif text-lg text-white mt-1">
                            {ritual.fallback}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Minimalist Hero */}
            <Hero
              settings={settings}
              onExplore={(cat) => handleNavigate('products', cat)}
              onTrackClick={(t) => handleTrackClick(t)}
            />

            {/* Limited Featured Highlights (Limited Details on Homepage) */}
            <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 text-left">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFE9DF]/80 border border-[#C5A059]/40 text-[#231F1C] text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5 font-sans">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Curated Selection</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#231F1C]">
                    Signature Creations
                  </h2>
                </div>

                <button
                  onClick={() => handleNavigate('products')}
                  className="font-sans inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold text-[#231F1C] hover:text-[#C5A059] transition-colors pb-1 border-b border-[#231F1C] hover:border-[#C5A059] self-start sm:self-auto"
                >
                  <span>View Full Catalogue</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {featuredHighlights.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    settings={settings}
                    onQuickView={(prod) => {
                      setQuickViewProduct(prod);
                      handleTrackClick('productView');
                    }}
                    onTrackClick={(t) => handleTrackClick(t)}
                  />
                ))}
              </div>
            </section>

          </>
        )}

        {currentView === 'why' && (
          <>
            <BrandStory
              settings={settings}
              onExplore={() => handleNavigate('products')}
            />
            <CraftsmanshipShowcase />
          </>
        )}

        {currentView === 'products' && (
          <div className="pt-4">
            {/* Full Product Catalogue with All Categories */}
            <ProductGrid
              products={products}
              settings={settings}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              onQuickView={(prod) => {
                setQuickViewProduct(prod);
                handleTrackClick('productView');
              }}
              onTrackClick={(t) => handleTrackClick(t)}
            />
          </div>
        )}

        {currentView === 'admin' && (
          <>
            {isAdminAuth ? (
              <AdminDashboard
                products={products}
                settings={settings}
                analytics={analytics}
                onRefreshData={refreshAllData}
                onExitAdmin={() => handleNavigate('home')}
                onOpenDeliverables={() => setIsDeliverablesOpen(true)}
              />
            ) : (
              <AdminAuthModal
                onSuccess={() => {
                  setIsAdminAuth(true);
                }}
                onCancel={() => handleNavigate('home')}
              />
            )}
          </>
        )}
      </main>

      {/* WhatsApp Only Floating Sticky Action Button */}
      <FloatingStickyActions
        settings={settings}
        onTrackClick={(t) => handleTrackClick(t)}
      />

      {/* Quick View Details Modal */}
      <QuickViewModal
        product={quickViewProduct}
        settings={settings}
        onClose={() => setQuickViewProduct(null)}
        onTrackClick={(t) => handleTrackClick(t)}
      />

      {/* Code Architecture & Deliverables Modal */}
      <DeliverablesModal
        isOpen={isDeliverablesOpen}
        onClose={() => setIsDeliverablesOpen(false)}
      />

      {/* Limited Footer */}
      <Footer
        settings={settings}
        onNavigate={handleNavigate}
        onTrackClick={(t) => handleTrackClick(t)}
      />
    </div>
  );
}
