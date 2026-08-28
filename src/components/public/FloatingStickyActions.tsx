import React from 'react';
import { SiteSettings } from '../../types';

const WhatsAppLogo = () => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className="w-7 h-7 fill-current">
    <path d="M16 3.2a12.8 12.8 0 0 0-11 19.35L3.2 28.8l6.4-1.68A12.8 12.8 0 1 0 16 3.2Zm0 23.3a10.45 10.45 0 0 1-5.33-1.46l-.38-.23-3.8 1 1.02-3.7-.25-.4A10.45 10.45 0 1 1 16 26.5Zm5.73-7.83c-.31-.16-1.84-.91-2.12-1.01-.29-.11-.5-.16-.71.16-.21.31-.81 1.01-.99 1.22-.18.21-.36.24-.67.08-.31-.16-1.3-.48-2.48-1.52-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.64 0 1.56 1.13 3.06 1.28 3.27.16.21 2.22 3.39 5.37 4.75.75.32 1.34.51 1.8.65.76.24 1.45.21 2 .13.61-.09 1.84-.75 2.1-1.47.26-.73.26-1.35.18-1.48-.08-.13-.29-.21-.6-.37Z" />
  </svg>
);

interface FloatingStickyActionsProps {
  settings: SiteSettings;
  onTrackClick: (type: 'whatsappBuy' | 'whatsappCatalog' | 'whatsappCommunity' | 'instagram') => void;
}

export const FloatingStickyActions: React.FC<FloatingStickyActionsProps> = ({
  settings,
  onTrackClick,
}) => {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const generalWhatsAppUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Hi Unique Aroma! 🕯️ I would like to explore your artisanal candles and custom DIY candle making kits.'
  )}`;

  return (
    <aside aria-label="WhatsApp Quick Connect" className="fixed bottom-6 right-6 z-40 pointer-events-auto">
      {/* WhatsApp Only Floating Action Button */}
      <a
        id="sticky-whatsapp-btn"
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onTrackClick('whatsappBuy')}
        aria-label="Chat with Unique Aroma on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200"
        title="Chat on WhatsApp"
      >
        <WhatsAppLogo />
        <span className="sr-only">WhatsApp Chat</span>
        
        {/* Pulsing indicator ring */}
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-white"></span>
        </span>
      </a>
    </aside>
  );
};
