import React from 'react';
import { MessageCircle, ArrowRight, Sparkles, CheckCircle2, Flame, Leaf, Package } from 'lucide-react';
import { SiteSettings } from '../../types';

interface HeroProps {
  settings: SiteSettings;
  onExplore: (category?: string) => void;
  onTrackClick: (type: 'whatsappBuy' | 'whatsappCatalog') => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onExplore, onTrackClick }) => {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const directWhatsAppUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Hi Unique Aroma! 🕯️ I would like to order your handcrafted candles / DIY kits. Please share your current catalog.'
  )}`;

  return (
    <section className="relative overflow-hidden pt-6 pb-12 lg:py-12 bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5] to-[#F5EFE6]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Limited, refined details */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Haute Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#EFE9DF]/80 border border-[#C5A059]/40 text-[#231F1C] text-[11px] font-bold uppercase tracking-[0.2em] font-sans shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse" />
              <span>100% Pure Soy Wax • Hand-Poured in Small Batches</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#231F1C] tracking-tight leading-[1.12]">
              Illuminating Spaces with <span className="italic font-normal text-[#C5A059]">Artisanal Aromas</span> &amp; DIY Kits.
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#5C5248] max-w-xl leading-relaxed font-light">
              Discover clean-burning natural soy candles infused with IFRA-certified botanical fragrances, and complete DIY kits crafted to inspire mindfulness in your home sanctuary.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onExplore()}
                className="font-sans bg-[#231F1C] hover:bg-[#342E29] text-[#FAF8F5] px-8 py-4 text-xs tracking-[0.18em] uppercase font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2.5"
              >
                <span>View Products Catalogue</span>
                <ArrowRight className="w-4 h-4 text-[#C5A059]" />
              </button>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackClick('whatsappBuy')}
                className="font-sans bg-[#25D366] hover:bg-[#20ba59] text-white px-7 py-4 text-xs tracking-[0.18em] uppercase font-bold rounded-xl shadow-xs transition-all flex items-center gap-2.5"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Order on WhatsApp</span>
              </a>
            </div>

            {/* Haute 3 Core Pillars */}
            <div className="pt-6 border-t border-[#EAE3D9] grid grid-cols-3 gap-3.5 font-sans">
              <div className="p-3.5 bg-white border border-[#EAE3D9] rounded-2xl text-left shadow-2xs">
                <Leaf className="w-4 h-4 text-[#C5A059]" />
                <h4 className="text-xs font-bold text-[#231F1C] mt-2">100% Soy Wax</h4>
                <p className="text-[11px] text-[#5C5248] mt-0.5">Zero paraffin soot</p>
              </div>

              <div className="p-3.5 bg-white border border-[#EAE3D9] rounded-2xl text-left shadow-2xs">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <h4 className="text-xs font-bold text-[#231F1C] mt-2">IFRA Certified</h4>
                <p className="text-[11px] text-[#5C5248] mt-0.5">Toxin-free essences</p>
              </div>

              <div className="p-3.5 bg-white border border-[#EAE3D9] rounded-2xl text-left shadow-2xs">
                <Package className="w-4 h-4 text-[#C5A059]" />
                <h4 className="text-xs font-bold text-[#231F1C] mt-2">DIY Starter Kits</h4>
                <p className="text-[11px] text-[#5C5248] mt-0.5">Complete sets included</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C5A059]/30 aspect-[4/5] bg-[#FAF8F5] group">
                <img
                  src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80"
                  alt="Artisanal French Lavender Soy Candle by Unique Aroma"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#231F1C]/90 via-[#231F1C]/30 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-[#EAE3D9]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                  <span className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#231F1C] font-sans">
                    Handcrafted in India
                  </span>
                </div>

                {/* Bottom Card Content */}
                <div className="absolute bottom-6 left-6 right-6 text-white text-left font-sans">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold">
                    Signature Creation
                  </span>
                  <h2 className="font-serif text-2xl font-normal mt-1 text-white">
                    French Lavender &amp; Vanilla Soy Jar
                  </h2>
                  <p className="text-xs text-[#EAE3D9]/90 mt-1 line-clamp-2 font-light">
                    Calming French lavender buds, Madagascar vanilla bean, and 50+ hours clean soot-free burn.
                  </p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/20">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl font-normal text-[#C5A059] font-serif">₹599</span>
                      <span className="text-xs text-gray-400 line-through">₹799</span>
                    </div>
                    <button
                      onClick={() => onExplore('candles')}
                      className="px-4 py-2 bg-[#C5A059] hover:bg-[#b59049] text-[#231F1C] rounded-xl text-xs font-bold tracking-wider uppercase shadow transition-colors"
                    >
                      Explore Candles
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
