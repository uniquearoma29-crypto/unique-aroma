import React from 'react';
import { Heart, Sparkles, CheckCircle2, ShieldCheck, ArrowUpRight, Flame, Leaf, Package } from 'lucide-react';
import { SiteSettings } from '../../types';

interface BrandStoryProps {
  settings: SiteSettings;
  onExplore: (category?: string) => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ settings, onExplore }) => {
  return (
    <section id="why-uniquearoma-section" className="py-20 bg-[#FAF8F5] text-[#231F1C] relative overflow-hidden border-y border-[#EAE3D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Visual Composition */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-4 sm:space-y-6">
              <div className="rounded-3xl overflow-hidden shadow-xl aspect-[3/4] bg-white border border-[#EAE3D9]">
                <img
                  src="https://images.unsplash.com/photo-1596433809252-260c2745dfdd?auto=format&fit=crop&w=700&q=80"
                  alt="Hand poured soy wax candle making process"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="bg-white p-5 rounded-2xl border border-[#EAE3D9] text-left shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] border border-[#C5A059]/40 flex items-center justify-center mb-2 text-[#C5A059]">
                  <Leaf className="w-4 h-4" />
                </div>
                <h4 className="font-serif text-base font-normal text-[#231F1C]">100% Botanical Soy Wax</h4>
                <p className="font-sans text-xs text-[#5C5248] mt-1 leading-relaxed font-light">
                  Renewable, biodegradable, and clean-burning. We never use paraffin, toxic synthetic stabilizers, or petroleum derivatives.
                </p>
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6 pt-6 sm:pt-10">
              <div className="bg-[#231F1C] text-[#FAF8F5] p-5 rounded-2xl text-left shadow-xl border border-[#231F1C]">
                <span className="font-serif text-4xl font-normal text-[#C5A059] block">50+</span>
                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold block mt-1">
                  Hours Clean Burn
                </span>
                <p className="font-sans text-xs text-[#EAE3D9]/80 mt-2 leading-relaxed font-light">
                  Infused with premium IFRA-certified botanical aromas and organic cotton wicks for a soot-free experience.
                </p>
              </div>
              <div className="rounded-3xl overflow-hidden shadow-xl aspect-[3/4] bg-white border border-[#EAE3D9]">
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80"
                  alt="Handmade luxury scented candle aesthetic"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Right Text Content: Why Unique Aroma */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFE9DF]/80 border border-[#C5A059]/40 text-[#231F1C] text-[10px] font-bold uppercase tracking-[0.2em] font-sans">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Why Unique Aroma</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#231F1C] leading-tight">
              {settings.brandStoryHeading || 'Purity, Craftsmanship & Aromatic Serenity'}
            </h2>

            <p className="font-sans text-base text-[#5C5248] leading-relaxed font-light">
              {settings.brandStoryText || 'Every Unique Aroma candle and kit is born from a love for pure scents and mindful living. Hand-poured in small batches, our creations transform everyday spaces into sanctuaries of calm, comfort, and creative joy.'}
            </p>

            <div className="space-y-3.5 pt-2 font-sans">
              <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-[#EAE3D9] shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#C5A059]">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#231F1C]">IFRA-Certified Botanical Essences</h4>
                  <p className="text-xs text-[#5C5248] mt-0.5 font-light leading-relaxed">
                    Carefully curated essential oils and fine fragrance blends that are 100% free of phthalates, parabens, and synthetic toxins.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 bg-white p-4 rounded-2xl border border-[#EAE3D9] shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#C5A059]/30 flex items-center justify-center flex-shrink-0 mt-0.5 text-[#C5A059]">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#231F1C]">Complete DIY Crafting Kits</h4>
                  <p className="text-xs text-[#5C5248] mt-0.5 font-light leading-relaxed">
                    Everything you need to craft your own custom candles at home: soy wax flakes, candle jars, wicks, fragrance bottles, thermometer, and step-by-step masterclass guide.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onExplore()}
                className="font-sans inline-flex items-center gap-2.5 bg-[#231F1C] hover:bg-[#342E29] text-[#FAF8F5] px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-[0.18em] shadow-md hover:shadow-lg transition-all"
              >
                <span>Browse Products &amp; Kits</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A059]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
