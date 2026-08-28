import React from 'react';
import { MessageCircle, Instagram, ArrowUpRight, Mail } from 'lucide-react';
import { SiteSettings } from '../../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (view: 'home' | 'products' | 'why' | 'admin', category?: string) => void;
  onTrackClick: (type: 'whatsappBuy' | 'whatsappCatalog' | 'whatsappCommunity' | 'instagram') => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  onNavigate,
  onTrackClick,
}) => {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const generalWhatsAppChatUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Hi Unique Aroma! 🕯️ I would like to inquire about your handcrafted candles.'
  )}`;
  const instagramUrl = settings.instagramUrl || 'https://www.instagram.com/unique_aroma_29';
  const emailAddress = settings.email || 'uniquearoma29@gmail.com';

  return (
    <footer className="bg-[#231F1C] text-[#FAF8F5] pt-8 pb-5 border-t border-[#342E29]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-6 border-b border-white/10 text-left">
          {/* Brand Column */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <BrandMark size="small" dark />
              <span className="font-serif text-2xl font-normal tracking-tight text-[#FAF8F5]">
                {settings.brandName || 'Unique Aroma'}
              </span>
            </div>
            <p className="font-sans text-xs text-[#EAE3D9]/70 max-w-sm leading-relaxed font-light">
              {settings.brandTagline || 'Create. Relax. Illuminate. Handmade with Love.'} Handcrafted in small batches with 100% natural soy wax, IFRA-certified fine fragrances, and lead-free organic cotton wicks.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Explore
            </h4>
            <ul className="space-y-2 font-sans text-xs text-[#EAE3D9]/75 font-light">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  Homepage
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('products')}
                  className="hover:text-white transition-colors"
                >
                  All Products &amp; Kits
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('why');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Why Unique Aroma
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Inquiries & Social */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-[#C5A059]">
              Direct Inquiries
            </h4>
            <ul className="space-y-2 font-sans text-xs text-[#EAE3D9]/75 font-light">
              <li>
                <a
                  href={generalWhatsAppChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onTrackClick('whatsappBuy')}
                  className="hover:text-[#25D366] transition-colors inline-flex items-center gap-1.5 text-[#EAE3D9]/90 font-normal"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>+{settings.whatsappNumber}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#EAE3D9]/50" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${emailAddress}`}
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5 text-[#EAE3D9]/90 font-normal"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{emailAddress}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#EAE3D9]/50" />
                </a>
              </li>
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onTrackClick('instagram')}
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5 text-[#EAE3D9]/90 font-normal"
                >
                  <Instagram className="w-3.5 h-3.5 text-pink-400" />
                  <span>{settings.instagramHandle || '@unique_aroma_29'}</span>
                  <ArrowUpRight className="w-3 h-3 text-[#EAE3D9]/50" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#EAE3D9]/60 gap-3 font-sans font-light">
          <p>© {new Date().getFullYear()} {settings.brandName || 'Unique Aroma'}. All rights reserved.</p>
          <div className="flex items-center gap-1.5">
            <span>100% Pure Soy Wax • Zero Paraffin</span>
            <BrandMark size="small" dark />
          </div>
        </div>
      </div>
    </footer>
  );
};

