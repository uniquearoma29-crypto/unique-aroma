import React, { useState } from 'react';
import { X, MessageCircle, Sparkles, Check, Flame, Package, Shield, Share2, Plus, Leaf, Clock } from 'lucide-react';
import { Product, SiteSettings } from '../../types';
import { StorageService } from '../../services/storage';

interface QuickViewModalProps {
  product: Product | null;
  settings: SiteSettings;
  onClose: () => void;
  onTrackClick: (type: 'whatsappBuy') => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  settings,
  onClose,
  onTrackClick,
}) => {
  const [customNote, setCustomNote] = useState('');
  const [selectedCustomization, setSelectedCustomization] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);

  if (!product) return null;

  const combinedNote = [selectedCustomization, customNote].filter(Boolean).join(' | ');

  const dynamicWhatsAppLink = StorageService.generateWhatsAppProductLink(
    product,
    settings,
    combinedNote
  );

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const formattedPrice = `₹${Math.round(product.price).toLocaleString('en-IN')}`;
  const formattedOriginalPrice = product.originalPrice ? `₹${Math.round(product.originalPrice).toLocaleString('en-IN')}` : null;

  return (
    <div
      id="quick-view-modal-backdrop"
      className="fixed inset-0 z-50 bg-[#231F1C]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAF8F5] rounded-3xl max-w-3xl w-full border border-[#EAE3D9] shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 text-left">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2.5 bg-white/90 hover:bg-white text-[#231F1C] rounded-full shadow-md border border-[#EAE3D9] transition-colors"
          aria-label="Close product quick view"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          {/* Left Column: Product Image */}
          <div className="md:col-span-5 relative bg-[#FAF8F5] aspect-square md:aspect-auto">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <div className="absolute top-4 left-4 bg-[#231F1C] text-[#C5A059] text-[9.5px] font-bold px-3 py-1 rounded-full uppercase tracking-[0.2em] font-sans shadow-md border border-[#C5A059]/30">
                {product.badge}
              </div>
            )}
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md border border-[#EAE3D9]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
              <span className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#231F1C] font-sans">
                100% Pure Soy Wax
              </span>
            </div>
          </div>

          {/* Right Column: Information & WhatsApp Order Action */}
          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
            <div>
              {/* Category & Scent Family */}
              <div className="flex items-center justify-between text-xs text-[#5C5248] mb-1.5 font-sans">
                <span className="uppercase tracking-[0.2em] font-bold text-[10px] text-[#C5A059]">
                  {product.category} • {product.scentFamily || 'Handcrafted Aroma'}
                </span>
                {product.burnTimeHours && (
                  <span className="text-[10px] font-bold text-[#231F1C] bg-white px-2 py-0.5 rounded border border-[#EAE3D9] flex items-center gap-1">
                    <Flame className="w-3 h-3 text-[#C5A059]" />
                    <span>{product.burnTimeHours} hrs clean burn</span>
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#231F1C] leading-tight">
                {product.name}
              </h2>

              {/* Price */}
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-serif text-2xl font-normal text-[#231F1C]">
                  {formattedPrice}
                </span>
                {formattedOriginalPrice && product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-gray-400 line-through">
                    {formattedOriginalPrice}
                  </span>
                )}
                {product.inStock ? (
                  <span className="font-sans text-[10px] uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-bold">
                    ✓ Handcrafted &amp; Ready
                  </span>
                ) : (
                  <span className="font-sans text-[10px] uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 font-bold">
                    Crafting Next Batch
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="mt-3 font-sans text-xs sm:text-sm text-[#5C5248] leading-relaxed font-light">
                {product.description}
              </p>

              {/* Fragrance Scent Notes Pyramid */}
              {product.scentNotes && (
                <div className="mt-4 p-3.5 bg-white rounded-2xl border border-[#EAE3D9] shadow-2xs">
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#231F1C] block mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                    Scent Pyramid Profile:
                  </span>
                  <div className="grid grid-cols-3 gap-2 text-center font-sans">
                    <div className="bg-[#FAF8F5] p-2 rounded-xl border border-[#EAE3D9]">
                      <span className="text-[9.5px] text-[#5C5248] uppercase block font-bold">Top Note</span>
                      <span className="block text-xs font-bold text-[#231F1C] mt-0.5">{product.scentNotes.top}</span>
                    </div>
                    <div className="bg-[#FAF8F5] p-2 rounded-xl border border-[#EAE3D9]">
                      <span className="text-[9.5px] text-[#5C5248] uppercase block font-bold">Heart Note</span>
                      <span className="block text-xs font-bold text-[#231F1C] mt-0.5">{product.scentNotes.middle}</span>
                    </div>
                    <div className="bg-[#FAF8F5] p-2 rounded-xl border border-[#EAE3D9]">
                      <span className="text-[9.5px] text-[#5C5248] uppercase block font-bold">Base Note</span>
                      <span className="block text-xs font-bold text-[#231F1C] mt-0.5">{product.scentNotes.base}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Fragrance Key Accents */}
              {product.fragranceNotes && product.fragranceNotes.length > 0 && (
                <div className="mt-4">
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#231F1C] block mb-1.5 flex items-center gap-1">
                    <Leaf className="w-3.5 h-3.5 text-[#C5A059]" />
                    Aromatherapeutic Accents:
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-sans">
                    {product.fragranceNotes.map((note, i) => (
                      <span
                        key={i}
                        className="text-[11px] bg-white text-[#231F1C] px-2.5 py-1 rounded-lg border border-[#EAE3D9] font-medium"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* DIY Kit Features */}
              {product.kitFeatures && product.kitFeatures.length > 0 && (
                <div className="mt-4">
                  <span className="font-sans text-xs font-bold uppercase tracking-wider text-[#231F1C] block mb-1.5 flex items-center gap-1">
                    <Package className="w-3.5 h-3.5 text-[#C5A059]" />
                    Kit Inclusions &amp; Materials:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 font-sans">
                    {product.kitFeatures.map((feat, i) => (
                      <div
                        key={i}
                        className="text-[11px] bg-white text-[#231F1C] p-2 rounded-lg border border-[#EAE3D9] flex items-center gap-1.5"
                      >
                        <Check className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Customization Options */}
              {product.customizations && product.customizations.length > 0 && (
                <div className="mt-4">
                  <label className="block font-sans text-xs font-bold uppercase tracking-wider text-[#231F1C] mb-1.5">
                    Select Jar / Lid Preference:
                  </label>
                  <div className="flex flex-wrap gap-2 font-sans">
                    {product.customizations.map((cust, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedCustomization(selectedCustomization === cust ? '' : cust)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                          selectedCustomization === cust
                            ? 'bg-[#231F1C] text-[#FAF8F5] border-[#231F1C]'
                            : 'bg-white text-[#231F1C] border-[#EAE3D9] hover:bg-[#FAF8F5]'
                        }`}
                      >
                        {selectedCustomization === cust ? '✓ ' : ''}{cust}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Special Instructions (e.g. gift note, custom packaging) */}
              <div className="mt-4 font-sans">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#231F1C] mb-1.5">
                  Gift Message or Custom Note (optional):
                </label>
                <input
                  type="text"
                  placeholder="e.g. Include handwritten birthday card / Ribbon gift wrap"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#EAE3D9] rounded-xl text-xs text-[#231F1C] placeholder:text-gray-400 focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-6 pt-4 border-t border-[#EAE3D9] flex items-center gap-2 sm:gap-3 font-sans">
              <a
                href={dynamicWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackClick('whatsappBuy')}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.98] text-white font-bold text-xs tracking-wider uppercase py-3.5 px-4 rounded-xl shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Order on WhatsApp</span>
              </a>

              <button
                onClick={handleShare}
                className="p-3.5 bg-white hover:bg-[#FAF8F5] text-[#231F1C] rounded-xl border border-[#EAE3D9] transition-colors"
                title="Share creation"
              >
                {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4 text-[#5C5248]" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
