import React from 'react';
import { MessageCircle, Sparkles, Eye, ArrowUpRight, Plus, Flame, Check, Leaf, Package } from 'lucide-react';
import { Product, SiteSettings } from '../../types';
import { StorageService } from '../../services/storage';

interface ProductCardProps {
  product: Product;
  settings: SiteSettings;
  onQuickView: (product: Product) => void;
  onTrackClick: (type: 'whatsappBuy' | 'whatsappCatalog') => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  settings,
  onQuickView,
  onTrackClick,
}) => {
  const whatsappUrl = StorageService.generateWhatsAppProductLink(product, settings);

  const handleBuyClick = () => {
    onTrackClick('whatsappBuy');
  };

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'candles':
        return '🕯️';
      case 'luxury-jars':
        return '✨';
      case 'diy-kits':
        return '🎨';
      case 'diffusers':
        return '🌿';
      case 'wax-melts':
        return '🌸';
      case 'gift-hampers':
        return '🎁';
      case 'aromatherapy':
        return '💧';
      default:
        return '🕯️';
    }
  };

  const categoryLabels: Record<string, string> = {
    candles: 'Scented Candle',
    'luxury-jars': 'Luxury Soy Jar',
    'diy-kits': 'DIY Candle Kit',
    diffusers: 'Reed Diffuser',
    'wax-melts': 'Aroma Wax Melts',
    'gift-hampers': 'Gift Hamper',
    aromatherapy: 'Aromatherapy Oil',
  };

  const formattedPrice = `₹${Math.round(product.price).toLocaleString('en-IN')}`;
  const formattedOriginalPrice = product.originalPrice ? `₹${Math.round(product.originalPrice).toLocaleString('en-IN')}` : null;

  return (
    <div
      id={`product-card-${product.id}`}
      className="group relative bg-white border border-[#EAE3D9] rounded-2xl overflow-hidden shadow-2xs hover:shadow-xl hover:border-[#C5A059]/60 transition-all duration-300 flex flex-col justify-between p-4 sm:p-5 text-left"
    >
      {/* Badge (e.g. Bestseller, 100% Soy, Starter Kit) */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-10 bg-[#231F1C] text-[#C5A059] font-sans text-[9.5px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full shadow-xs border border-[#C5A059]/30">
          {product.badge}
        </div>
      )}

      {/* Scent Family / Kit Indicator at top right */}
      <div className="absolute top-3 right-3 z-10 bg-white/95 backdrop-blur-sm px-2.5 py-0.5 rounded-full shadow-2xs border border-[#EAE3D9] text-[9.5px] font-bold text-[#5C5248] uppercase tracking-wider font-sans">
        {product.scentFamily || 'Handcrafted'}
      </div>

      {/* Product Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F5] rounded-xl mb-3 mt-5 sm:mt-0">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />

        {/* Quick View Button */}
        <button
          onClick={() => onQuickView(product)}
          id={`quick-view-btn-${product.id}`}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-2.5 right-2.5 p-2.5 bg-white/95 hover:bg-white text-[#231F1C] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105"
          title="Quick View Scent Profile & Notes"
        >
          <Eye className="w-3.5 h-3.5 text-[#C5A059]" />
        </button>

        {/* Burn Time or Kit Highlight Overlay */}
        {(product.burnTimeHours || product.category === 'diy-kits') && (
          <div className="absolute bottom-2.5 left-2.5 bg-[#231F1C]/90 backdrop-blur-sm text-[#FAF8F5] text-[9.5px] font-bold px-2.5 py-0.5 rounded-md font-sans flex items-center gap-1">
            {product.category === 'diy-kits' ? (
              <>
                <Package className="w-2.5 h-2.5 text-[#C5A059]" />
                <span>Complete DIY Kit</span>
              </>
            ) : (
              <>
                <Flame className="w-2.5 h-2.5 text-[#C5A059]" />
                <span>{product.burnTimeHours} hrs clean burn</span>
              </>
            )}
          </div>
        )}

        {/* Out of Stock Overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-[#231F1C]/75 backdrop-blur-[2px] flex items-center justify-center p-4 text-center">
            <span className="bg-white text-[#231F1C] font-sans text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full shadow">
              Crafting Next Batch
            </span>
          </div>
        )}
      </div>

      {/* Product Content Details */}
      <div className="flex flex-col flex-grow justify-between">
        <div>
          {/* Category */}
          <div className="flex items-center justify-between text-xs text-[#5C5248] mb-1 font-sans">
            <span className="inline-flex items-center gap-1 font-bold text-[10.5px] text-[#C5A059] uppercase tracking-wider">
              <span>{getCategoryEmoji(product.category)}</span>
              <span>{categoryLabels[product.category] || product.category}</span>
            </span>

            {product.waxType && (
              <span className="text-[9.5px] font-medium text-[#5C5248] bg-[#FAF8F5] px-2 py-0.5 rounded border border-[#EAE3D9]">
                {product.waxType}
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif text-base sm:text-lg font-normal text-[#231F1C] leading-snug group-hover:text-[#C5A059] transition-colors cursor-pointer line-clamp-1 mt-0.5"
          >
            {product.name}
          </h3>

          {/* Description */}
          <p className="mt-1 font-sans text-xs text-[#5C5248] line-clamp-2 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Fragrance Notes / Kit Inclusions */}
          {product.fragranceNotes && product.fragranceNotes.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {product.fragranceNotes.slice(0, 3).map((note, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center font-sans text-[9.5px] bg-[#FAF8F5] text-[#231F1C] font-medium px-2 py-0.5 rounded-md border border-[#EAE3D9]"
                >
                  <Sparkles className="w-2.5 h-2.5 mr-1 text-[#C5A059]" />
                  {note}
                </span>
              ))}
            </div>
          )}

          {/* DIY Kit Features Preview */}
          {product.kitFeatures && product.kitFeatures.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {product.kitFeatures.slice(0, 2).map((feat, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center font-sans text-[9.5px] bg-[#FAF8F5] text-[#231F1C] font-medium px-2 py-0.5 rounded-md border border-[#EAE3D9]"
                >
                  <Package className="w-2.5 h-2.5 mr-1 text-[#C5A059]" />
                  {feat}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Price & Action Row */}
        <div className="mt-4 pt-3 border-t border-[#EAE3D9] flex items-center justify-between gap-2">
          <div>
            <span className="font-sans text-[9px] text-[#5C5248] uppercase block tracking-wider font-bold">Price</span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-xl font-normal text-[#231F1C]">
                {formattedPrice}
              </span>
              {formattedOriginalPrice && product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xs text-gray-400 line-through">
                  {formattedOriginalPrice}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <a
              id={`whatsapp-buy-btn-${product.id}`}
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBuyClick}
              className="inline-flex items-center justify-center gap-1.5 font-sans bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white text-[11px] tracking-wider uppercase font-bold px-3.5 py-2 rounded-xl shadow-xs transition-all duration-200 flex-shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Order</span>
              <ArrowUpRight className="w-3 h-3 text-white/80" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
