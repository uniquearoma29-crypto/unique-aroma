import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Check, X, Sparkles, Image as ImageIcon, Flame, Package, AlertTriangle, Eye, Leaf } from 'lucide-react';
import { Product, ProductCategory, SiteSettings } from '../../types';
import { StorageService } from '../../services/storage';

interface AdminInventoryManagerProps {
  products: Product[];
  settings: SiteSettings;
  onRefresh: () => void;
}

const PRESET_PRODUCT_IMAGES = [
  { label: 'Lavender Soy Jar', url: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80' },
  { label: 'DIY Mandala Kit', url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80' },
  { label: 'Bergamot Ceramic', url: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80' },
  { label: 'Royal Gift Hamper', url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=900&q=80' },
  { label: 'Sandalwood Amber', url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=900&q=80' },
  { label: 'Candle Pouring Kit', url: 'https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?auto=format&fit=crop&w=900&q=80' },
  { label: 'Wax Melts Pack', url: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b8?auto=format&fit=crop&w=900&q=80' },
  { label: 'Cherry Blossom Jar', url: 'https://images.unsplash.com/photo-1596433809252-260c2745dfdd?auto=format&fit=crop&w=900&q=80' },
  { label: 'Golden Festive Trio', url: 'https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=900&q=80' },
];

export const AdminInventoryManager: React.FC<AdminInventoryManagerProps> = ({
  products,
  settings,
  onRefresh,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState<ProductCategory>('candles');
  const [price, setPrice] = useState<number>(649);
  const [originalPrice, setOriginalPrice] = useState<number>(799);
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [secondaryImages, setSecondaryImages] = useState('');
  const [fragranceNotes, setFragranceNotes] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [kitFeatures, setKitFeatures] = useState('');
  const [customizations, setCustomizations] = useState('');
  const [scentTop, setScentTop] = useState('Warm Amber, Golden Citrus');
  const [scentMiddle, setScentMiddle] = useState('Madagascar Vanilla, Tonka');
  const [scentBase, setScentBase] = useState('Dark Sandalwood, Musk');
  const [scentFamily, setScentFamily] = useState('Warm Gourmand');
  const [burnTime, setBurnTime] = useState('50-55 Hours');
  const [burnTimeHours, setBurnTimeHours] = useState<number>(50);
  const [waxType, setWaxType] = useState('100% Pure Natural Soy Wax');
  const [weight, setWeight] = useState('220g / 7.8 oz');
  const [wickType, setWickType] = useState('Lead-Free Braided Cotton Wick');
  const [inStock, setInStock] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);
  const [badge, setBadge] = useState('Bestseller');

  const openAddModal = () => {
    setEditingProduct(null);
    setName('');
    setCategory('candles');
    setPrice(649);
    setOriginalPrice(799);
    setDescription('');
    setImageUrl(PRESET_PRODUCT_IMAGES[0].url);
    setSecondaryImages('');
    setFragranceNotes('');
    setIngredients('');
    setKitFeatures('');
    setCustomizations('');
    setScentTop('Warm Amber, Golden Citrus');
    setScentMiddle('Madagascar Vanilla, Tonka');
    setScentBase('Dark Sandalwood, Musk');
    setScentFamily('Warm Gourmand');
    setBurnTime('50-55 Hours');
    setBurnTimeHours(50);
    setWaxType('100% Pure Natural Soy Wax');
    setWeight('220g / 7.8 oz');
    setWickType('Lead-Free Braided Cotton Wick');
    setInStock(true);
    setIsFeatured(false);
    setBadge('Handcrafted');
    setIsModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setCategory(p.category as ProductCategory);
    setPrice(p.price);
    setOriginalPrice(p.originalPrice || Math.round(p.price * 1.2));
    setDescription(p.description);
    setImageUrl(p.imageUrl);
    setSecondaryImages(p.secondaryImages?.join('\n') || '');
    setFragranceNotes(p.fragranceNotes?.join(', ') || '');
    setIngredients(p.ingredients?.join(', ') || '');
    setKitFeatures(p.kitFeatures?.join(', ') || '');
    setCustomizations(p.customizations?.join(', ') || '');
    setScentTop(p.scentNotes?.top || '');
    setScentMiddle(p.scentNotes?.middle || p.scentNotes?.heart || '');
    setScentBase(p.scentNotes?.base || '');
    setScentFamily(p.scentFamily || 'Artisanal Scent');
    setBurnTime(p.burnTime || '45-50 Hours');
    setBurnTimeHours(p.burnTimeHours || 45);
    setWaxType(p.waxType || '100% Pure Soy Wax');
    setWeight(p.weight || '220g');
    setWickType(p.wickType || 'Braided Cotton Wick');
    setInStock(p.inStock);
    setIsFeatured(p.isFeatured);
    setBadge(p.badge || '');
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const scentNotes = {
      top: scentTop,
      middle: scentMiddle,
      heart: scentMiddle,
      base: scentBase,
    };

    if (editingProduct) {
      // Update
      const updated: Product = {
        ...editingProduct,
        name,
        category,
        price: Number(price),
        originalPrice: Number(originalPrice),
        description,
        imageUrl,
        secondaryImages: secondaryImages.split('\n').map((item) => item.trim()).filter(Boolean),
        fragranceNotes: fragranceNotes.split(',').map((item) => item.trim()).filter(Boolean),
        ingredients: ingredients.split(',').map((item) => item.trim()).filter(Boolean),
        kitFeatures: kitFeatures.split(',').map((item) => item.trim()).filter(Boolean),
        customizations: customizations.split(',').map((item) => item.trim()).filter(Boolean),
        scentFamily,
        scentNotes,
        waxType,
        burnTime,
        burnTimeHours: Number(burnTimeHours),
        weight,
        wickType,
        inStock,
        isFeatured,
        badge: badge || undefined,
      };
      await StorageService.updateProduct(updated);
    } else {
      // Create
      await StorageService.addProduct({
        name,
        category,
        price: Number(price),
        originalPrice: Number(originalPrice),
        description,
        imageUrl,
        secondaryImages: secondaryImages.split('\n').map((item) => item.trim()).filter(Boolean),
        fragranceNotes: fragranceNotes.split(',').map((item) => item.trim()).filter(Boolean),
        ingredients: ingredients.split(',').map((item) => item.trim()).filter(Boolean),
        kitFeatures: kitFeatures.split(',').map((item) => item.trim()).filter(Boolean),
        customizations: customizations.split(',').map((item) => item.trim()).filter(Boolean),
        scentFamily,
        scentNotes,
        waxType,
        burnTime,
        burnTimeHours: Number(burnTimeHours),
        weight,
        wickType,
        inStock,
        isFeatured,
        badge: badge || undefined,
      });
    }

    setIsModalOpen(false);
    onRefresh();
  };

  const handleDelete = async (id: string) => {
    await StorageService.deleteProduct(id);
    setDeleteConfirmId(null);
    onRefresh();
  };

  const toggleStock = async (p: Product) => {
    await StorageService.updateProduct({ ...p, inStock: !p.inStock });
    onRefresh();
  };

  const toggleFeatured = async (p: Product) => {
    await StorageService.updateProduct({ ...p, isFeatured: !p.isFeatured });
    onRefresh();
  };

  const filtered = products.filter(
    (p) => filterCategory === 'all' || p.category === filterCategory
  );

  return (
    <div className="space-y-6 text-left font-sans">
      {/* Header with Add Product CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8E1D5]">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold">
            Studio Catalogue & Stock Control
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4A3F35] mt-0.5">
            Unique Aroma Candle & DIY Kit Catalog
          </h2>
          <p className="text-xs text-[#6B5E52] mt-1">
            Manage hand-poured soy candles, DIY painting kits, scent pyramid notes, burn hours, and WhatsApp link configurations.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 bg-[#4A3F35] hover:bg-[#342C25] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 text-[#D4AF37]" />
          <span>Add New Candle / DIY Kit</span>
        </button>
      </div>

      {/* Filter Tabs & Counter */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FAF7F2] p-3 rounded-2xl border border-[#E8E1D5]">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'candles', label: 'Scented Candles' },
            { id: 'luxury-jars', label: 'Luxury Jars' },
            { id: 'diy-kits', label: 'DIY Candle Kits' },
            { id: 'diffusers', label: 'Diffusers' },
            { id: 'wax-melts', label: 'Wax Melts' },
            { id: 'gift-hampers', label: 'Gift Hampers' },
            { id: 'aromatherapy', label: 'Aromatherapy' },
            { id: 'seasonal', label: 'Festive Editions' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                filterCategory === cat.id
                  ? 'bg-[#4A3F35] text-white shadow-xs'
                  : 'bg-white text-[#6B5E52] hover:bg-[#FAF7F2] border border-[#E8E1D5]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <span className="text-xs text-[#6B5E52] px-2 font-medium">
          Ready for Dispatch: <strong className="text-[#4A3F35] font-bold">{products.filter((p) => p.inStock).length}</strong> / {products.length}
        </span>
      </div>

      {/* Products Table */}
      <div className="bg-white border border-[#E8E1D5] rounded-3xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF7F2] border-b border-[#E8E1D5] text-[#4A3F35] uppercase font-bold text-[11px] tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Creation & Scent Profile</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Wax / Burn Time</th>
                <th className="py-3.5 px-4">Stock Status</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E1D5]">
              {filtered.map((product) => (
                <tr key={product.id} className="hover:bg-[#FAF7F2]/60 transition-colors">
                  {/* Image & Name */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-12 h-12 rounded-xl object-cover border border-[#E8E1D5] flex-shrink-0"
                      />
                      <div>
                        <span className="font-serif font-bold text-sm text-[#4A3F35] block line-clamp-1">
                          {product.name}
                        </span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          {product.scentFamily && (
                            <span className="text-[10px] text-[#4A3F35] font-bold bg-[#FAF7F2] px-2 py-0.5 rounded border border-[#E8E1D5] inline-block">
                              ✨ {product.scentFamily}
                            </span>
                          )}
                          {product.badge && (
                            <span className="text-[10px] text-[#D4AF37] font-semibold inline-block">
                              {product.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="py-3.5 px-4">
                    <span className="capitalize font-bold text-[#6B5E52] bg-[#FAF7F2] px-2.5 py-1 rounded-lg text-[11px] border border-[#E8E1D5]">
                      {product.category}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="py-3.5 px-4 font-serif font-bold text-sm text-[#4A3F35]">
                    {settings.currencySymbol}{product.price.toFixed(0)}
                  </td>

                  {/* Wax / Burn Time */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-bold text-[#4A3F35]">
                        {product.burnTime || '45-50 hrs'}
                      </span>
                      <span className="text-[9px] text-[#6B5E52]">
                        {product.waxType || '100% Soy Wax'}
                      </span>
                    </div>
                  </td>

                  {/* Stock Toggle */}
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => toggleStock(product)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                        product.inStock
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {product.inStock ? '✓ Handcrafted & Ready' : '⏳ Crafting Batch'}
                    </button>
                  </td>

                  {/* Featured Toggle */}
                  <td className="py-3.5 px-4">
                    <button
                      onClick={() => toggleFeatured(product)}
                      className={`p-1.5 rounded-lg border transition-all ${
                        product.isFeatured
                          ? 'bg-[#4A3F35] text-[#D4AF37] border-[#4A3F35]'
                          : 'bg-white text-gray-400 border-[#E8E1D5]'
                      }`}
                      title="Toggle Signature Showcase"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                    </button>
                  </td>

                  {/* Actions */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-1.5 justify-end">
                      <button
                        onClick={() => openEditModal(product)}
                        className="p-2 bg-white hover:bg-[#FAF7F2] text-[#4A3F35] rounded-lg border border-[#E8E1D5] transition-colors"
                        title="Edit product"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => setDeleteConfirmId(product.id)}
                        className="p-2 bg-white hover:bg-red-50 text-red-600 rounded-lg border border-red-200 transition-colors"
                        title="Delete product"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-[#4A3F35]/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#E8E1D5] rounded-3xl p-6 max-w-sm w-full shadow-2xl text-left">
            <AlertTriangle className="w-8 h-8 text-red-500 mb-3" />
            <h3 className="font-serif text-lg font-bold text-[#4A3F35]">
              Remove product from catalogue?
            </h3>
            <p className="text-xs text-[#6B5E52] mt-1 mb-5">
              This action will immediately remove the item from the online showcase and WhatsApp product catalogue.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 bg-gray-100 text-gray-800 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Add / Edit Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#4A3F35]/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="bg-white border border-[#E8E1D5] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 text-left max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 bg-[#FAF7F2] hover:bg-[#EFE9DF] text-[#4A3F35] rounded-full"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-[#4A3F35] mb-1">
              {editingProduct ? 'Edit Scent / DIY Kit' : 'Add Handcrafted Creation'}
            </h3>
            <p className="text-xs text-[#6B5E52] mb-6">
              Configure scent pyramid notes, natural soy wax specs, and pricing.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Creation Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Midnight Amber & Smoked Vanilla Soy Candle"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-semibold text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ProductCategory)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-semibold text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="candles">🕯️ Scented Candles</option>
                    <option value="luxury-jars">✨ Luxury Soy Jars</option>
                    <option value="diy-kits">🎨 DIY Candle Kits</option>
                    <option value="diffusers">🌿 Reed Diffusers</option>
                    <option value="wax-melts">🌸 Soy Wax Melts</option>
                    <option value="gift-hampers">🎁 Gift Hampers</option>
                    <option value="aromatherapy">🧘 Aromatherapy Oils</option>
                    <option value="seasonal">🌟 Festive Editions</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                    Price ({settings.currencySymbol}) *
                  </label>
                  <input
                    type="number"
                    step="1"
                    min="0"
                    required
                    value={price}
                    onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-semibold text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              {/* Scent Pyramid Notes Bar */}
              <div className="grid grid-cols-3 gap-3 p-3.5 bg-[#FAF7F2] rounded-2xl border border-[#E8E1D5]">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#4A3F35] mb-1">Top Note</label>
                  <input
                    type="text"
                    value={scentTop}
                    onChange={(e) => setScentTop(e.target.value)}
                    placeholder="Warm Amber, Citrus"
                    className="w-full px-2.5 py-1.5 bg-white border border-[#E8E1D5] rounded-lg text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#4A3F35] mb-1">Heart Note</label>
                  <input
                    type="text"
                    value={scentMiddle}
                    onChange={(e) => setScentMiddle(e.target.value)}
                    placeholder="Madagascar Vanilla"
                    className="w-full px-2.5 py-1.5 bg-white border border-[#E8E1D5] rounded-lg text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#4A3F35] mb-1">Base Note</label>
                  <input
                    type="text"
                    value={scentBase}
                    onChange={(e) => setScentBase(e.target.value)}
                    placeholder="Sandalwood, Musk"
                    className="w-full px-2.5 py-1.5 bg-white border border-[#E8E1D5] rounded-lg text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                  Product Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the aromatic harmony, soy wax hand-pouring process, and vessel aesthetics..."
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-normal text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              {/* Image URL & Preset Selection */}
              <div>
                <label className="block text-xs font-bold text-[#4A3F35] mb-1">
                  Product Photography URL *
                </label>
                <input
                  type="url"
                  required
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs text-[#4A3F35] focus:outline-none focus:border-[#D4AF37]"
                />

                <div className="mt-2">
                  <span className="text-[11px] text-[#6B5E52] block mb-1.5 font-medium">
                    Quick Preset Candle / DIY Images:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_PRODUCT_IMAGES.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setImageUrl(preset.url)}
                        className={`text-[10.5px] px-2.5 py-1 rounded-lg border transition-all ${
                          imageUrl === preset.url
                            ? 'bg-[#4A3F35] text-[#D4AF37] border-[#4A3F35] font-bold'
                            : 'bg-[#FAF7F2] text-[#4A3F35] border-[#E8E1D5] hover:bg-[#EFE9DF]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">Additional Image URLs</label>
                  <textarea
                    rows={3}
                    value={secondaryImages}
                    onChange={(e) => setSecondaryImages(e.target.value)}
                    placeholder="One image URL per line"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">Fragrance Notes</label>
                  <textarea
                    rows={3}
                    value={fragranceNotes}
                    onChange={(e) => setFragranceNotes(e.target.value)}
                    placeholder="Lavender, Vanilla, Sandalwood"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">Ingredients</label>
                  <textarea
                    rows={2}
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    placeholder="Soy wax, fragrance oil, cotton wick"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">Kit Features / Customizations</label>
                  <textarea
                    rows={2}
                    value={kitFeatures}
                    onChange={(e) => setKitFeatures(e.target.value)}
                    placeholder="Vessel, wick, fragrance, paint kit"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs leading-relaxed"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">Personalization Options</label>
                  <input
                    type="text"
                    value={customizations}
                    onChange={(e) => setCustomizations(e.target.value)}
                    placeholder="Gift note, label color, scent strength"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">Burn Time</label>
                  <input
                    type="text"
                    value={burnTime}
                    onChange={(e) => setBurnTime(e.target.value)}
                    placeholder="50-55 Hours"
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">Badge Tag</label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="Bestseller / Handcrafted"
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3F35] mb-1">Wax Specification</label>
                  <input
                    type="text"
                    value={waxType}
                    onChange={(e) => setWaxType(e.target.value)}
                    placeholder="100% Pure Soy Wax"
                    className="w-full px-3 py-2 bg-[#FAF7F2] border border-[#E8E1D5] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              {/* Toggles: In Stock & Featured */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#4A3F35]">
                  <input
                    type="checkbox"
                    checked={inStock}
                    onChange={(e) => setInStock(e.target.checked)}
                    className="rounded text-[#4A3F35] w-4 h-4"
                  />
                  <span>In Stock (Ready to Dispatch)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#4A3F35]">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="rounded text-[#4A3F35] w-4 h-4"
                  />
                  <span>Featured Signature Creation</span>
                </label>
              </div>

              {/* Submit / Cancel Buttons */}
              <div className="mt-6 pt-4 border-t border-[#E8E1D5] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-gray-100 text-gray-800 rounded-xl text-xs font-bold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#4A3F35] hover:bg-[#342C25] text-white rounded-xl text-xs font-bold shadow-md transition-all"
                >
                  {editingProduct ? 'Save Creation Changes' : 'Create & Publish Creation'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
