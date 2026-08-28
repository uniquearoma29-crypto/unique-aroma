import React from 'react';
import { Instagram, MessageCircle, Sparkles, Users, ArrowUpRight, Heart, Bell, ShoppingBag } from 'lucide-react';
import { SiteSettings } from '../../types';

interface SocialCommunitySectionProps {
  settings: SiteSettings;
  onTrackClick: (type: 'whatsappCommunity' | 'whatsappCatalog' | 'instagram') => void;
}

export const SocialCommunitySection: React.FC<SocialCommunitySectionProps> = ({
  settings,
  onTrackClick,
}) => {
  const instagramPosts = [
    {
      img: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80',
      caption: 'French Lavender & Vanilla Soy Jar with soothing botanical notes ✨ #PureSoy #UniqueAroma',
      likes: '920',
    },
    {
      img: 'https://images.unsplash.com/photo-1596433809252-260c2745dfdd?auto=format&fit=crop&w=600&q=80',
      caption: 'Making your own scented candles at home with our All-In-One DIY Candle Kit 🎨 #CandleMaking',
      likes: '1.4k',
    },
    {
      img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
      caption: 'Mysore Sandalwood & Amber Luxury Jar creating warm ambient evening vibes 🕯️ #LuxuryHome',
      likes: '1.1k',
    },
    {
      img: 'https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=600&q=80',
      caption: 'Fresh Lemongrass & Green Tea Reed Diffusers for continuous flame-free freshness 🌿 #Aromatherapy',
      likes: '870',
    },
  ];

  return (
    <section className="py-16 bg-[#FAF7F2] border-t border-[#E8E1D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Banner: WhatsApp VIP Candle Enthusiasts Club */}
        <div className="bg-[#4A3F35] text-[#FDFBF7] rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl border border-[#3B2D26]">
          <div className="absolute top-0 right-0 -z-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 text-left space-y-4 font-sans">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider border border-white/15">
                <Users className="w-3.5 h-3.5" />
                <span>Candle Lovers Community</span>
              </span>

              <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
                Join the Unique Aroma VIP Club
              </h3>

              <p className="text-sm sm:text-base text-[#E8E1D5]/90 leading-relaxed max-w-2xl font-normal">
                Enjoy priority access to limited seasonal scent releases, exclusive member discounts, DIY candle pouring tutorials, and personalized gift hamper consultation.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={settings.whatsappCommunityUrl || `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent('Hi Unique Aroma! I would like to join the VIP Candle Enthusiasts Club.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onTrackClick('whatsappCommunity')}
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Join VIP WhatsApp Club</span>
                </a>

                <a
                  href={settings.whatsappCatalogUrl || `https://wa.me/c/${settings.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onTrackClick('whatsappCatalog')}
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-xl border border-white/20 transition-all"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                  <span>WhatsApp Catalogue</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white/5 border border-white/10 p-6 rounded-2xl text-left space-y-3 shadow-lg font-sans">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                <Bell className="w-4 h-4" />
                <span>Member Privileges</span>
              </div>
              <ul className="space-y-2.5 text-xs text-[#E8E1D5]">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  15% Off Your First Handcrafted Candle Order
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  Seasonal Fragrance Pre-Release Drops
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  DIY Kit Crafting Masterclass Videos
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Section 2: Instagram Feed Showcase */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 text-left">
            <div>
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#D4AF37] block">
                Artisanal Feed
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#4A3F35] mt-1">
                Follow Us on Instagram
              </h3>
              <p className="font-sans text-xs text-[#6B5E52] mt-1">
                Tag <strong className="text-[#4A3F35] font-bold">{settings.instagramHandle || '@uniquearoma.creations'}</strong> when lighting your candle to be featured!
              </p>
            </div>

            <a
              href={settings.instagramUrl || 'https://instagram.com/uniquearoma.creations'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrackClick('instagram')}
              className="font-sans inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4A3F35] hover:text-[#D4AF37] bg-white border border-[#E8E1D5] px-4 py-2.5 rounded-xl self-start sm:self-auto shadow-xs transition-all"
            >
              <Instagram className="w-4 h-4 text-pink-600" />
              <span>Visit {settings.instagramHandle || '@uniquearoma.creations'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {instagramPosts.map((post, index) => (
              <a
                key={index}
                href={settings.instagramUrl || 'https://instagram.com/uniquearoma.creations'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackClick('instagram')}
                className="group relative rounded-2xl overflow-hidden aspect-square bg-white border border-[#E8E1D5] shadow-xs hover:shadow-md transition-all"
              >
                <img
                  src={post.img}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#4A3F35]/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between text-white text-left font-sans">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1 font-semibold">
                      <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400" />
                      {post.likes}
                    </span>
                    <Instagram className="w-4 h-4 opacity-80" />
                  </div>
                  <p className="text-xs text-white line-clamp-3 leading-relaxed">
                    {post.caption}
                  </p>
                  <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-bold">
                    View on Instagram →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
