import React, { useState } from 'react';
import { Shield, Lock, Key, ArrowRight, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { StorageService } from '../../services/storage';

interface AdminAuthModalProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ onSuccess, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const configuredPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'aroma2025';
    if (password === configuredPassword) {
      StorageService.setAdminAuthenticated(true);
      onSuccess();
    } else {
      setError('Invalid admin passkey.');
    }
  };

  const handleQuickDemoFill = () => {
    setPassword('aroma2025');
    setError('');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4 bg-[#FDFBF7]">
      <div className="max-w-md w-full bg-white border border-[#D4AF37]/30 rounded-2xl p-8 soft-shadow text-left">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-xl bg-[#F9F6F1] border border-[#D4AF37]/40 flex items-center justify-center mx-auto mb-4 soft-shadow">
            <Shield className="w-7 h-7 text-[#D4AF37]" />
          </div>
          <span className="sans text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-bold">
            Authorized Access Only
          </span>
          <h2 className="serif text-2xl font-normal text-[#4A3F35] mt-1">
            Admin Management Portal
          </h2>
          <p className="sans text-xs text-[#6B5E52] mt-1">
            Manage your WhatsApp deep links, Instagram connection, and product inventory catalog.
          </p>
        </div>

        {error && (
          <div className="mb-5 flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg sans">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block sans text-xs font-bold uppercase tracking-wider text-[#4A3F35] mb-1.5">
              Admin Passkey / Master Secret
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                placeholder="Enter password..."
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-4 py-3 bg-[#F9F6F1] border border-[#E8E1D5] rounded-lg text-xs text-[#4A3F35] focus:outline-none focus:border-[#D4AF37] sans"
                autoFocus
                required
              />
            </div>
          </div>

          {/* Quick Demo Hint */}
          <div className="p-3 bg-[#F9F6F1] rounded-lg border border-[#E8E1D5] text-xs flex items-center justify-between sans">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#D4AF37] block tracking-wider">Quick Demo Passkey</span>
              <code className="text-xs font-mono font-bold text-[#4A3F35]">
                {import.meta.env.VITE_ADMIN_PASSWORD ? 'Configured in environment' : 'aroma2025 (demo only)'}
              </code>
            </div>
            <button
              type="button"
              onClick={handleQuickDemoFill}
              className="text-xs text-[#D4AF37] hover:text-[#4A3F35] underline font-bold"
            >
              Fill Code
            </button>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#4A3F35] hover:bg-[#342C25] text-[#FDFBF7] py-3.5 px-6 rounded-lg font-bold text-xs uppercase tracking-widest soft-shadow transition-all sans"
            >
              <span>Unlock Admin Panel</span>
              <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="w-full text-center py-2 text-xs text-[#6B5E52] hover:text-[#4A3F35] sans"
            >
              Return to Storefront
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
