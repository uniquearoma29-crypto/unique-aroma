import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Sparkles, MessageCircle, Filter, Flame, Package, Leaf } from 'lucide-react';
import { Product, SiteSettings, ProductCategory } from '../../types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  settings: SiteSettings;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  onQuickView: (product: Product) => void;
  onTrackClick: (type: 'whatsappBuy' | 'whatsappCatalog') => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  settings,
  activeCategory,
  onSelectCategory,
  onQuickView,
  onTrackClick,
}) => {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'burn-time'>('featured');
  const [scentFilter, setScentFilter] = useState<'all' | 'Floral' | 'Woody' | 'Gourmand' | 'Citrus' | 'Fresh' | 'Oriental' | 'Herbal'>('all');
  const [diyOnly, setDiyOnly] = useState(false);

  const categories: { id: ProductCategory | 'all'; label: string; emoji: string }[] = [
    { id: 'all', label: 'All Collections', emoji: '✨' },
    { id: 'candles', label: 'Scented Candles', emoji: '🕯️' },
    { id: 'luxury-jars', label: 'Luxury Soy Jars', emoji: '🏺' },
    { id: 'diy-kits', label: 'DIY Candle Kits', emoji: '🎨' },
    { id: 'diffusers', label: 'Reed Diffusers', emoji: '🌿' },
    { id: 'wax-melts', label: 'Wax Melts', emoji: '🌸' },
    { id: 'gift-hampers', label: 'Gift Hampers', emoji: '🎁' },
    { id: 'aromatherapy', label: 'Aromatherapy Oils', emoji: '💧' },
    { id: 'seasonal', label: 'Festive Editions', emoji: '🌟' },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (activeCategory !== 'all' && p.category !== activeCategory) {
          return false;
        }

        // DIY only filter
        if (diyOnly && p.category !== 'diy-kits') {
          return false;
        }

        // Scent Family filter
        if (scentFilter !== 'all' && p.scentFamily !== scentFilter) {
          return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(query);
          const matchDesc = p.description.toLowerCase().includes(query);
          const matchFragrance = p.fragranceNotes?.some((n) => n.toLowerCase().includes(query));
          const matchCategory = p.category.toLowerCase().includes(query);
          const matchScent = p.scentFamily?.toLowerCase().includes(query);
          return matchName || matchDesc || matchFragrance || matchCategory || matchScent;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'burn-time') return (b.burnTimeHours || 0) - (a.burnTimeHours || 0);
        // 'featured'
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return 0;
      });
  }, [products, activeCategory, searchQuery, sortBy, scentFilter, diyOnly]);

  return (
    <section id="products-catalog-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
      {/* Header & Tagline */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFE9DF]/90 border border-[#C5A059]/40 text-[#231F1C] text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5 font-sans shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>Artisanal Catalogue &amp; Handcrafted Collections</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#231F1C]">
          Products &amp; DIY Kits
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#5C5248] mt-2 max-w-xl mx-auto leading-relaxed font-light">
          Explore our range of clean-burning natural soy candles, artisanal luxury jars, reed diffusers, and all-in-one DIY candle making kits.
        </p>
      </div>

      {/* Category Filter Pills & Search Controls */}
      <div className="space-y-4 mb-8 bg-white p-4 sm:p-5 rounded-2xl border border-[#EAE3D9] shadow-2xs">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto w-full pb-1 scrollbar-none">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all font-sans ${
                  isActive
                    ? 'bg-[#231F1C] text-[#FAF8F5] shadow-xs'
                    : 'bg-[#FAF8F5] text-[#231F1C] hover:bg-[#F4EFEA] border border-[#EAE3D9]'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Quick Filter Tags (Scent Families & Search/Sort) */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-3 pt-3 border-t border-[#EAE3D9]">
          {/* Scent Family Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0">
            <span className="text-[10.5px] font-bold text-[#5C5248] uppercase tracking-wider mr-1 flex items-center gap-1 font-sans">
              <Filter className="w-3 h-3 text-[#C5A059]" />
              <span>Scent:</span>
            </span>
            <button
              onClick={() => setScentFilter('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold font-sans transition-colors ${
                scentFilter === 'all'
                  ? 'bg-[#231F1C] text-white font-bold'
                  : 'bg-[#FAF8F5] text-[#5C5248] hover:bg-[#EFE9DF]'
              }`}
            >
              All Scents
            </button>
            {(['Floral', 'Woody', 'Gourmand', 'Citrus', 'Fresh', 'Oriental', 'Herbal'] as const).map((scent) => (
              <button
                key={scent}
                onClick={() => setScentFilter(scent)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold font-sans transition-colors ${
                  scentFilter === scent
                    ? 'bg-[#C5A059] text-[#231F1C] font-bold shadow-xs'
                    : 'bg-[#FAF8F5] text-[#5C5248] hover:bg-[#EFE9DF] border border-[#EAE3D9]'
                }`}
              >
                {scent}
              </button>
            ))}

            {/* DIY Only Button */}
            <button
              onClick={() => setDiyOnly(!diyOnly)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold font-sans transition-colors flex items-center gap-1 ml-1 ${
                diyOnly
                  ? 'bg-[#231F1C] text-[#C5A059] font-bold'
                  : 'bg-[#FAF8F5] text-[#231F1C] border border-[#C5A059]/50'
              }`}
            >
              <Package className="w-3 h-3 text-[#C5A059]" />
              <span>DIY Kits Only</span>
            </button>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex items-center gap-2.5 w-full lg:w-auto justify-end">
            {/* Search bar */}
            <div className="relative flex-grow lg:flex-grow-0 sm:w-60">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#C5A059]" />
              <input
                type="text"
                placeholder="Search candle, kit, aroma..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-[#FAF8F5] border border-[#EAE3D9] rounded-xl text-xs focus:outline-none focus:border-[#C5A059] text-[#231F1C] font-sans placeholder:text-gray-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-700"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-[#FAF8F5] border border-[#EAE3D9] text-[#231F1C] text-xs font-bold pl-3 pr-8 py-2 rounded-xl focus:outline-none focus:border-[#C5A059] cursor-pointer font-sans"
              >
                <option value="featured">Bestsellers</option>
                <option value="burn-time">Longest Burn Time</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#C5A059] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Results Counter */}
      <div className="flex items-center justify-between text-xs text-[#5C5248] mb-6 px-1 font-sans">
        <span>
          Showing <strong className="text-[#231F1C] font-bold">{filteredProducts.length}</strong> creations
          {activeCategory !== 'all' ? ` in ${activeCategory}` : ''}
        </span>
        <span className="text-[11px] hidden sm:inline text-[#C5A059] font-bold uppercase tracking-wider">
          ✨ 100% Pure Soy Wax • Zero Paraffin • Hand-poured
        </span>
      </div>

      {/* Grid Display */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              settings={settings}
              onQuickView={onQuickView}
              onTrackClick={onTrackClick}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white border border-dashed border-[#E8E1D5] rounded-3xl p-12 text-center max-w-md mx-auto my-8 shadow-xs">
          <div className="w-12 h-12 rounded-full bg-[#FAF7F2] text-[#D4AF37] flex items-center justify-center mx-auto mb-3 text-2xl">
            🕯️
          </div>
          <h3 className="font-serif text-xl font-bold text-[#4A3F35]">No creations match your filter</h3>
          <p className="font-sans text-xs text-[#6B5E52] mt-1 mb-5">
            Looking for a custom fragrance blend, personalized gift hamper, or bulk workshop kits?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => {
                setSearchQuery('');
                setScentFilter('all');
                setDiyOnly(false);
                onSelectCategory('all');
              }}
              className="px-4 py-2.5 bg-[#FAF7F2] text-[#4A3F35] text-xs font-bold rounded-xl border border-[#E8E1D5] font-sans hover:bg-[#EFE9DF]"
            >
              Reset Filters
            </button>
            <a
              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                'Hi Unique Aroma! I am looking for a custom candle fragrance blend or personalized gift hamper.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold uppercase tracking-wider rounded-xl inline-flex items-center gap-1.5 shadow font-sans"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Ask Artisan on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
