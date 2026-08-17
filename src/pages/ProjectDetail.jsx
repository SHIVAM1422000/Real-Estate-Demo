import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, ArrowUpRight, MapPin, Building2, Calendar, Shield, 
  Sparkles, Download, Check, Phone, Share2, Layers, Maximize2, 
  ChevronLeft, ChevronRight, X, Compass, Waves, Wine, Film, Car, Coffee, Wind, Zap, Briefcase
} from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getProjectBySlug, projects, openConsultation, addEnquiry, company } = useData();

  const project = getProjectBySlug(slug);

  // Gallery Lightbox State
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Floor Plan Tab State
  const [activePlanIndex, setActivePlanIndex] = useState(0);

  // Brochure Download State
  const [brochureRequested, setBrochureRequested] = useState(false);
  const [brochureEmail, setBrochureEmail] = useState('');

  // VIP On-Page Enquiry State
  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    configuration: project?.configurations?.[0] || '',
    message: ''
  });
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);

  // Fallback if project not found
  if (!project) {
    return (
      <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="font-serif text-4xl text-[#FAF8F5]">Development Not Found</h1>
        <p className="text-sm text-[#FAF8F5]/60 max-w-md">
          The requested architectural project could not be located in our portfolio.
        </p>
        <Link
          to="/projects"
          className="px-6 py-3 bg-[#C5A880] text-[#0D0D0F] text-xs uppercase tracking-widest font-semibold"
        >
          Return to Developments
        </Link>
      </div>
    );
  }

  const allImages = [project.heroImage, ...(project.gallery || [])].filter(Boolean);

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    if (!enquiryForm.name || !enquiryForm.phone) return;

    addEnquiry({
      name: enquiryForm.name,
      email: enquiryForm.email,
      phone: enquiryForm.phone,
      projectInterest: project.name,
      budget: project.price || 'Not specified',
      message: `${enquiryForm.message || 'Direct enquiry from project detail page.'} [Config: ${enquiryForm.configuration || 'Any'}]`,
      source: `Project Detail Page (${project.name})`
    });

    setEnquirySubmitted(true);
  };

  const handleBrochureSubmit = (e) => {
    e.preventDefault();
    if (!brochureEmail) return;

    addEnquiry({
      name: 'Brochure Request',
      email: brochureEmail,
      phone: 'Direct Download',
      projectInterest: project.name,
      budget: project.price,
      message: `Client requested architectural brochure and floor plans for ${project.name}.`,
      source: `Brochure Request (${project.name})`
    });

    setBrochureRequested(true);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5]">
      
      {/* 1. CINEMATIC FULLSCREEN HERO */}
      <section className="relative h-[85vh] min-h-[600px] flex items-end pb-16 sm:pb-20 overflow-hidden">
        {/* Background Visual */}
        <div className="absolute inset-0 z-0">
          <img
            src={project.heroImage}
            alt={project.name}
            className="w-full h-full object-cover brightness-[0.45] scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/40 to-black/30" />
        </div>

        {/* Back Link Floating */}
        <div className="absolute top-28 left-6 sm:left-12 z-10">
          <Link
            to="/projects"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#FAF8F5]/80 hover:text-[#C5A880] transition-colors py-1.5 px-3 bg-black/40 backdrop-blur-md border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Developments</span>
          </Link>
        </div>

        {/* Hero Bottom Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
          <div className="max-w-4xl space-y-4 text-left">
            
            {/* Meta Tags */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-[#C5A880] text-[#0D0D0F] text-xs font-semibold uppercase tracking-widest">
                {project.status}
              </span>
              <span className="px-3 py-1 bg-black/60 backdrop-blur-md border border-white/20 text-xs uppercase tracking-widest text-[#FAF8F5]">
                {project.category}
              </span>
              {project.facts?.rera && (
                <span className="text-[11px] font-mono text-[#FAF8F5]/60 border border-white/10 px-2.5 py-1 bg-black/40">
                  RERA: {project.facts.rera}
                </span>
              )}
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#FAF8F5] tracking-tight uppercase leading-none">
              {project.name}
            </h1>

            {project.subtitle && (
              <p className="text-sm sm:text-base uppercase tracking-[0.25em] text-[#C5A880] font-light">
                {project.subtitle}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm text-[#FAF8F5]/80">
              <span className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#C5A880]" />
                <span>{project.location}, {project.city}</span>
              </span>

              {project.price && (
                <span className="flex items-center space-x-2 text-[#C5A880] font-medium border-l border-white/20 pl-6">
                  <span>{project.price}</span>
                </span>
              )}
            </div>

          </div>
        </div>
      </section>


      {/* 2. OVERVIEW & KEY PROJECT FACTS */}
      <section className="py-20 bg-[#101014] border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-8 text-left">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                  Architectural Concept
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] tracking-tight uppercase">
                  A Dialogue of Stone, Light and Space
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#FAF8F5]/75 font-light leading-relaxed">
                <p>{project.description}</p>
                {project.shortDescription && project.shortDescription !== project.description && (
                  <p className="text-[#FAF8F5]/60 italic">{project.shortDescription}</p>
                )}
              </div>

              {/* Highlights Bullet List */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="space-y-4 pt-6 border-t border-white/10">
                  <h3 className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold">
                    Key Development Highlights
                  </h3>
                  <ul className="space-y-3">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start space-x-3 text-xs sm:text-sm text-[#FAF8F5]/80 font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] mt-2 shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Facts Dossier Card */}
            <div className="lg:col-span-5 bg-[#15151C] border border-[#C5A880]/30 p-8 sm:p-10 space-y-6 text-left">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                  Project Dossier
                </span>
                <span className="text-[10px] uppercase font-mono text-[#FAF8F5]/40">
                  CONFIDENTIAL SPEC
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm divide-y divide-white/5">
                {project.facts?.landArea && (
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-[#FAF8F5]/50">Land Parcel</span>
                    <span className="text-[#FAF8F5] font-medium">{project.facts.landArea}</span>
                  </div>
                )}
                {project.facts?.units && (
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-[#FAF8F5]/50">Total Residences</span>
                    <span className="text-[#FAF8F5] font-medium">{project.facts.units}</span>
                  </div>
                )}
                {project.facts?.floors && (
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-[#FAF8F5]/50">Vertical Scale</span>
                    <span className="text-[#FAF8F5] font-medium">{project.facts.floors}</span>
                  </div>
                )}
                {project.facts?.builtUpArea && (
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-[#FAF8F5]/50">Residence Sizes</span>
                    <span className="text-[#FAF8F5] font-medium">{project.facts.builtUpArea}</span>
                  </div>
                )}
                {project.facts?.possession && (
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-[#FAF8F5]/50">Target Handover</span>
                    <span className="text-[#C5A880] font-medium">{project.facts.possession}</span>
                  </div>
                )}
                {project.facts?.architect && (
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-[#FAF8F5]/50">Principal Architect</span>
                    <span className="text-[#FAF8F5] font-medium">{project.facts.architect}</span>
                  </div>
                )}
                {project.facts?.rera && (
                  <div className="flex justify-between items-center py-2.5">
                    <span className="text-[#FAF8F5]/50">RERA Registration</span>
                    <span className="text-[#FAF8F5] font-mono text-xs">{project.facts.rera}</span>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => openConsultation(project)}
                  className="w-full py-3.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-[0.25em] flex items-center justify-center space-x-2"
                >
                  <span>Request Private Viewing</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 3. SIGNATURE AMENITIES SHOWCASE */}
      {project.amenities && project.amenities.length > 0 && (
        <section className="py-24 bg-[#0D0D0F]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="text-left space-y-2 mb-16 max-w-2xl">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                Curated Lifestyle
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
                Signature Amenities
              </h2>
              <p className="text-xs sm:text-sm text-[#FAF8F5]/60 font-light">
                Private hospitality infrastructure reserved exclusively for residents and their invited guests.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.amenities.map((amenity, idx) => (
                <div
                  key={idx}
                  className="bg-[#14141B] border border-white/10 hover:border-[#C5A880]/40 p-6 sm:p-8 flex items-start space-x-4 text-left transition-colors group"
                >
                  <div className="w-12 h-12 rounded bg-[#C5A880]/10 flex items-center justify-center text-[#C5A880] border border-[#C5A880]/20 shrink-0 group-hover:bg-[#C5A880] group-hover:text-[#0D0D0F] transition-colors">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-mono">
                      {amenity.category || 'Resident Facility'}
                    </span>
                    <h3 className="font-serif text-lg text-[#FAF8F5] group-hover:text-[#C5A880] transition-colors">
                      {amenity.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}


      {/* 4. IMMERSIVE GALLERY WITH FULLSCREEN LIGHTBOX */}
      {allImages.length > 0 && (
        <section className="py-24 bg-[#101014] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 pb-6 border-b border-white/10 gap-4">
              <div className="space-y-2 text-left">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                  Visual Architecture
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
                  Immersive Gallery
                </h2>
              </div>
              <span className="text-xs uppercase tracking-wider text-[#FAF8F5]/40 font-mono">
                {allImages.length} Curated Perspectives
              </span>
            </div>

            {/* Gallery Grid with Asymmetric Editorial Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allImages.map((imgUrl, idx) => (
                <div
                  key={idx}
                  onClick={() => setLightboxIndex(idx)}
                  className={`group relative overflow-hidden bg-black/40 border border-white/10 cursor-pointer ${
                    idx === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${project.name} photo ${idx + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-4 py-2 bg-black/70 backdrop-blur-md border border-white/20 text-[#FAF8F5] text-xs uppercase tracking-widest flex items-center space-x-2">
                      <Maximize2 className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>View Fullscreen</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-6 right-6 text-[#FAF8F5] hover:text-[#C5A880] p-2 transition-colors z-10"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={() => setLightboxIndex((lightboxIndex - 1 + allImages.length) % allImages.length)}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-[#FAF8F5] hover:text-[#C5A880] p-3 bg-black/50 border border-white/10 z-10"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => setLightboxIndex((lightboxIndex + 1) % allImages.length)}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-[#FAF8F5] hover:text-[#C5A880] p-3 bg-black/50 border border-white/10 z-10"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[80vh] flex flex-col items-center">
            <img
              src={allImages[lightboxIndex]}
              alt={`Gallery ${lightboxIndex + 1}`}
              className="max-h-[75vh] w-auto object-contain border border-white/10 shadow-2xl"
            />
            <span className="text-xs uppercase tracking-widest text-[#C5A880] mt-4 font-mono">
              Perspective {lightboxIndex + 1} of {allImages.length}
            </span>
          </div>
        </div>
      )}


      {/* 5. FLOOR PLANS & CONFIGURATIONS */}
      {project.floorPlans && project.floorPlans.length > 0 && (
        <section className="py-24 bg-[#0D0D0F] border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="text-left space-y-2 mb-12">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                Spatial Layouts
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
                Floor Plans & Suites
              </h2>
            </div>

            {/* Plan Selector Tabs */}
            <div className="flex flex-wrap gap-3 mb-8">
              {project.floorPlans.map((plan, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePlanIndex(idx)}
                  className={`px-5 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 border ${
                    activePlanIndex === idx
                      ? 'border-[#C5A880] bg-[#C5A880] text-[#0D0D0F] font-semibold'
                      : 'border-white/10 bg-[#15151C] text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
                  }`}
                >
                  {plan.title}
                </button>
              ))}
            </div>

            {/* Active Plan Detail */}
            {project.floorPlans[activePlanIndex] && (
              <div className="bg-[#121217] border border-white/10 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
                <div className="lg:col-span-7 aspect-[16/10] bg-black/60 border border-white/5 overflow-hidden">
                  <img
                    src={project.floorPlans[activePlanIndex].image}
                    alt={project.floorPlans[activePlanIndex].title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest text-[#C5A880] block font-mono">
                      {project.floorPlans[activePlanIndex].type}
                    </span>
                    <h3 className="font-serif text-3xl text-[#FAF8F5]">
                      {project.floorPlans[activePlanIndex].title}
                    </h3>
                    <p className="text-sm font-semibold text-[#C5A880] font-mono">
                      Super Built-Up Area: {project.floorPlans[activePlanIndex].area}
                    </p>
                  </div>

                  <p className="text-xs text-[#FAF8F5]/70 leading-relaxed font-light">
                    {project.floorPlans[activePlanIndex].specs}
                  </p>

                  <div className="pt-4">
                    <button
                      onClick={() => openConsultation(project)}
                      className="px-6 py-3 bg-[#FAF8F5] text-[#0D0D0F] hover:bg-[#C5A880] text-xs font-semibold uppercase tracking-widest inline-flex items-center space-x-2 transition-colors"
                    >
                      <span>Request Architectural Blueprints</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}


      {/* 6. LOCATION & NEIGHBORHOOD ADVANTAGE */}
      <section className="py-24 bg-[#101014] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
            
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                  Micro-Market Intelligence
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
                  Location & Seclusion
                </h2>
              </div>

              <p className="text-sm text-[#FAF8F5]/70 font-light leading-relaxed">
                Positioned in {project.location}, {project.city}, offering effortless connectivity to private aviation terminals, championship golf clubs, luxury retail boulevards, and leading diplomatic enclaves.
              </p>

              <div className="space-y-3 pt-2 text-xs divide-y divide-white/5">
                <div className="flex justify-between py-2">
                  <span className="text-[#FAF8F5]/50">International Airport Terminal</span>
                  <span className="text-[#FAF8F5] font-medium">18 - 25 Minutes</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#FAF8F5]/50">Central Business District / BKC / CyberHub</span>
                  <span className="text-[#FAF8F5] font-medium">8 - 12 Minutes</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#FAF8F5]/50">Premier Golf & Country Club</span>
                  <span className="text-[#FAF8F5] font-medium">Adjacent Direct Access</span>
                </div>
              </div>
            </div>

            {/* Map Preview Embed */}
            <div className="lg:col-span-7 aspect-[16/10] bg-[#15151C] border border-white/10 overflow-hidden relative">
              {project.mapEmbedUrl ? (
                <iframe
                  title={`${project.name} Location Map`}
                  src={project.mapEmbedUrl}
                  className="w-full h-full border-0 grayscale contrast-125 opacity-75"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
                  <MapPin className="w-8 h-8 text-[#C5A880]" />
                  <p className="text-xs uppercase tracking-widest text-[#FAF8F5]/70 font-mono">
                    {project.location}, {project.city}
                  </p>
                </div>
              )}
              <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 backdrop-blur-md border border-[#C5A880]/30 text-[#C5A880] text-[10px] uppercase tracking-widest">
                Prime Micro-Location
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* 7. BROCHURE & ON-PAGE VIP ENQUIRY */}
      <section className="py-24 bg-[#08080A] border-t border-[#C5A880]/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Brochure Request */}
            <div className="lg:col-span-5 bg-[#121217] border border-white/10 p-8 sm:p-10 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                  Architectural Dossier
                </span>
                <h3 className="font-serif text-3xl text-[#FAF8F5] uppercase">
                  Download Project Brochure
                </h3>
                <p className="text-xs text-[#FAF8F5]/60 font-light leading-relaxed">
                  Includes full technical floor plans, finish schedules, structural specifications, and RERA certifications.
                </p>
              </div>

              {brochureRequested ? (
                <div className="p-6 bg-[#C5A880]/15 border border-[#C5A880]/40 text-center space-y-2">
                  <Check className="w-6 h-6 text-[#C5A880] mx-auto" />
                  <p className="text-xs font-semibold text-[#FAF8F5] uppercase tracking-wider">
                    Dossier Sent to {brochureEmail}
                  </p>
                  <p className="text-[11px] text-[#FAF8F5]/60">
                    A digital copy has been dispatched to your email inbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBrochureSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    placeholder="Enter your official email address..."
                    value={brochureEmail}
                    onChange={(e) => setBrochureEmail(e.target.value)}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-3 text-xs text-[#FAF8F5] placeholder-white/30 focus:outline-none focus:border-[#C5A880]"
                  />
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#FAF8F5] text-[#0D0D0F] hover:bg-[#C5A880] transition-colors text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-2"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Confidential Dossier</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right: VIP Viewing Reservation */}
            <div className="lg:col-span-7 bg-[#15151C] border border-[#C5A880]/30 p-8 sm:p-10 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                  Private Engagement
                </span>
                <h3 className="font-serif text-3xl text-[#FAF8F5] uppercase">
                  Schedule a Private Viewing
                </h3>
                <p className="text-xs text-[#FAF8F5]/60 font-light leading-relaxed">
                  Experience {project.name} in person with our Senior Managing Partner.
                </p>
              </div>

              {enquirySubmitted ? (
                <div className="p-8 bg-[#C5A880]/15 border border-[#C5A880]/40 text-center space-y-3">
                  <Check className="w-8 h-8 text-[#C5A880] mx-auto" />
                  <h4 className="font-serif text-2xl text-[#FAF8F5]">Viewing Requested</h4>
                  <p className="text-xs text-[#FAF8F5]/70 max-w-sm mx-auto leading-relaxed">
                    Our VIP Advisory Partner will contact you within 2 business hours to finalize appointment schedules.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-[#FAF8F5]/60 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Your Name"
                        value={enquiryForm.name}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, name: e.target.value })}
                        className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-[#FAF8F5]/60 mb-1">Direct Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98000 00000"
                        value={enquiryForm.phone}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                        className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-[#FAF8F5]/60 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="your.email@firm.com"
                        value={enquiryForm.email}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                        className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-[#FAF8F5]/60 mb-1">Configuration Interest</label>
                      <select
                        value={enquiryForm.configuration}
                        onChange={(e) => setEnquiryForm({ ...enquiryForm, configuration: e.target.value })}
                        className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
                      >
                        {(project.configurations || ['Standard Residence', 'Penthouse']).map((cfg, idx) => (
                          <option key={idx} value={cfg} className="bg-[#1A1A22]">{cfg}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-[0.25em]"
                  >
                    Confirm Confidential Request
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
