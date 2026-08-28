export const PROJECT_DIRECTORY_STRUCTURE = `unique-aroma-store/
├── .env.local                     # Supabase & WhatsApp configuration keys
├── .env.example                   # Template env file for team onboarding
├── app/                           # Next.js 14+ App Router
│   ├── favicon.ico
│   ├── globals.css                # Tailwind imports + custom luxury fonts
│   ├── layout.tsx                 # Root layout with Metadata & Floating WhatsApp
│   ├── page.tsx                   # Landing Page (Hero, Story, Featured, Links)
│   ├── products/                  # Product Catalog view
│   │   ├── page.tsx               # Product Grid with Category/Scent Filters
│   │   └── [id]/                  # Single Product Deep-dive Page
│   │       └── page.tsx
│   ├── admin/                     # Protected Admin Dashboard
│   │   ├── layout.tsx             # Auth Guard Layout
│   │   ├── page.tsx               # Dashboard Overview & Quick Analytics
│   │   ├── links/                 # WhatsApp & Social Link Manager
│   │   │   └── page.tsx
│   │   └── inventory/             # CRUD Inventory Management
│   │       └── page.tsx
│   └── api/                       # Next.js Server Routes
│       ├── products/route.ts      # Server-side Supabase CRUD handlers
│       └── settings/route.ts      # Site settings update endpoints
├── components/                    # Reusable UI & Client Components
│   ├── public/
│   │   ├── Navbar.tsx             # Brand header with Instagram/Catalog links
│   │   ├── Hero.tsx               # Minimalist Hero banner with CTA
│   │   ├── BrandStory.tsx         # Brand philosophy section
│   │   ├── ProductCard.tsx        # Card with dynamic WhatsApp redirect logic
│   │   ├── ProductGrid.tsx        # Filterable & searchable product grid
│   │   ├── QuickViewModal.tsx     # Deep dive scent/kit contents preview
│   │   ├── StickySocialBar.tsx    # Floating sticky buttons (WhatsApp & IG)
│   │   ├── InstagramGallery.tsx   # Curated IG lifestyle feed integration
│   │   └── Footer.tsx             # Studio notes & WhatsApp community invite
│   └── admin/
│       ├── AdminAuthGuard.tsx     # Session protection wrapper
│       ├── LinkManagerForm.tsx    # Global social/catalog link updater
│       ├── InventoryManager.tsx   # CRUD table with modal editors
│       ├── ImageUploader.tsx      # Supabase Storage bucket drag-and-drop
│       └── AnalyticsSummary.tsx   # WhatsApp click & inquiry monitor
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Client-side Supabase browser client
│   │   ├── server.ts              # Server-side Supabase server client
│   │   └── types.ts               # Database TypeScript definitions
│   ├── whatsapp.ts                # Deep link generator & template replacer
│   └── utils.ts                   # Tailwind cn() and currency formatters
├── supabase/
│   └── migrations/
│       └── 20250101000000_init_schema.sql  # Full SQL schema, RLS, & seed
├── public/
│   └── assets/                    # Optimized logos, textures, icons
├── tailwind.config.ts             # Custom warm cream/gold/earthy palette
├── next.config.mjs
├── tsconfig.json
└── package.json`;

export const SUPABASE_DATABASE_SCHEMA_SQL = `-- ==========================================================
-- UNIQUE AROMA: SUPABASE POSTGRES DATABASE SCHEMA
-- Artisanal Candles, Handmade Gifts & DIY Painting Kits
-- ==========================================================

-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CREATE PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('candles', 'gifts', 'diy-kits', 'holiday')),
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    secondary_images TEXT[] DEFAULT '{}',
    scent_notes TEXT[] DEFAULT '{}',     -- E.g. ARRAY['Golden Amber', 'Smoked Vanilla']
    kit_contents TEXT[] DEFAULT '{}',    -- E.g. ARRAY['Pre-sketched Canvas', '12 Gouache Pots']
    materials VARCHAR(255),              -- E.g. '100% Organic Soy Wax, Cotton Wick'
    burn_time VARCHAR(50),               -- E.g. '50-55 Hours'
    in_stock BOOLEAN NOT NULL DEFAULT true,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    badge VARCHAR(50),                   -- E.g. 'Bestseller', 'Artisan Pick'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. CREATE SITE SETTINGS TABLE (Singleton row design)
CREATE TABLE IF NOT EXISTS public.site_settings (
    id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    brand_name VARCHAR(100) NOT NULL DEFAULT 'Unique Aroma',
    brand_tagline TEXT NOT NULL DEFAULT 'Create. Relax. Illuminate. Handmade with Love',
    whatsapp_number VARCHAR(30) NOT NULL DEFAULT '15551234567',
    whatsapp_message_template TEXT NOT NULL DEFAULT 'Hi Unique Aroma! ✨ I would like to purchase "{product_name}" ({product_price}). Is it currently in stock?',
    whatsapp_catalog_url TEXT DEFAULT 'https://wa.me/c/15551234567',
    whatsapp_community_url TEXT DEFAULT 'https://chat.whatsapp.com/sampleUniqueAromaVIP',
    instagram_handle VARCHAR(100) DEFAULT '@uniquearoma.creations',
    instagram_url TEXT DEFAULT 'https://instagram.com/uniquearoma.creations',
    announcement_text TEXT DEFAULT '✨ Complimentary handcrafted botanical gift box on orders over $60',
    show_announcement BOOLEAN DEFAULT true,
    currency_symbol VARCHAR(10) DEFAULT '$',
    brand_story_heading TEXT DEFAULT 'Every frame tells a story.',
    brand_story_text TEXT DEFAULT 'Born from a devotion to slow living and tactile art...',
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. CREATE CLICK ANALYTICS TABLE (WhatsApp & Instagram conversion tracking)
CREATE TABLE IF NOT EXISTS public.click_analytics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_type VARCHAR(50) NOT NULL CHECK (event_type IN ('whatsapp_buy', 'whatsapp_catalog', 'whatsapp_community', 'instagram_visit', 'product_view')),
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. AUTO-UPDATE TIMESTAMP TRIGGER
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER on_product_updated
    BEFORE UPDATE ON public.products
    FOR EACH ROW
    EXECUTE PROCEDURE public.handle_updated_at();

CREATE TRIGGER on_site_settings_updated
    BEFORE UPDATE ON public.site_settings
    FOR EACH ROW
    EXECUTE PROCEDURE public.handle_updated_at();

-- 6. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.click_analytics ENABLE ROW LEVEL SECURITY;

-- Public can read products and site settings
CREATE POLICY "Public products are viewable by everyone" 
    ON public.products FOR SELECT USING (true);

CREATE POLICY "Site settings are viewable by everyone" 
    ON public.site_settings FOR SELECT USING (true);

-- Authenticated admins have full CRUD access
CREATE POLICY "Admins have full access to products" 
    ON public.products FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admins have full access to site settings" 
    ON public.site_settings FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Public can insert click events
CREATE POLICY "Public can log analytics events" 
    ON public.click_analytics FOR INSERT WITH CHECK (true);

-- Admins can read analytics
CREATE POLICY "Admins can view analytics" 
    ON public.click_analytics FOR SELECT TO authenticated USING (true);

-- 7. SEED INITIAL SITE SETTINGS
INSERT INTO public.site_settings (id, brand_name, brand_tagline, whatsapp_number, whatsapp_message_template, instagram_handle, instagram_url)
VALUES (
    1,
    'Unique Aroma',
    'Create. Relax. Illuminate. Handmade with Love',
    '15551234567',
    'Hi Unique Aroma! ✨ I would like to order "{product_name}" ({product_price}). Please let me know how to proceed!',
    '@uniquearoma.creations',
    'https://instagram.com/uniquearoma.creations'
) ON CONFLICT (id) DO NOTHING;`;

export const TAILWIND_CONFIG_CODE = `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Unique Aroma Signature Palette: Cream, Gold & Earthy Tones
        cream: {
          50: '#FDFBF7',
          100: '#FAF7F2',   // Primary canvas background
          200: '#F4EFE6',   // Card background & subtle containers
          300: '#EBE2D4',   // Borders & subtle dividers
          400: '#D9CDBC',
          500: '#C2B39F',
        },
        gold: {
          50: '#FBF8EF',
          100: '#F5EDD6',
          200: '#EBD9A7',
          300: '#DFBE70',
          400: '#D4AF37',   // Classic Gold Accent
          500: '#C5A059',   // Signature Warm Antique Gold
          600: '#A98342',   // Dark Gold / Hover states
          700: '#8A662F',
        },
        earth: {
          terracotta: '#C27357', // Warm clay for DIY Kits & highlights
          terracottaDark: '#A3563C',
          sand: '#E6DC handle',
          amber: '#D97706',
          sage: '#7D8B78',       // Subtle botanical herbal accent
          espresso: '#2C2420',   // Deep warm text color (No harsh pure black)
          charcoal: '#3F352E',
          muted: '#7A6E65',      // Secondary caption color
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft-glow': '0 10px 30px -10px rgba(197, 160, 89, 0.15)',
        'artisan': '0 4px 20px -2px rgba(44, 36, 32, 0.06)',
        'artisan-hover': '0 12px 32px -4px rgba(44, 36, 32, 0.12)',
      },
      backgroundImage: {
        'parchment-pattern': 'radial-gradient(#C5A059 0.75px, transparent 0.75px)',
      }
    },
  },
  plugins: [],
};`;

export const PRODUCT_CARD_COMPONENT_CODE = `// components/public/ProductCard.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { MessageCircle, Sparkles, Eye, ArrowUpRight } from 'lucide-react';
import { Product, SiteSettings } from '@/types';

interface ProductCardProps {
  product: Product;
  settings: SiteSettings;
  onQuickView?: (product: Product) => void;
  onTrackClick?: (type: 'whatsappBuy' | 'productView') => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  settings,
  onQuickView,
  onTrackClick,
}) => {
  // Dynamic WhatsApp Deep Link Generator
  const generateWhatsAppUrl = () => {
    const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
    let template = settings.whatsappMessageTemplate || 
      'Hi Unique Aroma! I would like to buy "{product_name}" ({product_price}). Is it available?';
    
    // Auto-fill template placeholders with product specifics
    const formattedPrice = \`\${settings.currencySymbol}\${product.price.toFixed(2)}\`;
    const message = template
      .replace(/{product_name}/g, product.name)
      .replace(/{product_price}/g, formattedPrice)
      .replace(/{product_category}/g, product.category);

    return \`https://wa.me/\${cleanPhone}?text=\${encodeURIComponent(message)}\`;
  };

  const handleBuyClick = (e: React.MouseEvent) => {
    if (onTrackClick) onTrackClick('whatsappBuy');
  };

  const categoryLabels: Record<string, string> = {
    candles: 'Artisanal Candle',
    gifts: 'Handmade Gift',
    'diy-kits': 'DIY Painting Kit',
    holiday: 'Limited Holiday Edition',
  };

  return (
    <div className="group relative bg-[#FAF7F2] border border-[#EBE2D4] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
      {/* Image Container with Hover Zoom */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F4EFE6]">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badge (e.g. Bestseller, Artisan Pick) */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-[#FAF7F2]/95 backdrop-blur-sm border border-[#C5A059]/30 text-[#8A662F] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            {product.badge}
          </div>
        )}

        {/* Quick View Button on Hover */}
        <button
          onClick={() => onQuickView && onQuickView(product)}
          aria-label="Quick view product details"
          className="absolute top-3 right-3 p-2 bg-[#FAF7F2]/90 hover:bg-white text-[#2C2420] rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Stock Overlay if Out of Stock */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-[#2C2420]/60 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-[#FAF7F2] text-[#2C2420] text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-widest">
              Sold Out / Made to Order
            </span>
          </div>
        )}
      </div>

      {/* Content Info */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-[#7A6E65] mb-1">
            <span className="uppercase tracking-wider font-medium">
              {categoryLabels[product.category] || product.category}
            </span>
            {product.burnTime && (
              <span className="text-[#C5A059] font-medium">{product.burnTime}</span>
            )}
          </div>

          <h3 className="font-serif text-lg font-semibold text-[#2C2420] leading-snug group-hover:text-[#C5A059] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="mt-1.5 text-xs text-[#66594F] line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Scent notes pills */}
          {product.scentNotes && product.scentNotes.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.scentNotes.slice(0, 2).map((note, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center text-[11px] bg-[#F4EFE6] text-[#55473F] px-2 py-0.5 rounded-md border border-[#E5DACD]"
                >
                  <Sparkles className="w-2.5 h-2.5 mr-1 text-[#C5A059]" />
                  {note}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Price & Primary WhatsApp Action */}
        <div className="mt-5 pt-4 border-t border-[#EBE2D4] flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-[#7A6E65] uppercase block tracking-wider font-medium">Price</span>
            <span className="font-serif text-xl font-bold text-[#2C2420]">
              {settings.currencySymbol}{product.price.toFixed(2)}
            </span>
          </div>

          <a
            href={generateWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleBuyClick}
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] active:scale-95 text-white font-medium text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all duration-200 flex-shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Order on WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>
    </div>
  );
};`;

export const ADMIN_LINK_MANAGER_FORM_CODE = `// components/admin/LinkManagerForm.tsx
'use client';

import React, { useState } from 'react';
import { MessageCircle, Instagram, Globe, Save, CheckCircle2, ExternalLink } from 'lucide-react';
import { SiteSettings } from '@/types';

interface LinkManagerFormProps {
  initialSettings: SiteSettings;
  onSave: (updated: SiteSettings) => Promise<void> | void;
}

export const LinkManagerForm: React.FC<LinkManagerFormProps> = ({ initialSettings, onSave }) => {
  const [formData, setFormData] = useState<SiteSettings>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await onSave(formData);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-[#EBE2D4] rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="flex items-center justify-between pb-6 border-b border-[#EBE2D4] mb-6">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#2C2420]">Global Social & WhatsApp Links</h2>
          <p className="text-xs text-[#7A6E65] mt-1">
            Controls all conversion redirect endpoints, pre-filled WhatsApp customer chat messages, and Instagram URLs.
          </p>
        </div>
        {saveSuccess && (
          <div className="flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 mr-1.5" />
            Saved Live
          </div>
        )}
      </div>

      <div className="space-y-6">
        {/* WhatsApp Direct Chat Section */}
        <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E5DACD]">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-[#25D366]/10 text-[#25D366] rounded-lg">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#2C2420]">WhatsApp Direct Order Number</h3>
              <p className="text-xs text-[#7A6E65]">Include country code without + or dashes (e.g. 15551234567)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-xs font-medium text-[#2C2420] mb-1">Phone Number</label>
              <input
                type="text"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                placeholder="15551234567"
                className="w-full px-3.5 py-2.5 bg-white border border-[#D9CDBC] rounded-lg text-sm focus:outline-none focus:border-[#C5A059]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#2C2420] mb-1">Live Test Link</label>
              <a
                href={\`https://wa.me/\${formData.whatsappNumber.replace(/[^0-9]/g, '')}\`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#FAF7F2] hover:bg-[#F4EFE6] border border-[#D9CDBC] rounded-lg text-xs font-medium text-[#2C2420] w-full justify-between"
              >
                <span>Test Chat Link</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" />
              </a>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-xs font-medium text-[#2C2420] mb-1">
              Auto-filled Chat Message Template
            </label>
            <textarea
              rows={3}
              value={formData.whatsappMessageTemplate}
              onChange={(e) => setFormData({ ...formData, whatsappMessageTemplate: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-[#D9CDBC] rounded-lg text-xs leading-relaxed focus:outline-none focus:border-[#C5A059]"
            />
            <p className="text-[11px] text-[#7A6E65] mt-1">
              Supported tags: <code className="bg-[#EBE2D4] px-1 py-0.5 rounded text-[#2C2420]">{'{product_name}'}</code>, <code className="bg-[#EBE2D4] px-1 py-0.5 rounded text-[#2C2420]">{'{product_price}'}</code>, <code className="bg-[#EBE2D4] px-1 py-0.5 rounded text-[#2C2420]">{'{product_category}'}</code>
            </p>
          </div>
        </div>

        {/* WhatsApp Catalog & Community Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E5DACD]">
            <h3 className="text-sm font-semibold text-[#2C2420] mb-1">WhatsApp Business Catalog URL</h3>
            <p className="text-xs text-[#7A6E65] mb-3">Direct link to WhatsApp in-app catalogue</p>
            <input
              type="url"
              value={formData.whatsappCatalogUrl}
              onChange={(e) => setFormData({ ...formData, whatsappCatalogUrl: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-[#D9CDBC] rounded-lg text-xs focus:outline-none focus:border-[#C5A059]"
            />
          </div>

          <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E5DACD]">
            <h3 className="text-sm font-semibold text-[#2C2420] mb-1">WhatsApp VIP Community Invite URL</h3>
            <p className="text-xs text-[#7A6E65] mb-3">VIP drops, early candle releases & DIY workshops</p>
            <input
              type="url"
              value={formData.whatsappCommunityUrl}
              onChange={(e) => setFormData({ ...formData, whatsappCommunityUrl: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-[#D9CDBC] rounded-lg text-xs focus:outline-none focus:border-[#C5A059]"
            />
          </div>
        </div>

        {/* Instagram Profile Settings */}
        <div className="bg-[#FAF7F2] p-5 rounded-xl border border-[#E5DACD]">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-pink-500/10 text-pink-600 rounded-lg">
              <Instagram className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#2C2420]">Instagram Profile Configuration</h3>
              <p className="text-xs text-[#7A6E65]">Displayed across footer, sticky actions & brand story</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
            <div>
              <label className="block text-xs font-medium text-[#2C2420] mb-1">Handle</label>
              <input
                type="text"
                value={formData.instagramHandle}
                onChange={(e) => setFormData({ ...formData, instagramHandle: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#D9CDBC] rounded-lg text-xs focus:outline-none focus:border-[#C5A059]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#2C2420] mb-1">Full URL</label>
              <input
                type="url"
                value={formData.instagramUrl}
                onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#D9CDBC] rounded-lg text-xs focus:outline-none focus:border-[#C5A059]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-[#EBE2D4] flex items-center justify-end gap-3">
        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 bg-[#C5A059] hover:bg-[#B38E46] text-white font-medium text-sm px-6 py-2.5 rounded-xl shadow-sm transition-all"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'Saving Changes...' : 'Save & Publish Links'}</span>
        </button>
      </div>
    </form>
  );
};`;
