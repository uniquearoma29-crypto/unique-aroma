import React, { useState } from 'react';
import { X, Copy, Check, FolderTree, Database, Palette, Code, ShieldCheck, Download, Sparkles } from 'lucide-react';
import {
  PROJECT_DIRECTORY_STRUCTURE,
  SUPABASE_DATABASE_SCHEMA_SQL,
  TAILWIND_CONFIG_CODE,
  PRODUCT_CARD_COMPONENT_CODE,
  ADMIN_LINK_MANAGER_FORM_CODE,
} from '../data/deliverablesDocs';

interface DeliverablesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeliverablesModal: React.FC<DeliverablesModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'tree' | 'sql' | 'tailwind' | 'productcard' | 'adminform'>('tree');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const getActiveContent = () => {
    switch (activeTab) {
      case 'tree':
        return { title: '1. Recommended Project Directory Structure', code: PROJECT_DIRECTORY_STRUCTURE, lang: 'text' };
      case 'sql':
        return { title: '2. Supabase SQL Database Schema (products & site_settings)', code: SUPABASE_DATABASE_SCHEMA_SQL, lang: 'sql' };
      case 'tailwind':
        return { title: '3. Global Tailwind Configuration (Cream, Gold & Earthy Palette)', code: TAILWIND_CONFIG_CODE, lang: 'javascript' };
      case 'productcard':
        return { title: '4. Key Frontend Component: ProductCard.tsx (WhatsApp Deep Link Logic)', code: PRODUCT_CARD_COMPONENT_CODE, lang: 'typescript' };
      case 'adminform':
        return { title: '5. Admin Form Component: LinkManagerForm.tsx (Dynamic Socials & WhatsApp Links)', code: ADMIN_LINK_MANAGER_FORM_CODE, lang: 'typescript' };
    }
  };

  const current = getActiveContent();

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(current.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#4A3F35]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FDFBF7] border border-[#D4AF37]/30 rounded-2xl max-w-5xl w-full max-h-[92vh] flex flex-col soft-shadow overflow-hidden relative">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-[#4A3F35] text-[#FDFBF7] flex items-center justify-between border-b border-[#342C25]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div className="text-left">
              <h3 className="serif text-xl font-normal text-[#FDFBF7]">Unique Aroma Architecture & Deliverables</h3>
              <p className="sans text-xs text-[#E8E1D5]/80">
                Full Next.js App Router, Supabase Postgres SQL, and Tailwind Blueprint
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#F9F6F1] border-b border-[#E8E1D5] px-4 py-2.5 flex items-center gap-2 overflow-x-auto text-xs font-bold sans scrollbar-none">
          <button
            onClick={() => setActiveTab('tree')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'tree'
                ? 'bg-[#4A3F35] text-white soft-shadow'
                : 'bg-white text-[#6B5E52] hover:bg-[#FDFBF7] border border-[#E8E1D5]'
            }`}
          >
            <FolderTree className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>1. Directory Structure</span>
          </button>

          <button
            onClick={() => setActiveTab('sql')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'sql'
                ? 'bg-[#4A3F35] text-white soft-shadow'
                : 'bg-white text-[#6B5E52] hover:bg-[#FDFBF7] border border-[#E8E1D5]'
            }`}
          >
            <Database className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>2. Supabase SQL Schema</span>
          </button>

          <button
            onClick={() => setActiveTab('tailwind')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'tailwind'
                ? 'bg-[#4A3F35] text-white soft-shadow'
                : 'bg-white text-[#6B5E52] hover:bg-[#FDFBF7] border border-[#E8E1D5]'
            }`}
          >
            <Palette className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>3. Tailwind Config</span>
          </button>

          <button
            onClick={() => setActiveTab('productcard')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'productcard'
                ? 'bg-[#4A3F35] text-white soft-shadow'
                : 'bg-white text-[#6B5E52] hover:bg-[#FDFBF7] border border-[#E8E1D5]'
            }`}
          >
            <Code className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>4. ProductCard.tsx</span>
          </button>

          <button
            onClick={() => setActiveTab('adminform')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap ${
              activeTab === 'adminform'
                ? 'bg-[#4A3F35] text-white soft-shadow'
                : 'bg-white text-[#6B5E52] hover:bg-[#FDFBF7] border border-[#E8E1D5]'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>5. LinkManagerForm.tsx</span>
          </button>
        </div>

        {/* Code Content Box */}
        <div className="p-4 sm:p-6 flex-grow overflow-y-auto bg-[#FDFBF7]">
          <div className="flex items-center justify-between mb-3 text-left">
            <span className="sans text-xs font-bold text-[#4A3F35] uppercase tracking-wider">
              {current.title}
            </span>

            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white hover:bg-[#F9F6F1] text-[#4A3F35] text-xs font-bold border border-[#E8E1D5] soft-shadow transition-all sans"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Code Snippet'}</span>
            </button>
          </div>

          <div className="bg-[#2C2420] text-[#FDFBF7] rounded-xl p-4 sm:p-5 font-mono text-xs overflow-x-auto border border-[#4A3F35] leading-relaxed text-left">
            <pre className="whitespace-pre">{current.code}</pre>
          </div>
        </div>
      </div>
    </div>
  );
};
