import React, { useState } from 'react';
import { PlusCircle, Edit3, Trash2, BookOpen, Save, X, Check, Eye } from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminJournal() {
  const { journal, addArticle, updateArticle, deleteArticle } = useData();

  const [editingId, setEditingId] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Architecture',
    author: 'Aurelis Editorial Board',
    readTime: '6 min read',
    excerpt: '',
    content: '',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    published: true
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingId(null);
    setFormData({
      title: '',
      slug: '',
      category: 'Architecture',
      author: 'Aurelis Editorial Board',
      readTime: '6 min read',
      excerpt: '',
      content: '',
      coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      published: true
    });
  };

  const handleStartEdit = (art) => {
    setIsCreating(false);
    setEditingId(art.id);
    setFormData({
      title: art.title || '',
      slug: art.slug || '',
      category: art.category || 'Architecture',
      author: art.author || '',
      readTime: art.readTime || '5 min read',
      excerpt: art.excerpt || '',
      content: art.content || '',
      coverImage: art.coverImage || '',
      published: art.published ?? true
    });
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    setFormData(prev => ({
      ...prev,
      title: val,
      slug: !editingId && !prev.slug ? val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') : prev.slug
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.excerpt) return;

    const payload = {
      ...formData,
      slug: formData.slug || formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    };

    if (isCreating) {
      addArticle(payload);
      setIsCreating(false);
    } else if (editingId) {
      updateArticle(editingId, payload);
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
            Monograph Publishing Studio
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase tracking-tight">
            The Journal ({journal.length})
          </h1>
        </div>

        {!isCreating && !editingId && (
          <button
            onClick={handleStartCreate}
            className="px-4 py-2.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-wider flex items-center space-x-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Draft Essay</span>
          </button>
        )}
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center space-x-2">
          <Check className="w-4 h-4" />
          <span>Journal publication saved successfully!</span>
        </div>
      )}

      {/* CREATE / EDIT FORM */}
      {(isCreating || editingId) && (
        <form onSubmit={handleSave} className="bg-[#14141C] border border-[#C5A880]/40 p-6 sm:p-8 space-y-6 animate-in fade-in">
          <div className="flex justify-between items-center pb-3 border-b border-white/10">
            <h3 className="font-serif text-xl text-[#FAF8F5]">
              {isCreating ? 'Publish New Monograph' : 'Edit Monograph'}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                Monograph Title *
              </label>
              <input
                type="text"
                required
                placeholder="The Architecture of Acoustic Stillness"
                value={formData.title}
                onChange={handleTitleChange}
                className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                Slug (/journal/:slug) *
              </label>
              <input
                type="text"
                required
                placeholder="architecture-of-acoustic-stillness"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              >
                <option value="Architecture">Architecture</option>
                <option value="Materiality">Materiality</option>
                <option value="Investment">Investment</option>
                <option value="Design">Design</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                Author
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                Estimated Reading Time
              </label>
              <input
                type="text"
                value={formData.readTime}
                onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
              Cover Image URL
            </label>
            <input
              type="url"
              value={formData.coverImage}
              onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-3.5 py-2 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
              Editorial Excerpt (Preview Quote) *
            </label>
            <textarea
              rows={2}
              required
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 p-3 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
              Full Monograph Text
            </label>
            <textarea
              rows={8}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Use ### for section sub-headings and blank lines for paragraph breaks..."
              className="w-full bg-[#1A1A22] border border-white/10 p-3 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
            />
          </div>

          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="publishedCheck"
              checked={formData.published}
              onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
              className="rounded border-white/20 bg-[#1A1A22] text-[#C5A880]"
            />
            <label htmlFor="publishedCheck" className="text-xs text-[#FAF8F5]/80 cursor-pointer">
              Published on live website
            </label>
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
              <span>Save Monograph</span>
            </button>
          </div>
        </form>
      )}

      {/* ARTICLES LIST */}
      <div className="space-y-4">
        {journal.map((art) => (
          <div
            key={art.id}
            className="bg-[#121217] border border-white/10 p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center space-x-4">
              <img
                src={art.coverImage}
                alt={art.title}
                className="w-20 h-16 object-cover border border-white/10 shrink-0"
              />
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] uppercase font-mono text-[#C5A880]">
                    {art.category}
                  </span>
                  <span className="text-[10px] text-[#FAF8F5]/40">·</span>
                  <span className="text-[10px] text-[#FAF8F5]/50 font-mono">
                    {art.readTime}
                  </span>
                  {!art.published && (
                    <span className="text-[9px] px-1.5 py-0.2 bg-zinc-800 text-zinc-400 uppercase font-mono">
                      Draft
                    </span>
                  )}
                </div>
                <h4 className="font-serif text-lg text-[#FAF8F5]">
                  {art.title}
                </h4>
                <p className="text-xs text-[#FAF8F5]/60 line-clamp-1">
                  {art.excerpt}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0 self-end sm:self-auto">
              <button
                onClick={() => handleStartEdit(art)}
                className="p-2 border border-[#C5A880]/30 hover:border-[#C5A880] text-[#C5A880] text-xs uppercase tracking-wider flex items-center space-x-1"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Delete "${art.title}"?`)) {
                    deleteArticle(art.id);
                  }
                }}
                className="p-2 border border-white/10 hover:border-rose-500 text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
