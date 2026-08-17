import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Sparkles, Building2, Check, Image, Trash2, Plus } from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, addProject, updateProject } = useData();

  const isEdit = Boolean(id);
  const existingProject = isEdit ? projects.find(p => p.id === id) : null;

  const [formData, setFormData] = useState({
    name: '',
    subtitle: '',
    slug: '',
    location: '',
    city: 'Gurugram',
    state: 'Haryana',
    category: 'Residential',
    status: 'Ongoing',
    featured: false,
    price: '₹12.0 Cr onwards',
    shortDescription: '',
    description: '',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85',
    galleryRaw: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80\nhttps://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80\nhttps://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80',
    configurationsRaw: '4 BHK Sky Residences, 5 BHK Duplex Mansions, Presidential Penthouses',
    facts: {
      landArea: '4.5 Acres',
      units: '28 Bespoke Residences',
      floors: '26 Storeys',
      configurations: '4 & 5 BHK',
      possession: 'Q3 2027',
      builtUpArea: '6,500 - 12,000 Sq. Ft.',
      rera: 'HRERA-PKL-GGM-1892-2025',
      architect: 'Lissoni & Partners (Milan)'
    },
    highlightsRaw: 'Direct panoramic views over championship golf fairway\nImported Italian Calacatta marble throughout all salons\nTriple-glazed German acoustic curtain wall envelopes\nPrivate elevator vestibules with biometric recognition',
    mapEmbedUrl: 'https://maps.google.com/maps?q=Golf+Course+Road+Gurugram&t=&z=14&ie=UTF8&iwloc=&output=embed'
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (isEdit && existingProject) {
      setFormData({
        name: existingProject.name || '',
        subtitle: existingProject.subtitle || '',
        slug: existingProject.slug || '',
        location: existingProject.location || '',
        city: existingProject.city || 'Gurugram',
        state: existingProject.state || 'Haryana',
        category: existingProject.category || 'Residential',
        status: existingProject.status || 'Ongoing',
        featured: Boolean(existingProject.featured),
        price: existingProject.price || '',
        shortDescription: existingProject.shortDescription || '',
        description: existingProject.description || '',
        heroImage: existingProject.heroImage || '',
        galleryRaw: (existingProject.gallery || []).join('\n'),
        configurationsRaw: (existingProject.configurations || []).join(', '),
        facts: {
          landArea: existingProject.facts?.landArea || '',
          units: existingProject.facts?.units || '',
          floors: existingProject.facts?.floors || '',
          configurations: existingProject.facts?.configurations || '',
          possession: existingProject.facts?.possession || '',
          builtUpArea: existingProject.facts?.builtUpArea || '',
          rera: existingProject.facts?.rera || '',
          architect: existingProject.facts?.architect || ''
        },
        highlightsRaw: (existingProject.highlights || []).join('\n'),
        mapEmbedUrl: existingProject.mapEmbedUrl || ''
      });
    }
  }, [isEdit, existingProject]);

  const handleNameChange = (e) => {
    const val = e.target.value;
    setFormData(prev => ({
      ...prev,
      name: val,
      slug: !isEdit && !prev.slug ? val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') : prev.slug
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const galleryArray = formData.galleryRaw
      .split('\n')
      .map(url => url.trim())
      .filter(Boolean);

    const configsArray = formData.configurationsRaw
      .split(',')
      .map(c => c.trim())
      .filter(Boolean);

    const highlightsArray = formData.highlightsRaw
      .split('\n')
      .map(h => h.trim())
      .filter(Boolean);

    const payload = {
      name: formData.name,
      subtitle: formData.subtitle,
      slug: formData.slug || formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      location: formData.location,
      city: formData.city,
      state: formData.state,
      category: formData.category,
      status: formData.status,
      featured: formData.featured,
      price: formData.price,
      shortDescription: formData.shortDescription,
      description: formData.description,
      heroImage: formData.heroImage,
      gallery: galleryArray,
      configurations: configsArray,
      facts: formData.facts,
      highlights: highlightsArray,
      mapEmbedUrl: formData.mapEmbedUrl,
      amenities: existingProject?.amenities || [
        { name: 'Private Temperature-Controlled Lap Pool', category: 'Wellness', icon: 'Waves' },
        { name: 'Cigar Salon & Sommelier Cellar', category: 'Social', icon: 'Wine' },
        { name: 'Spa with Himalayan Salt Sauna', category: 'Wellness', icon: 'Sparkles' }
      ]
    };

    if (isEdit) {
      updateProject(id, payload);
    } else {
      addProject(payload);
    }

    setSavedSuccess(true);
    setTimeout(() => {
      navigate('/admin/projects');
    }, 1200);
  };

  return (
    <div className="space-y-8 text-left max-w-5xl">
      
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <Link
            to="/admin/projects"
            className="p-2 border border-white/10 hover:border-[#C5A880] text-[#FAF8F5]/70 hover:text-[#FAF8F5] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-mono">
              {isEdit ? 'Update Development' : 'New Project'}
            </span>
            <h1 className="font-serif text-3xl text-[#FAF8F5] uppercase tracking-tight">
              {isEdit ? `Edit: ${formData.name}` : 'Create Architectural Development'}
            </h1>
          </div>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs flex items-center space-x-2 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Development Saved & Live!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Card 1: Core Nomenclature & Location */}
        <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-xl text-[#FAF8F5] border-b border-white/10 pb-3 uppercase tracking-wide">
            1. Core Nomenclature & Identity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Project Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. The Marble Court"
                value={formData.name}
                onChange={handleNameChange}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                URL Slug (/projects/:slug) *
              </label>
              <input
                type="text"
                required
                placeholder="the-marble-court"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Micro-Location *
              </label>
              <input
                type="text"
                required
                placeholder="Golf Course Road, DLF Phase V"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                City *
              </label>
              <input
                type="text"
                required
                placeholder="Gurugram"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                State
              </label>
              <input
                type="text"
                placeholder="Haryana"
                value={formData.state}
                onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              >
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Estate Villas">Estate Villas</option>
                <option value="Hospitality">Hospitality</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Development Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Guide Pricing
              </label>
              <input
                type="text"
                placeholder="₹12.5 Cr - ₹38.0 Cr"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3 pt-2">
            <input
              type="checkbox"
              id="featuredCheck"
              checked={formData.featured}
              onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
              className="rounded border-white/20 bg-[#1A1A22] text-[#C5A880] focus:ring-0"
            />
            <label htmlFor="featuredCheck" className="text-xs text-[#FAF8F5]/80 cursor-pointer">
              Set as <strong>Featured Flagship Spotlight</strong> on Homepage
            </label>
          </div>
        </div>


        {/* Card 2: Narrative & Architectural Description */}
        <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-xl text-[#FAF8F5] border-b border-white/10 pb-3 uppercase tracking-wide">
            2. Narrative & Architectural Concept
          </h3>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Editorial Subtitle / Tagline
            </label>
            <input
              type="text"
              placeholder="e.g. A Private World Above the City"
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Short Summary (Card Preview)
            </label>
            <textarea
              rows={2}
              placeholder="1-2 sentences summarizing the architectural premise and exclusivity..."
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Full Architectural Narrative *
            </label>
            <textarea
              rows={5}
              required
              placeholder="In-depth narrative describing the materiality, spatial volumes, acoustic engineering, and views..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
            />
          </div>
        </div>


        {/* Card 3: Project Facts & Specifications */}
        <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-xl text-[#FAF8F5] border-b border-white/10 pb-3 uppercase tracking-wide">
            3. Technical Facts & Specifications
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Land Parcel Scale
              </label>
              <input
                type="text"
                placeholder="4.8 Acres"
                value={formData.facts.landArea}
                onChange={(e) => setFormData({ ...formData, facts: { ...formData.facts, landArea: e.target.value } })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Total Residences / Units
              </label>
              <input
                type="text"
                placeholder="32 Bespoke Residences"
                value={formData.facts.units}
                onChange={(e) => setFormData({ ...formData, facts: { ...formData.facts, units: e.target.value } })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Number of Floors
              </label>
              <input
                type="text"
                placeholder="28 Storeys"
                value={formData.facts.floors}
                onChange={(e) => setFormData({ ...formData, facts: { ...formData.facts, floors: e.target.value } })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Target Handover Date
              </label>
              <input
                type="text"
                placeholder="Q4 2027"
                value={formData.facts.possession}
                onChange={(e) => setFormData({ ...formData, facts: { ...formData.facts, possession: e.target.value } })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                RERA Registration Number
              </label>
              <input
                type="text"
                placeholder="HRERA-PKL-GGM-1482-2024"
                value={formData.facts.rera}
                onChange={(e) => setFormData({ ...formData, facts: { ...formData.facts, rera: e.target.value } })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
                Principal Architect
              </label>
              <input
                type="text"
                placeholder="Lissoni & Partners (Milan)"
                value={formData.facts.architect}
                onChange={(e) => setFormData({ ...formData, facts: { ...formData.facts, architect: e.target.value } })}
                className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Configurations (comma separated)
            </label>
            <input
              type="text"
              placeholder="4 BHK Sky Residences, 5 BHK Duplex Mansions, Presidential Penthouses"
              value={formData.configurationsRaw}
              onChange={(e) => setFormData({ ...formData, configurationsRaw: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Key Highlights (one per line)
            </label>
            <textarea
              rows={4}
              placeholder="Direct uninterrupted panoramic views over golf course fairway&#10;Imported Italian Calacatta Oro marble in all master en-suites&#10;German Schüco triple-glazed acoustic curtain wall system"
              value={formData.highlightsRaw}
              onChange={(e) => setFormData({ ...formData, highlightsRaw: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
            />
          </div>
        </div>


        {/* Card 4: Media & Imagery */}
        <div className="bg-[#121217] border border-white/10 p-6 sm:p-8 space-y-6">
          <h3 className="font-serif text-xl text-[#FAF8F5] border-b border-white/10 pb-3 uppercase tracking-wide">
            4. Visual Assets & Media URLs
          </h3>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Primary Hero Image URL *
            </label>
            <input
              type="url"
              required
              placeholder="https://images.unsplash.com/photo-..."
              value={formData.heroImage}
              onChange={(e) => setFormData({ ...formData, heroImage: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
            />
            {formData.heroImage && (
              <div className="mt-3 aspect-[16/9] max-w-sm overflow-hidden border border-white/10">
                <img src={formData.heroImage} alt="Hero preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#FAF8F5]/70 mb-2 font-medium">
              Gallery Image URLs (one per line)
            </label>
            <textarea
              rows={4}
              placeholder="https://images.unsplash.com/...&#10;https://images.unsplash.com/..."
              value={formData.galleryRaw}
              onChange={(e) => setFormData({ ...formData, galleryRaw: e.target.value })}
              className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] font-mono focus:outline-none focus:border-[#C5A880]"
            />
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end space-x-4 pt-4 border-t border-white/10">
          <Link
            to="/admin/projects"
            className="px-6 py-3 border border-white/20 hover:border-white text-xs uppercase tracking-wider text-[#FAF8F5]"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="px-8 py-3.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-[0.2em] flex items-center space-x-2 shadow-xl"
          >
            <Save className="w-4 h-4" />
            <span>{isEdit ? 'Save Changes' : 'Publish Development'}</span>
          </button>
        </div>

      </form>
    </div>
  );
}
