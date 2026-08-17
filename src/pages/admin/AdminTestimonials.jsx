import React, { useState } from 'react';
import { PlusCircle, Edit3, Trash2, Star, Save, X, Check, Users } from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminTestimonials() {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useData();

  const [editingId, setEditingId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const [formData, setFormData] = useState({
    author: '',
    designation: '',
    project: '',
    quote: '',
    rating: 5,
    featured: true
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingId(null);
    setFormData({
      author: '',
      designation: '',
      project: '',
      quote: '',
      rating: 5,
      featured: true
    });
  };

  const handleStartEdit = (t) => {
    setIsCreating(false);
    setEditingId(t.id);
    setFormData({
      author: t.author,
      designation: t.designation,
      project: t.project,
      quote: t.quote,
      rating: t.rating || 5,
      featured: t.featured ?? true
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.author || !formData.quote) return;

    if (isCreating) {
      addTestimonial(formData);
      setIsCreating(false);
    } else if (editingId) {
      updateTestimonial(editingId, formData);
      setEditingId(null);
    }

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-8 text-left max-w-5xl">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-mono">
            Patron Trust & Endorsements
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase tracking-tight">
            Client Testimonials ({testimonials.length})
          </h1>
        </div>

        {!isCreating && !editingId && (
          <button
            onClick={handleStartCreate}
            className="px-4 py-2.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-wider flex items-center space-x-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Testimonial</span>
          </button>
        )}
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center space-x-2">
          <Check className="w-4 h-4" />
          <span>Testimonials list updated successfully!</span>
        </div>
      )}

      {/* CREATE / EDIT FORM */}
      {(isCreating || editingId) && (
        <form onSubmit={handleSave} className="bg-[#14141C] border border-[#C5A880]/40 p-6 sm:p-8 space-y-6 animate-in fade-in">
          <div className="flex justify-between items-center pb-3 border-b border-white/10">
            <h3 className="font-serif text-xl text-[#FAF8F5]">
              {isCreating ? 'Add New Client Endorsement' : 'Edit Endorsement'}
            </h3>
            <button
              type="button"
              onClick={() => {
                setIsCreating(false);
                setEditingId(null);
              }}
              className="p-1 text-[#FAF8F5]/60 hover:text-[#FAF8F5]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                Client / Patron Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Vikramaditya Singhania"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                Designation / Affiliation *
              </label>
              <input
                type="text"
                required
                placeholder="Managing Director, Singhania Capital"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                Residence / Development
              </label>
              <input
                type="text"
                placeholder="Owner, The Aurelis Sovereign"
                value={formData.project}
                onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
              Client Testimonial Quote *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Their spatial proportions and sound isolation are completely unprecedented in Indian luxury real estate..."
              value={formData.quote}
              onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 p-3 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setIsCreating(false);
                setEditingId(null);
              }}
              className="px-4 py-2 border border-white/20 text-xs uppercase tracking-wider text-[#FAF8F5]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#C5A880] text-[#0D0D0F] text-xs font-semibold uppercase tracking-wider flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Testimonial</span>
            </button>
          </div>
        </form>
      )}

      {/* TESTIMONIALS LIST */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-[#121217] border border-white/10 p-6 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center space-x-1 text-[#C5A880]">
                {[...Array(t.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#C5A880]" />
                ))}
              </div>

              <p className="text-xs sm:text-sm text-[#FAF8F5]/80 font-light italic leading-relaxed">
                "{t.quote}"
              </p>
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
              <div>
                <h4 className="font-serif text-base text-[#FAF8F5]">
                  {t.author}
                </h4>
                <p className="text-[11px] text-[#C5A880] font-mono">
                  {t.designation}
                </p>
                {t.project && (
                  <p className="text-[10px] text-[#FAF8F5]/40">
                    {t.project}
                  </p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleStartEdit(t)}
                  className="p-1.5 border border-white/10 hover:border-[#C5A880] text-[#FAF8F5]/70 hover:text-[#FAF8F5]"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (window.confirm(`Delete quote by ${t.author}?`)) {
                      deleteTestimonial(t.id);
                    }
                  }}
                  className="p-1.5 border border-white/10 hover:border-rose-500 text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
