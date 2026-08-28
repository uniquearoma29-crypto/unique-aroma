import React, { useEffect, useState } from 'react';
import { MessageCircle, Instagram, ExternalLink, Save, CheckCircle2, Sparkles, ShoppingBag, Users } from 'lucide-react';
import { SiteSettings } from '../../types';
import { StorageService } from '../../services/storage';

interface AdminLinkManagerProps {
  settings: SiteSettings;
  onUpdate: (updated: SiteSettings) => void;
}

export const AdminLinkManager: React.FC<AdminLinkManagerProps> = ({ settings, onUpdate }) => {
  const [formData, setFormData] = useState<SiteSettings>(settings);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    setFormData(settings);
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await StorageService.saveSettings(formData);
      onUpdate(formData);
      setSaveSuccess(true);
      setSaveError(false);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch {
      setSaveSuccess(false);
      setSaveError(true);
    }
  };

  const cleanPhone = formData.whatsappNumber.replace(/[^0-9]/g, '');
  const sampleProduct = {
    name: 'French Lavender & Vanilla Soy Jar',
    price: 599.0,
    category: 'luxury-jars',
  };

  const testMessage = (formData.whatsappMessageTemplate || '')
    .replace(/{product_name}/g, sampleProduct.name)
    .replace(/{product_price}/g, `${sampleProduct.price.toFixed(0)}`)
    .replace(/{product_category}/g, sampleProduct.category);

  const testWhatsAppUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(testMessage)}`;

  return (
    <div className="space-y-8 text-left font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8E1D5]">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold">
            Order Routing Engine
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A3F35] mt-0.5">
            WhatsApp & Instagram Link Manager
          </h2>
          <p className="text-xs text-[#6B5E52] mt-1">
            Configure direct WhatsApp order numbers, dynamic deep-link templates, WhatsApp catalog URL, and Instagram profile.
          </p>
        </div>

        {saveSuccess && (
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 shadow-xs animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Links Updated & Live!</span>
          </div>
        )}
        {saveError && (
          <div className="text-xs font-bold text-red-700 bg-red-50 px-3.5 py-2 rounded-xl border border-red-200">
            Could not save links. Check your admin session and Railway database connection.
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* 1. WhatsApp Direct Order Configuration */}
        <div className="bg-[#FAF7F2] p-6 sm:p-7 rounded-3xl border border-[#E8E1D5] shadow-xs space-y-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#25D366]/15 text-[#25D366] flex items-center justify-center">
                <MessageCircle className="w-5 h-5 fill-[#25D366]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#4A3F35]">
                  WhatsApp Direct Ordering Hotline
                </h3>
                <p className="text-xs text-[#6B5E52]">
                  Primary phone number for instant customer inquiries & direct orders.
                </p>
              </div>
            </div>

            <a
              href={testWhatsAppUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4A3F35] bg-white hover:bg-[#FAF7F2] px-3 py-1.5 rounded-xl border border-[#E8E1D5] shadow-xs transition-all"
            >
              <span>Test Order Link</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-[#4A3F35] mb-1.5">
                WhatsApp Phone Number (with Country Code)
              </label>
              <input
                type="text"
                value={formData.whatsappNumber}
                onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                placeholder="e.g. 919876543210"
                className="w-full px-4 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-sm font-mono text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
                required
              />
              <p className="text-[11px] text-[#6B5E52] mt-1">
                Enter digits only with country code (e.g., 91 for India).
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A3F35] mb-1.5">
                Currency Symbol
              </label>
              <input
                type="text"
                value={formData.currencySymbol}
                onChange={(e) => setFormData({ ...formData, currencySymbol: e.target.value })}
                placeholder="₹"
                className="w-24 px-4 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-sm text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
              />
              <p className="text-[11px] text-[#6B5E52] mt-1">
                Shown across all cards and calculations (₹, $, €, £).
              </p>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-[#4A3F35]">
                Pre-Filled WhatsApp Order Message Template
              </label>
              <span className="text-[11px] text-[#D4AF37] font-bold">
                Dynamic Variables
              </span>
            </div>

            <textarea
              rows={3}
              value={formData.whatsappMessageTemplate}
              onChange={(e) => setFormData({ ...formData, whatsappMessageTemplate: e.target.value })}
              className="w-full px-4 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-xs text-[#4A3F35] leading-relaxed focus:outline-none focus:border-[#D4AF37]"
            />

            <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[#6B5E52]">
              <span>Click variable to append:</span>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    whatsappMessageTemplate: formData.whatsappMessageTemplate + ' {product_name}',
                  })
                }
                className="bg-[#EFE9DF] hover:bg-[#E2D8C7] text-[#4A3F35] px-2 py-0.5 rounded text-[11px] font-mono font-bold"
              >
                {'{product_name}'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    whatsappMessageTemplate: formData.whatsappMessageTemplate + ' {product_price}',
                  })
                }
                className="bg-[#EFE9DF] hover:bg-[#E2D8C7] text-[#4A3F35] px-2 py-0.5 rounded text-[11px] font-mono font-bold"
              >
                {'{product_price}'}
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    whatsappMessageTemplate: formData.whatsappMessageTemplate + ' {product_category}',
                  })
                }
                className="bg-[#EFE9DF] hover:bg-[#E2D8C7] text-[#4A3F35] px-2 py-0.5 rounded text-[11px] font-mono font-bold"
              >
                {'{product_category}'}
              </button>
            </div>

            {/* Live Message Preview */}
            <div className="mt-4 p-3.5 bg-white rounded-2xl border border-[#E8E1D5]">
              <span className="text-[10px] uppercase font-bold text-[#D4AF37] block mb-1">
                Customer Message Live Preview:
              </span>
              <p className="text-xs text-[#4A3F35] italic">
                "{testMessage}"
              </p>
            </div>
          </div>
        </div>

        {/* 2. WhatsApp Catalog & VIP Community */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FAF7F2] p-6 rounded-3xl border border-[#E8E1D5] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="text-sm font-bold text-[#4A3F35]">WhatsApp Catalog Deep-Link</h3>
              </div>
              {formData.whatsappCatalogUrl && (
                <a
                  href={formData.whatsappCatalogUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-[#D4AF37] hover:underline inline-flex items-center gap-1 font-bold"
                >
                  <span>Test Catalog</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <p className="text-xs text-[#6B5E52]">
              Direct link to your in-app WhatsApp Business catalog for mobile shoppers.
            </p>
            <input
              type="url"
              value={formData.whatsappCatalogUrl}
              onChange={(e) => setFormData({ ...formData, whatsappCatalogUrl: e.target.value })}
              placeholder="https://wa.me/c/919876543210"
              className="w-full px-3.5 py-2 bg-white border border-[#E8E1D5] rounded-xl text-xs text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          <div className="bg-[#FAF7F2] p-6 rounded-3xl border border-[#E8E1D5] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-600" />
                <h3 className="text-sm font-bold text-[#4A3F35]">VIP Community Club (WhatsApp Group)</h3>
              </div>
              {formData.whatsappCommunityUrl && (
                <a
                  href={formData.whatsappCommunityUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-emerald-700 hover:underline inline-flex items-center gap-1 font-bold"
                >
                  <span>Test Group</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <p className="text-xs text-[#6B5E52]">
              Exclusive group invite link for candle lovers, workshop updates, and seasonal sales.
            </p>
            <input
              type="url"
              value={formData.whatsappCommunityUrl}
              onChange={(e) => setFormData({ ...formData, whatsappCommunityUrl: e.target.value })}
              placeholder="https://chat.whatsapp.com/sampleUniqueAromaVIP"
              className="w-full px-3.5 py-2 bg-white border border-[#E8E1D5] rounded-xl text-xs text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* 3. Instagram Profile Settings */}
        <div className="bg-[#FAF7F2] p-6 sm:p-7 rounded-3xl border border-[#E8E1D5] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-pink-500/10 text-pink-600 flex items-center justify-center">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#4A3F35]">
                  Instagram Profile & Social Gallery
                </h3>
                <p className="text-xs text-[#6B5E52]">
                  Linked across header navigation, official contact buttons, and footer.
                </p>
              </div>
            </div>

            {formData.instagramUrl && (
              <a
                href={formData.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-pink-700 bg-white hover:bg-pink-50 px-3 py-1.5 rounded-xl border border-pink-200 shadow-xs transition-all"
              >
                <span>Open Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block text-xs font-bold text-[#4A3F35] mb-1.5">
                Display Instagram Handle
              </label>
              <input
                type="text"
                value={formData.instagramHandle}
                onChange={(e) => setFormData({ ...formData, instagramHandle: e.target.value })}
                placeholder="@unique_aroma_29"
                className="w-full px-4 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-xs text-[#4A3F35] focus:outline-none focus:border-[#D4AF37] font-semibold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4A3F35] mb-1.5">
                Full Instagram URL
              </label>
              <input
                type="url"
                value={formData.instagramUrl}
                onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                placeholder="https://www.instagram.com/unique_aroma_29"
                className="w-full px-4 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-xs text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
                required
              />
            </div>
          </div>
        </div>

        {/* 4. Studio Email Contact */}
        <div className="bg-[#FAF7F2] p-6 sm:p-7 rounded-3xl border border-[#E8E1D5] shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-[#4A3F35]">
              Studio Email Address
            </h3>
            <p className="text-xs text-[#6B5E52]">
              Official customer inquiries & bespoke candle orders email.
            </p>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#4A3F35] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="uniquearoma29@gmail.com"
              className="w-full px-4 py-2.5 bg-white border border-[#E8E1D5] rounded-xl text-xs text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
              required
            />
          </div>
        </div>

        {/* Action Bar */}
        <div className="pt-4 flex items-center justify-end gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#4A3F35] hover:bg-[#342C25] text-white px-7 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
          >
            <Save className="w-4 h-4 text-[#D4AF37]" />
            <span>Save & Apply Links</span>
          </button>
        </div>
      </form>
    </div>
  );
};
