import React, { useEffect, useState } from 'react';
import {
  Shield,
  Link as LinkIcon,
  Sparkles,
  BarChart3,
  Settings,
  LogOut,
  ExternalLink,
  RotateCcw,
  MessageCircle,
  Instagram,
  Eye,
  CheckCircle2,
  Package,
  Clock,
  Leaf,
} from 'lucide-react';
import { Product, SiteSettings, ClickAnalytics } from '../../types';
import { StorageService } from '../../services/storage';
import { AdminLinkManager } from './AdminLinkManager';
import { AdminInventoryManager } from './AdminInventoryManager';
import { BrandMark } from '../public/BrandMark';

interface AdminDashboardProps {
  products: Product[];
  settings: SiteSettings;
  analytics: ClickAnalytics;
  onRefreshData: () => void;
  onExitAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  settings,
  analytics,
  onRefreshData,
  onExitAdmin,
}) => {
  type AdminTab = 'links' | 'inventory' | 'analytics' | 'settings';
  const [activeTab, setActiveTab] = useState<AdminTab>(() => {
    const tab = new URLSearchParams(window.location.search).get('tab');
    return tab === 'links' || tab === 'analytics' || tab === 'settings' ? tab : 'inventory';
  });
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(settings);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleLogout = () => {
    StorageService.setAdminAuthenticated(false);
    onExitAdmin();
  };

  const selectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    window.history.replaceState({}, '', `/admin?tab=${tab}`);
  };

  useEffect(() => {
    setSettingsForm(settings);
  }, [settings]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await StorageService.saveSettings(settingsForm);
      onRefreshData();
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch {
      setSaveSuccess(false);
    }
  };

  const handleResetData = async () => {
    if (window.confirm('Reset all candles, DIY kits, links, and settings to Unique Aroma original defaults?')) {
      await StorageService.resetToDefaults();
      onRefreshData();
    }
  };

  const handleResetAnalytics = async () => {
    if (window.confirm('Reset WhatsApp, Instagram, catalogue, and product view counts to zero?')) {
      await StorageService.resetAnalytics();
      onRefreshData();
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-8 px-4 sm:px-6 lg:px-12 text-[#4A3F35]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Control Bar */}
        <div className="bg-[#4A3F35] text-[#FDFBF7] p-6 rounded-3xl shadow-xl border border-[#342C25] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandMark size="large" dark />
            <div className="text-left">
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-semibold text-white">Unique Aroma Studio Portal</span>
                <span className="font-sans text-[10px] bg-[#D4AF37] text-[#3B2D26] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Live Admin
                </span>
              </div>
              <p className="font-sans text-xs text-[#E8E1D5]/80 mt-0.5">
                Artisanal Soy Candles & DIY Kits • WhatsApp Order Deep Links • Product Catalog
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onExitAdmin}
              className="font-sans inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#c49f2e] text-[#3B2D26] text-xs font-bold uppercase tracking-wider shadow transition-all"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Storefront</span>
            </button>

            <button
              onClick={handleLogout}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-red-500/30 text-white hover:text-red-300 transition-colors"
              title="Lock & Logout Admin"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Analytics Cards Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 font-sans">
          <div className="bg-white p-5 rounded-2xl border border-[#E8E1D5] shadow-xs text-left">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span className="uppercase tracking-wider text-[10px] font-bold">WhatsApp Orders</span>
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
            </div>
            <span className="font-serif text-3xl font-bold text-[#4A3F35]">
              {analytics.whatsappBuyClicks}
            </span>
            <span className="text-[10px] text-[#25D366] block mt-1 font-bold">
              Direct checkout orders
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8E1D5] shadow-xs text-left">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span className="uppercase tracking-wider text-[10px] font-bold">Catalogue Views</span>
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <span className="font-serif text-3xl font-bold text-[#4A3F35]">
              {analytics.whatsappCatalogClicks}
            </span>
            <span className="text-[10px] text-[#D4AF37] block mt-1 font-bold">
              Digital catalog visits
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8E1D5] shadow-xs text-left">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span className="uppercase tracking-wider text-[10px] font-bold">VIP Candle Club</span>
              <Leaf className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="font-serif text-3xl font-bold text-[#4A3F35]">
              {analytics.whatsappCommunityClicks}
            </span>
            <span className="text-[10px] text-emerald-700 block mt-1 font-bold">
              Community members
            </span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E8E1D5] shadow-xs text-left">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
              <span className="uppercase tracking-wider text-[10px] font-bold">Instagram Visits</span>
              <Instagram className="w-4 h-4 text-pink-500" />
            </div>
            <span className="font-serif text-3xl font-bold text-[#4A3F35]">
              {analytics.instagramClicks}
            </span>
            <span className="text-[10px] text-pink-700 block mt-1 font-bold">
              {settings.instagramHandle || '@uniquearoma.creations'} clicks
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-[#E8E1D5] pb-3 overflow-x-auto font-sans">
          <button
            onClick={() => selectTab('inventory')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'inventory'
                ? 'bg-[#4A3F35] text-white shadow-md'
                : 'bg-white text-[#6B5E52] hover:bg-[#FAF7F2] border border-[#E8E1D5]'
            }`}
          >
            <Package className={`w-3.5 h-3.5 ${activeTab === 'inventory' ? 'text-[#D4AF37]' : ''}`} />
            <span>Candle & DIY Kit Inventory ({products.length})</span>
          </button>

          <button
            onClick={() => selectTab('links')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'links'
                ? 'bg-[#4A3F35] text-white shadow-md'
                : 'bg-white text-[#6B5E52] hover:bg-[#FAF7F2] border border-[#E8E1D5]'
            }`}
          >
            <LinkIcon className={`w-3.5 h-3.5 ${activeTab === 'links' ? 'text-[#D4AF37]' : ''}`} />
            <span>WhatsApp & Instagram Links</span>
          </button>

          <button
            onClick={() => selectTab('settings')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'settings'
                ? 'bg-[#4A3F35] text-white shadow-md'
                : 'bg-white text-[#6B5E52] hover:bg-[#FAF7F2] border border-[#E8E1D5]'
            }`}
          >
            <Settings className={`w-3.5 h-3.5 ${activeTab === 'settings' ? 'text-[#D4AF37]' : ''}`} />
            <span>Studio Identity & Announcement</span>
          </button>

          <button
            onClick={() => selectTab('analytics')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'analytics'
                ? 'bg-[#4A3F35] text-white shadow-md'
                : 'bg-white text-[#6B5E52] hover:bg-[#FAF7F2] border border-[#E8E1D5]'
            }`}
          >
            <BarChart3 className={`w-3.5 h-3.5 ${activeTab === 'analytics' ? 'text-[#D4AF37]' : ''}`} />
            <span>Conversion Analytics</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E8E1D5] shadow-xs">
          {activeTab === 'inventory' && (
            <AdminInventoryManager
              products={products}
              settings={settings}
              onRefresh={onRefreshData}
            />
          )}

          {activeTab === 'links' && (
            <AdminLinkManager
              settings={settings}
              onUpdate={() => onRefreshData()}
            />
          )}

          {activeTab === 'settings' && (
            <form onSubmit={handleSaveSettings} className="space-y-6 text-left font-sans">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8E1D5]">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-[#4A3F35]">
                    Studio Identity & Announcement Banner
                  </h3>
                  <p className="text-xs text-gray-500">
                    Customize the global announcement marquee, brand tagline, and brand story copy.
                  </p>
                </div>
                {saveSuccess && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Saved live!</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Brand Name
                  </label>
                  <input
                    type="text"
                    value={settingsForm.brandName}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brandName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Brand Tagline / Core Pillar
                  </label>
                  <input
                    type="text"
                    value={settingsForm.brandTagline}
                    onChange={(e) => setSettingsForm({ ...settingsForm, brandTagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Full Studio Address
                  </label>
                  <textarea
                    rows={2}
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    placeholder="Address shown in the footer and contact details"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Free Shipping Threshold ({settingsForm.currencySymbol})
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={settingsForm.freeShippingThreshold ?? 0}
                    onChange={(e) => setSettingsForm({ ...settingsForm, freeShippingThreshold: Number(e.target.value) || 0 })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                  />
                  <p className="text-[11px] text-[#6B5E52] mt-1">Set to 0 to hide the threshold.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Studio Location / Region
                  </label>
                  <input
                    type="text"
                    value={settingsForm.locationName}
                    onChange={(e) => setSettingsForm({ ...settingsForm, locationName: e.target.value })}
                    placeholder="e.g. Handcrafted in India • Pan-India Delivery"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Support / Dispatch Hours
                  </label>
                  <input
                    type="text"
                    value={settingsForm.operatingHours}
                    onChange={(e) => setSettingsForm({ ...settingsForm, operatingHours: e.target.value })}
                    placeholder="e.g. 10:00 AM - 08:00 PM Daily"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-[#4A3F35]">
                    Top Announcement Marquee Banner
                  </label>
                  <label className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={settingsForm.showAnnouncement}
                      onChange={(e) =>
                        setSettingsForm({ ...settingsForm, showAnnouncement: e.target.checked })
                      }
                      className="rounded text-[#D4AF37]"
                    />
                    <span>Show Banner</span>
                  </label>
                </div>
                <input
                  type="text"
                  value={settingsForm.announcementText}
                  onChange={(e) => setSettingsForm({ ...settingsForm, announcementText: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                  Brand Story Heading
                </label>
                <input
                  type="text"
                  value={settingsForm.brandStoryHeading}
                  onChange={(e) => setSettingsForm({ ...settingsForm, brandStoryHeading: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                  Brand Story & Health Philosophy
                </label>
                <textarea
                  rows={4}
                  value={settingsForm.brandStoryText}
                  onChange={(e) => setSettingsForm({ ...settingsForm, brandStoryText: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs leading-relaxed font-normal"
                />
              </div>

              <div className="pt-4 border-t border-[#E8E1D5] flex items-center justify-between">
                <button
                  type="button"
                  onClick={handleResetData}
                  className="inline-flex items-center gap-1.5 text-xs text-red-600 hover:text-red-700 font-bold"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All to Defaults</span>
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#4A3F35] hover:bg-[#342C25] text-white rounded-xl text-xs font-bold shadow-md transition-all"
                >
                  Save Store Settings
                </button>
              </div>
            </form>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6 text-left font-sans">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#4A3F35]">
                  Conversion & Order Flow Breakdown
                </h3>
                <p className="text-xs text-gray-500">
                  Real-time telemetry for all direct WhatsApp order links, catalogue views, and Instagram interactions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E1D5] space-y-4">
                  <h4 className="text-sm font-bold text-[#4A3F35] flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    WhatsApp Performance
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1 font-medium">
                        <span className="text-gray-600">WhatsApp Direct Candle Orders</span>
                        <strong className="text-[#4A3F35]">{analytics.whatsappBuyClicks}</strong>
                      </div>
                      <div className="h-2 bg-[#E8E1D5] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#25D366] rounded-full"
                          style={{
                            width: `${Math.min(100, (analytics.whatsappBuyClicks / 300) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1 font-medium">
                        <span className="text-gray-600">WhatsApp Catalog Views</span>
                        <strong className="text-[#4A3F35]">{analytics.whatsappCatalogClicks}</strong>
                      </div>
                      <div className="h-2 bg-[#E8E1D5] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#D4AF37] rounded-full"
                          style={{
                            width: `${Math.min(100, (analytics.whatsappCatalogClicks / 200) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs mb-1 font-medium">
                        <span className="text-gray-600">VIP Candle Enthusiasts Joins</span>
                        <strong className="text-[#4A3F35]">{analytics.whatsappCommunityClicks}</strong>
                      </div>
                      <div className="h-2 bg-[#E8E1D5] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#4A3F35] rounded-full"
                          style={{
                            width: `${Math.min(100, (analytics.whatsappCommunityClicks / 150) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-[#FAF7F2] rounded-2xl border border-[#E8E1D5] space-y-4">
                  <h4 className="text-sm font-bold text-[#4A3F35] flex items-center gap-2">
                    <Instagram className="w-4 h-4 text-pink-600" />
                    Instagram & Social Traffic
                  </h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1 font-medium">
                        <span className="text-gray-600">Profile Visits & Tagged Posts</span>
                        <strong className="text-[#4A3F35]">{analytics.instagramClicks}</strong>
                      </div>
                      <div className="h-2 bg-[#E8E1D5] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-pink-500 rounded-full"
                          style={{
                            width: `${Math.min(100, (analytics.instagramClicks / 400) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[#E8E1D5] text-xs text-gray-600 space-y-1.5">
                      <p className="font-semibold text-[#4A3F35]">Direct Conversion Advantages:</p>
                      <p>• Zero third-party marketplace commissions with direct WhatsApp checkout.</p>
                      <p>• Personalized customer engagement for custom scent crafting and gift hampers.</p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetAnalytics}
                className="inline-flex items-center gap-2 text-xs font-bold text-red-600 hover:text-red-700"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset all click counts
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
