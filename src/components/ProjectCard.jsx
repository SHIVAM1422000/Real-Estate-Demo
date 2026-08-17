import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Building2, Sparkles, MessageSquare, Phone } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function ProjectCard({ project, layout = 'grid' }) {
  const { company, openConsultation } = useData();

  if (!project) return null;

  const rawPhone = company?.whatsapp || company?.conciergePhone || '919810089200';
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

  const statusColors = {
    Ongoing: 'bg-[#C5A880]/20 text-[#C5A880] border-[#C5A880]/40',
    Upcoming: 'bg-indigo-950/60 text-indigo-300 border-indigo-500/40',
    Completed: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
  };

  const handleWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const message = encodeURIComponent(
      `Hello Aurelis Developers, I am interested in "${project.name}" (${project.location}, ${project.city}). Please share the official brochure, unit availability (Studio / 1BHK / 2BHK / 3BHK / PLOT), and current price sheet.`
    );
    window.open(`https://wa.me/${cleanPhone}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleConsult = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openConsultation(project);
  };

  if (layout === 'featured-horizontal') {
    return (
      <div className="group relative bg-[#121216] border border-white/10 hover:border-[#C5A880]/40 transition-all duration-500 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Visual */}
        <div className="lg:col-span-7 relative h-80 sm:h-96 lg:h-[480px] overflow-hidden">
          <img
            src={project.heroImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/30 lg:hidden" />
          
          {/* Status & Category Badge */}
          <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest border ${statusColors[project.status] || statusColors.Ongoing}`}>
              {project.status === 'Upcoming' ? 'Upcoming Launch' : project.status}
            </span>
            <span className="px-2.5 py-1 text-[10px] uppercase tracking-widest bg-black/70 backdrop-blur-sm text-[#FAF8F5]/90 border border-white/10">
              {project.category}
            </span>
          </div>
        </div>

        {/* Right Info */}
        <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between text-left">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#C5A880]">
              <MapPin className="w-3.5 h-3.5" />
              <span>{project.location}, {project.city}</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] tracking-tight group-hover:text-[#C5A880] transition-colors duration-300">
              {project.name}
            </h3>

            {project.subtitle && (
              <p className="text-xs uppercase tracking-widest text-[#FAF8F5]/60 font-light">
                {project.subtitle}
              </p>
            )}

            <p className="text-sm text-[#FAF8F5]/70 font-light leading-relaxed line-clamp-3">
              {project.shortDescription || project.description}
            </p>

            {/* Micro Facts Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
              {project.facts?.units && (
                <div>
                  <span className="text-[10px] uppercase text-[#FAF8F5]/40 block">Scale</span>
                  <span className="text-[#FAF8F5] font-medium">{project.facts.units}</span>
                </div>
              )}
              {project.facts?.possession && (
                <div>
                  <span className="text-[10px] uppercase text-[#FAF8F5]/40 block">Possession</span>
                  <span className="text-[#FAF8F5] font-medium">{project.facts.possession}</span>
                </div>
              )}
              {project.price && (
                <div>
                  <span className="text-[10px] uppercase text-[#C5A880] block">Guide Price</span>
                  <span className="text-[#FAF8F5] font-medium">{project.price}</span>
                </div>
              )}
            </div>

            {/* Unit types chips */}
            {project.unitTypes && project.unitTypes.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.unitTypes.map((ut, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-[#C5A880]/15 text-[#C5A880] text-[10px] font-mono border border-[#C5A880]/30 uppercase">
                    {ut}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="pt-8 flex flex-wrap items-center gap-3">
            <Link
              to={`/projects/${project.slug}`}
              className="px-5 py-2.5 bg-[#FAF8F5] text-[#0D0D0F] hover:bg-[#C5A880] text-xs uppercase font-semibold tracking-wider inline-flex items-center space-x-1.5 transition-colors"
            >
              <span>Explore Details</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleWhatsApp}
              className="px-4 py-2.5 bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 text-xs font-semibold uppercase tracking-wider inline-flex items-center space-x-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Standard Editorial Grid Layout
  return (
    <div className="group flex flex-col justify-between bg-[#121216] border border-white/10 hover:border-[#C5A880]/50 transition-all duration-500 overflow-hidden text-left relative">
      
      <div>
        {/* Image container with subtle cinematic zoom */}
        <Link to={`/projects/${project.slug}`} className="block relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden bg-black/40">
          <img
            src={project.heroImage || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80'}
            alt={project.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/20" />

          {/* Status & Unit Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
            <span className={`px-2 py-0.5 text-[9px] font-semibold uppercase tracking-widest border ${statusColors[project.status] || statusColors.Ongoing}`}>
              {project.status === 'Upcoming' ? 'Upcoming' : project.status}
            </span>
            {project.unitTypes && project.unitTypes.map((ut, idx) => (
              <span key={idx} className="px-2 py-0.5 text-[9px] font-mono uppercase tracking-wider bg-black/80 text-[#C5A880] border border-[#C5A880]/30 backdrop-blur-sm">
                {ut}
              </span>
            ))}
          </div>

          {/* Guide Price Pill on Image Bottom */}
          {project.price && (
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs z-10">
              <span className="px-2.5 py-1 bg-black/85 backdrop-blur-md text-[#C5A880] text-[11px] font-medium border border-[#C5A880]/30 tracking-wider">
                {project.price}
              </span>
              <span className="px-2 py-1 bg-black/85 text-[#FAF8F5]/70 text-[10px] backdrop-blur-md">
                {project.city}
              </span>
            </div>
          )}
        </Link>

        {/* Info Block */}
        <div className="p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between text-[11px] text-[#FAF8F5]/60 tracking-wider uppercase">
            <span className="flex items-center space-x-1.5 truncate">
              <MapPin className="w-3 h-3 text-[#C5A880] shrink-0" />
              <span className="truncate">{project.location}</span>
            </span>
          </div>

          <Link to={`/projects/${project.slug}`} className="block group-hover:text-[#C5A880] transition-colors">
            <h3 className="font-serif text-xl sm:text-2xl text-[#FAF8F5] tracking-tight leading-snug">
              {project.name}
            </h3>
          </Link>

          <p className="text-xs text-[#FAF8F5]/70 font-light line-clamp-2 leading-relaxed">
            {project.shortDescription || project.description}
          </p>

          {/* Configurations summary tags */}
          {project.configurations && project.configurations.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-1 text-[10px] text-[#FAF8F5]/60">
              {project.configurations.slice(0, 2).map((cfg, idx) => (
                <span key={idx} className="px-2 py-0.5 bg-white/5 border border-white/5 truncate max-w-[180px]">
                  {cfg}
                </span>
              ))}
              {project.configurations.length > 2 && (
                <span className="px-2 py-0.5 bg-white/5 border border-white/5 text-[#C5A880]">
                  +{project.configurations.length - 2}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="p-5 sm:p-6 pt-0 flex items-center justify-between gap-2 border-t border-white/5 mt-2">
        <Link
          to={`/projects/${project.slug}`}
          className="flex-1 py-2 bg-white/5 hover:bg-[#C5A880] hover:text-[#0D0D0F] text-[#FAF8F5] text-center text-[11px] font-semibold uppercase tracking-wider transition-all duration-200 inline-flex items-center justify-center space-x-1"
        >
          <span>Details</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>

        <button
          onClick={handleWhatsApp}
          className="px-3.5 py-2 bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 text-[11px] font-semibold uppercase tracking-wider inline-flex items-center space-x-1 transition-colors"
          title="Instant WhatsApp inquiry for pricing & floor plans"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </button>

        <button
          onClick={handleConsult}
          className="px-3 py-2 border border-white/10 hover:border-[#C5A880] text-[#FAF8F5]/80 hover:text-white text-[11px] uppercase tracking-wider transition-colors"
          title="Enquire Privately"
        >
          Enquire
        </button>
      </div>

    </div>
  );
}
