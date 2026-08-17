import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, PlusCircle, Search, Edit3, Trash2, Copy, ExternalLink, 
  Check, Star, MapPin, AlertTriangle, X
} from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminProjects() {
  const { projects, deleteProject, duplicateProject, updateProject } = useData();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      const matchCategory = categoryFilter === 'All' || p.category === categoryFilter;
      const matchSearch = !search || 
        p.name.toLowerCase().includes(search.toLowerCase()) || 
        p.location.toLowerCase().includes(search.toLowerCase()) ||
        p.city.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [projects, categoryFilter, search]);

  const targetToDelete = projects.find(p => p.id === deleteConfirmId);

  const handleDelete = () => {
    if (deleteConfirmId) {
      deleteProject(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  const handleToggleFeatured = (project) => {
    updateProject(project.id, { featured: !project.featured });
  };

  return (
    <div className="space-y-8 text-left">
      
      {/* Top Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-mono">
            Portfolio Management
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase tracking-tight">
            Developments Directory
          </h1>
        </div>

        <Link
          to="/admin/projects/new"
          className="px-5 py-3 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-wider flex items-center space-x-2 shadow-lg self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Create Development</span>
        </Link>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-[#121217] border border-white/10 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FAF8F5]/40" />
          <input
            type="text"
            placeholder="Search by project name, city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1A1A22] border border-white/10 pl-10 pr-4 py-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          <span className="text-xs uppercase tracking-wider text-[#FAF8F5]/40 mr-1">Filter:</span>
          {['All', 'Residential', 'Commercial'].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-colors ${
                categoryFilter === cat
                  ? 'bg-[#C5A880] text-[#0D0D0F] font-semibold'
                  : 'bg-white/5 text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Table */}
      <div className="bg-[#121217] border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#FAF8F5]/80">
            <thead className="bg-[#181820] text-[#FAF8F5]/50 uppercase tracking-wider text-[10px] border-b border-white/10 font-mono">
              <tr>
                <th className="p-4">Visual & Development</th>
                <th className="p-4">Location</th>
                <th className="p-4">Category / Status</th>
                <th className="p-4">Pricing</th>
                <th className="p-4 text-center">Featured</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-light">
              {filteredProjects.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                  
                  {/* Image & Title */}
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={p.heroImage}
                        alt={p.name}
                        className="w-14 h-14 object-cover border border-white/10 shrink-0"
                      />
                      <div className="min-w-0">
                        <Link
                          to={`/admin/projects/edit/${p.id}`}
                          className="font-serif text-base text-[#FAF8F5] hover:text-[#C5A880] font-normal block truncate"
                        >
                          {p.name}
                        </Link>
                        <span className="text-[10px] text-[#FAF8F5]/40 font-mono truncate block">
                          /projects/{p.slug}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Location */}
                  <td className="p-4 whitespace-nowrap">
                    <div className="flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>{p.city}, {p.state || 'India'}</span>
                    </div>
                    <span className="text-[10px] text-[#FAF8F5]/40 block">
                      {p.location}
                    </span>
                  </td>

                  {/* Category & Status */}
                  <td className="p-4 whitespace-nowrap">
                    <span className="text-[#FAF8F5] font-medium block">
                      {p.category}
                    </span>
                    <span className="text-[10px] text-[#C5A880] uppercase tracking-wider font-mono">
                      ● {p.status}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="p-4 whitespace-nowrap font-mono text-[#C5A880]">
                    {p.price || 'Upon Request'}
                  </td>

                  {/* Featured Spotlight Toggle */}
                  <td className="p-4 text-center">
                    <button
                      onClick={() => handleToggleFeatured(p)}
                      className={`p-2 border transition-colors ${
                        p.featured
                          ? 'border-[#C5A880] text-[#C5A880] bg-[#C5A880]/15'
                          : 'border-white/10 text-[#FAF8F5]/30 hover:text-[#FAF8F5]'
                      }`}
                      title={p.featured ? 'Featured on Homepage' : 'Mark as Featured'}
                    >
                      <Star className={`w-4 h-4 ${p.featured ? 'fill-[#C5A880]' : ''}`} />
                    </button>
                  </td>

                  {/* Action Buttons */}
                  <td className="p-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end space-x-2">
                      <Link
                        to={`/projects/${p.slug}`}
                        target="_blank"
                        className="p-2 border border-white/10 hover:border-[#C5A880] text-[#FAF8F5]/70 hover:text-[#FAF8F5]"
                        title="View Public Page"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => duplicateProject(p.id)}
                        className="p-2 border border-white/10 hover:border-[#C5A880] text-[#FAF8F5]/70 hover:text-[#FAF8F5]"
                        title="Duplicate Project"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      <Link
                        to={`/admin/projects/edit/${p.id}`}
                        className="p-2 border border-[#C5A880]/30 hover:border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880]/10"
                        title="Edit Project"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        onClick={() => setDeleteConfirmId(p.id)}
                        className="p-2 border border-white/10 hover:border-rose-500 text-rose-400 hover:bg-rose-950/20"
                        title="Delete Project"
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

      {/* DELETE CONFIRMATION MODAL */}
      {deleteConfirmId && targetToDelete && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#15151C] border border-rose-500/40 p-8 max-w-md w-full space-y-6 text-left animate-in zoom-in-95">
            <div className="flex items-center space-x-3 text-rose-400">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="font-serif text-2xl text-[#FAF8F5]">Delete Development?</h3>
            </div>
            
            <p className="text-xs text-[#FAF8F5]/70 leading-relaxed font-light">
              Are you sure you want to remove <strong className="text-[#FAF8F5]">{targetToDelete.name}</strong> from the portfolio? This will permanently remove its public page and media references.
            </p>

            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 border border-white/20 text-xs uppercase tracking-wider text-[#FAF8F5] hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs uppercase tracking-wider font-semibold"
              >
                Delete Development
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
