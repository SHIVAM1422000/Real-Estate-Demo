import React, { useState } from 'react';
import { Save, Check, Building2, Phone, Mail, MapPin, Globe, Sparkles } from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminCompany() {
  const { company, updateCompany } = useData();

  const [formData, setFormData] = useState({
    name: company.name || '',
    shortName: company.shortName || '',
    tagline: company.tagline || '',
    foundedYear: company.foundedYear || '2006',
    description: company.description || '',
    phone: company.phone || '',
    email: company.email || '',
    whatsapp: company.whatsapp || '',
    headOffice: company.headOffice || '',
    stats: company.stats || []
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCompany(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleStatChange = (id, field, value) => {
    setFormData(prev => ({
      ...prev,
      stats: prev.stats.map(s => s.id === id ? { ...s, [field]: value } : s)
    }));
  };

  return (
    <div className="space-y-8 text-left max-w-4xl">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-mono">
            Branding & Developer Profile
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase tracking-tight">
            Company Identity & Settings
          </h1>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center space-x-2 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Company Profile Updated</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Brand Information */}
        <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-xl text-[#FAF8F5] border-b border-white/10 pb-3 uppercase tracking-wide">
            1. Brand Nomenclature & Essence
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Full Developer Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Short Name / Wordmark
              </label>
              <input
                type="text"
                value={formData.shortName}
                onChange={(e) => setFormData({ ...formData, shortName: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Brand Tagline
              </label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Year Founded
              </label>
              <input
                type="text"
                value={formData.foundedYear}
                onChange={(e) => setFormData({ ...formData, foundedYear: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Corporate Positioning & Philosophy
            </label>
            <textarea
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
            />
          </div>
        </div>


        {/* Channels & Office */}
        <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-xl text-[#FAF8F5] border-b border-white/10 pb-3 uppercase tracking-wide">
            2. Contact Desks & Headquarters
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Advisory Telephone Hotline
              </label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Encrypted WhatsApp Number
              </label>
              <input
                type="text"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Official Advisory Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Global Headquarters Address
            </label>
            <textarea
              rows={2}
              value={formData.headOffice}
              onChange={(e) => setFormData({ ...formData, headOffice: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
            />
          </div>
        </div>


        {/* Statistics Editor */}
        <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-xl text-[#FAF8F5] border-b border-white/10 pb-3 uppercase tracking-wide">
            3. Key Proven Metrics & Proof Points
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {formData.stats.map((st) => (
              <div key={st.id} className="p-4 bg-[#181820] border border-white/5 space-y-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#FAF8F5]/50 mb-1">
                    Value Display
                  </label>
                  <input
                    type="text"
                    value={st.value}
                    onChange={(e) => handleStatChange(st.id, 'value', e.target.value)}
                    className="w-full bg-[#1A1A22] border border-white/10 px-3 py-1.5 text-xs text-[#C5A880] font-serif font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-[#FAF8F5]/50 mb-1">
                    Metric Label
                  </label>
                  <input
                    type="text"
                    value={st.label}
                    onChange={(e) => handleStatChange(st.id, 'label', e.target.value)}
                    className="w-full bg-[#1A1A22] border border-white/10 px-3 py-1.5 text-xs text-[#FAF8F5]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-4 border-t border-white/10">
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-[0.2em] flex items-center space-x-2 shadow-xl"
          >
            <Save className="w-4 h-4" />
            <span>Update Brand Settings</span>
          </button>
        </div>

      </form>
    </div>
  );
}
