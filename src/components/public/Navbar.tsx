import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, MessageCircle, Instagram, Menu, X, BookOpen, ChevronDown, PhoneCall, Users, ShoppingBag, ArrowUpRight, Mail } from 'lucide-react';
import { SiteSettings, ProductCategory } from '../../types';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  settings: SiteSettings;
  currentView: 'home' | 'products' | 'why' | 'admin' | 'deliverables';
  onNavigate: (view: 'home' | 'products' | 'why' | 'admin' | 'deliverables', category?: string) => void;
  onOpenDeliverables: () => void;
  onTrackClick: (type: 'whatsappBuy' | 'whatsappCatalog' | 'whatsappCommunity' | 'instagram') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  currentView,
  onNavigate,
  onOpenDeliverables,
  onTrackClick,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactDropdownOpen, setContactDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const generalWhatsAppChatUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Hi Unique Aroma! 🕯️ I would like to inquire about your handcrafted scented candles & DIY kits.'
  )}`;
  const whatsappCatalogUrl = settings.whatsappCatalogUrl || `https://wa.me/c/${cleanPhone}`;
  const whatsappCommunityUrl = settings.whatsappCommunityUrl || `https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hi Unique Aroma! I would like to join the VIP Candle Enthusiasts Club.')}`;
  const instagramUrl = settings.instagramUrl || 'https://www.instagram.com/unique_aroma_29';
  const emailAddress = settings.email || 'uniquearoma29@gmail.com';

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setContactDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleWhyUniqueAromaClick = () => {
    onNavigate('why');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE3D9] transition-all duration-300 shadow-xs">
      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <div className="flex items-center">
            <button
              onClick={() => onNavigate('home')}
              className="text-left group flex items-center gap-3.5 focus:outline-none"
            >
              <span className="group-hover:scale-105 transition-transform">
                <BrandMark />
              </span>
              <div>
                <span className="font-serif text-2xl sm:text-3xl font-normal text-[#231F1C] tracking-tight block leading-none">
                  {settings.brandName || 'Unique Aroma'}
                </span>
                <span className="font-sans text-[9.5px] tracking-[0.28em] uppercase text-[#C5A059] font-bold block mt-1">
                  Artisanal Candles & DIY Kits
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Nav Links: Homepage, Products, Why Unique Aroma, Contact Us */}
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-10 font-sans text-xs tracking-[0.15em] uppercase font-semibold text-[#231F1C]">
            <button
              onClick={() => onNavigate('home')}
              className={`transition-all pb-1 ${
                currentView === 'home'
                  ? 'border-b-2 border-[#C5A059] text-[#231F1C] font-bold'
                  : 'text-[#5C5248] hover:text-[#C5A059]'
              }`}
            >
              Homepage
            </button>

            <button
              onClick={() => onNavigate('products')}
              className={`transition-all pb-1 ${
                currentView === 'products'
                  ? 'border-b-2 border-[#C5A059] text-[#231F1C] font-bold'
                  : 'text-[#5C5248] hover:text-[#C5A059]'
              }`}
            >
              Products
            </button>

            <button
              onClick={handleWhyUniqueAromaClick}
              className="text-[#5C5248] hover:text-[#C5A059] transition-colors pb-1"
            >
              Why Unique Aroma
            </button>

            {/* Contact Us Dropdown with Official Channels */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setContactDropdownOpen(!contactDropdownOpen)}
                className="inline-flex items-center gap-1.5 text-[#5C5248] hover:text-[#C5A059] transition-colors focus:outline-none py-1"
                aria-expanded={contactDropdownOpen}
              >
                <span>Contact Us</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${contactDropdownOpen ? 'rotate-180 text-[#C5A059]' : ''}`} />
              </button>

              {/* Contact Us Popover with Official Channels */}
              {contactDropdownOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-[#FAF8F5] rounded-2xl border border-[#EAE3D9] shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200 text-left">
                  <div className="pb-3 mb-3 border-b border-[#EAE3D9]">
                    <span className="text-[9.5px] uppercase font-bold tracking-[0.2em] text-[#C5A059] block">
                      Direct Official Channels
                    </span>
                    <h4 className="font-serif text-base font-normal text-[#231F1C] mt-0.5">
                      Connect with Unique Aroma
                    </h4>
                  </div>

                  <div className="space-y-2.5">
                    {/* 1. Official WhatsApp Chat Link */}
                    <a
                      href={generalWhatsAppChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        onTrackClick('whatsappBuy');
                        setContactDropdownOpen(false);
                      }}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 text-[#128C7E] transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#25D366] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                          <MessageCircle className="w-4 h-4 fill-white" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#1e7e34] block">WhatsApp Chat</span>
                          <span className="text-[10px] text-gray-600">Direct message & inquiries</span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#128C7E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    {/* 2. Official WhatsApp Catalogue */}
                    <a
                      href={whatsappCatalogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        onTrackClick('whatsappCatalog');
                        setContactDropdownOpen(false);
                      }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white hover:bg-[#F4EFEA] border border-[#EAE3D9] text-[#231F1C] transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#231F1C] text-[#C5A059] flex items-center justify-center flex-shrink-0 shadow-xs">
                          <ShoppingBag className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#231F1C] block">WhatsApp Catalogue</span>
                          <span className="text-[10px] text-[#5C5248]">Browse in WhatsApp store</span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    {/* 3. Official WhatsApp Community Link */}
                    <a
                      href={whatsappCommunityUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        onTrackClick('whatsappCommunity');
                        setContactDropdownOpen(false);
                      }}
                      className="flex items-center justify-between p-3 rounded-xl bg-white hover:bg-[#F4EFEA] border border-[#EAE3D9] text-[#231F1C] transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#25D366]/20 text-[#128C7E] flex items-center justify-center flex-shrink-0">
                          <Users className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#231F1C] block">WhatsApp Community</span>
                          <span className="text-[10px] text-[#5C5248]">VIP Candle club & discounts</span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#128C7E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    {/* 4. Official Instagram Link */}
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        onTrackClick('instagram');
                        setContactDropdownOpen(false);
                      }}
                      className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-amber-500/10 hover:from-purple-500/20 hover:via-pink-500/20 hover:to-amber-500/20 border border-pink-200 text-pink-700 transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                          <Instagram className="w-4 h-4" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-pink-900 block">Instagram Profile</span>
                          <span className="text-[10px] text-pink-700">{settings.instagramHandle || '@unique_aroma_29'}</span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-pink-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    {/* 5. Official Studio Email Link */}
                    <a
                      href={`mailto:${emailAddress}`}
                      onClick={() => setContactDropdownOpen(false)}
                      className="flex items-center justify-between p-3 rounded-xl bg-white hover:bg-[#F4EFEA] border border-[#EAE3D9] text-[#231F1C] transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-[#C5A059]/20 text-[#8A662F] flex items-center justify-center flex-shrink-0 shadow-xs">
                          <Mail className="w-4 h-4 text-[#8A662F]" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#231F1C] block">Email Studio</span>
                          <span className="text-[10px] text-[#5C5248]">{emailAddress}</span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white text-[#231F1C] border border-[#EAE3D9]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FAF8F5] border-b border-[#EAE3D9] px-4 pt-3 pb-6 space-y-4">
          <div className="grid grid-cols-1 gap-2 font-sans text-xs uppercase tracking-wider font-bold text-[#231F1C]">
            <button
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className={`text-left px-3.5 py-2.5 rounded-xl transition-colors ${
                currentView === 'home' ? 'bg-[#231F1C] text-white' : 'bg-white border border-[#EAE3D9]'
              }`}
            >
              🕯️ Homepage
            </button>
            <button
              onClick={() => {
                onNavigate('products');
                setMobileMenuOpen(false);
              }}
              className={`text-left px-3.5 py-2.5 rounded-xl transition-colors ${
                currentView === 'products' ? 'bg-[#231F1C] text-white' : 'bg-white border border-[#EAE3D9]'
              }`}
            >
              ✨ Products & Catalogue
            </button>
            <button
              onClick={() => {
                handleWhyUniqueAromaClick();
                setMobileMenuOpen(false);
              }}
              className="text-left px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE3D9] hover:bg-[#F4EFEA]"
            >
              🌿 Why Unique Aroma
            </button>
          </div>

          {/* Official Contact Us Buttons in Mobile Drawer */}
          <div className="pt-3 border-t border-[#EAE3D9] space-y-2">
            <span className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#C5A059] block text-left">
              Official Direct Channels
            </span>

            {/* Official WhatsApp Chat */}
            <a
              href={generalWhatsAppChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onTrackClick('whatsappBuy');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-xs"
            >
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Chat</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Official WhatsApp Catalogue */}
            <a
              href={whatsappCatalogUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onTrackClick('whatsappCatalog');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white border border-[#EAE3D9] text-[#231F1C] text-xs font-bold uppercase tracking-wider rounded-xl"
            >
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#C5A059]" />
                <span>WhatsApp Catalogue</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Official WhatsApp Community Link */}
            <a
              href={whatsappCommunityUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onTrackClick('whatsappCommunity');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white border border-[#EAE3D9] text-[#231F1C] text-xs font-bold uppercase tracking-wider rounded-xl"
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Community</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Official Instagram Link */}
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                onTrackClick('instagram');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white border border-pink-200 text-pink-700 text-xs font-bold uppercase tracking-wider rounded-xl"
            >
              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-pink-600" />
                <span>Instagram Profile</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Official Email Link */}
            <a
              href={`mailto:${emailAddress}`}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 bg-white border border-[#EAE3D9] text-[#231F1C] text-xs font-bold uppercase tracking-wider rounded-xl"
            >
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8A662F]" />
                <span>{emailAddress}</span>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
