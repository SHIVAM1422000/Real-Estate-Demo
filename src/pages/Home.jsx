import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  ArrowDown, 
  ChevronRight, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  MapPin, 
  Quote, 
  MessageSquare, 
  Phone, 
  Calendar, 
  Compass, 
  CheckCircle2, 
  Clock, 
  Waves, 
  Zap, 
  Shield, 
  Activity, 
  Film, 
  Check, 
  SlidersHorizontal 
} from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Home() {
  const { company, projects, testimonials, openConsultation, addEnquiry } = useData();

  // Unit / Configuration Filter State
  const [selectedUnitType, setSelectedUnitType] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectInterest: 'Any / General Inquiry',
    unitTypeInterest: 'Any Configuration',
    budget: '₹2 Cr - ₹5 Cr',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Active facility category tab
  const [activeFacilityTab, setActiveFacilityTab] = useState('all');

  const rawPhone = company?.whatsapp || company?.conciergePhone || '919810089200';
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

  // Filtered projects based on dropdown and pills
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      // Status filter check (e.g. Upcoming)
      if (selectedUnitType === 'Upcoming') {
        return p.status === 'Upcoming';
      }

      // Unit type check (PLOT, Studio, 1BHK, 2BHK, 3BHK, 4BHK, Villa)
      if (selectedUnitType !== 'ALL') {
        const hasMatchingUnitType = p.unitTypes && p.unitTypes.includes(selectedUnitType);
        const hasMatchingConfig = p.configurations && p.configurations.some(c => 
          c.toLowerCase().includes(selectedUnitType.toLowerCase())
        );
        const hasMatchingCategory = (selectedUnitType === 'PLOT' && (p.category === 'Plots / Land' || p.category === 'Plots'));
        if (!hasMatchingUnitType && !hasMatchingConfig && !hasMatchingCategory) {
          return false;
        }
      }

      if (statusFilter !== 'ALL' && p.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [projects, selectedUnitType, statusFilter]);

  // Featured flagship project for spotlight
  const flagshipProject = projects.find(p => p.featured) || projects[0];

  // Form submit handler to CRM
  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError('Please provide your name and phone / WhatsApp number.');
      return;
    }

    try {
      addEnquiry({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim() || 'Not Provided',
        project: `${formData.projectInterest} (${formData.unitTypeInterest})`,
        budget: formData.budget,
        message: formData.message.trim() || 'Requested price sheet, brochure and site visit.',
        source: 'Landing Page VIP Form'
      });

      setFormSubmitted(true);
    } catch (err) {
      setFormError('An error occurred. Please reach out via WhatsApp directly.');
    }
  };

  // Instant WhatsApp Send from Form
  const handleSendFormViaWhatsApp = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError('Please provide your name and phone / WhatsApp number to initiate WhatsApp chat.');
      return;
    }

    const text = `*VIP Confidential Inquiry - Aurelis Developers*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Phone/WhatsApp:* ${formData.phone}\n` +
      `*Email:* ${formData.email || 'N/A'}\n` +
      `*Project of Interest:* ${formData.projectInterest}\n` +
      `*Configuration Required:* ${formData.unitTypeInterest}\n` +
      `*Budget Range:* ${formData.budget}\n` +
      `*Message / Notes:* ${formData.message || 'Please send official price sheet, master plan, and arrange site visit.'}`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank', 'noopener,noreferrer');

    // Also store into CRM
    addEnquiry({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || 'Not Provided',
      project: `${formData.projectInterest} (${formData.unitTypeInterest})`,
      budget: formData.budget,
      message: formData.message.trim() || 'Requested WhatsApp brochure & visit',
      source: 'WhatsApp Form Trigger'
    });

    setFormSubmitted(true);
  };

  // Curated Facilities list
  const luxuryFacilities = [
    {
      id: 'f1',
      title: 'Cantilevered Glass Infinity Sky Pool',
      category: 'wellness',
      desc: 'Temperature-controlled lap pool overlooking panoramic skyline and lush green corridors.',
      icon: Waves
    },
    {
      id: 'f2',
      title: '50,000 Sq. Ft. Grand Royal Clubhouse',
      category: 'club',
      desc: 'Private cigar salon, sommelier wine vault, business telepresence suites, and ballroom.',
      icon: Building2
    },
    {
      id: 'f3',
      title: 'Private Aviation Helipad',
      category: 'infrastructure',
      desc: 'Rooftop approved helipad with direct aviation concierge for private charters.',
      icon: Compass
    },
    {
      id: 'f4',
      title: '7-Tier Biometric & AI Perimeter Security',
      category: 'security',
      desc: 'Facial recognition access, boom barrier RFID, safe panic rooms, and armed 24/7 protocols.',
      icon: Shield
    },
    {
      id: 'f5',
      title: 'Ultra-Fast EV Charging Infrastructure',
      category: 'infrastructure',
      desc: 'Dedicated high-speed 60kW DC supercharger stations in every private vehicle bay.',
      icon: Zap
    },
    {
      id: 'f6',
      title: 'Himalayan Salt Spa & Cryotherapy',
      category: 'wellness',
      desc: 'Holistic thermal hydrotherapy suites, Ayurvedic treatment chambers, and ice fountains.',
      icon: Sparkles
    },
    {
      id: 'f7',
      title: 'Acoustic Dolby Atmos Cinema',
      category: 'club',
      desc: '18-seat private cinema with motorized recliners and 4K laser projection.',
      icon: Film
    },
    {
      id: 'f8',
      title: 'Sports Arena & Golf Simulator',
      category: 'club',
      desc: 'Championship acrylic tennis courts, squash courts, and PGA-calibrated virtual golf simulator.',
      icon: Activity
    }
  ];

  const filteredFacilities = activeFacilityTab === 'all' 
    ? luxuryFacilities 
    : luxuryFacilities.filter(f => f.category === activeFacilityTab);

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] selection:bg-[#C5A880] selection:text-black">
      
      {/* 
        ========================================================================
        1. MASTER CLEAN ULTRA-PREMIUM HERO
        Featuring a bright, luminous, white modernist luxury architectural villa,
        majestic editorial typography, pure spacing, and high-conversion CTAs.
        ========================================================================
      */}
      <section className="relative min-h-[100dvh] lg:min-h-screen flex flex-col justify-between overflow-hidden bg-[#0A0A0D]">
        
        {/* Luminous White Luxury Architectural Villa Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2600&q=90"
            alt="Aurelis Luxury Modernist Architecture Villa"
            className="w-full h-full object-cover object-[center_30%] sm:object-center brightness-[0.88] contrast-[1.05]"
          />
          
          {/* Subtle balanced gradient layers ensuring pristine legibility without darkening the house */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F]/85 sm:from-[#0D0D0F]/90 via-[#0D0D0F]/40 to-transparent md:w-[62%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-[#0D0D0F]/30 to-transparent h-[25%] top-auto bottom-0" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0F]/60 via-transparent to-transparent h-[15%] top-0" />
        </div>

        {/* Top Spacer for Fixed Navigation Bar */}
        <div className="pt-28 sm:pt-32 lg:pt-36" />

        {/* Center Editorial Hero Content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 my-auto">
          <div className="max-w-2xl text-left space-y-3 sm:space-y-5">
            
            {/* RERA & Trust Badge */}
            <div className="inline-flex items-center space-x-1.5 sm:space-x-2 px-2.5 py-0.5 sm:px-4 sm:py-1.5 rounded-full border border-white/15 bg-black/50 backdrop-blur-sm">
              <span className="w-1 h-1 sm:w-2 sm:h-2 rounded-full bg-[#C5A880]" />
              <span className="text-[8px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#C5A880] font-medium">
                RERA Registered Developer · NCR & Goa
              </span>
            </div>

            {/* Refined Monumental Headline */}
            <h1 className="font-serif text-xl sm:text-4xl md:text-6xl lg:text-7xl tracking-tight text-[#FAF8F5] leading-[1.12] sm:leading-[1.05] uppercase font-bold drop-shadow-xl">
              Sculpting<br />
              <span className="text-white">Landmarks Of</span><br />
              <span className="italic font-light text-[#C5A880]">Timeless Living</span>
            </h1>

            {/* Compact Sub-headline */}
            <p className="text-[11px] sm:text-base md:text-lg text-[#FAF8F5]/75 sm:text-[#FAF8F5]/85 font-light max-w-xs sm:max-w-xl leading-relaxed drop-shadow-md">
              Developer of bespoke residential sanctuaries — including 1, 2, 3 & 4+ BHK Grand Residences, Sky Mansions, and Prime Freehold Villa Land Estates.
            </p>
          </div>
        </div>

        {/* Developer Trust & Statistics Bar at the base of the Hero */}
        <div className="relative z-10 border-t border-white/10 bg-black/80 backdrop-blur-md py-3.5 sm:py-5 mt-auto">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-left">
              
              <div className="space-y-0.5">
                <span className="text-[9px] sm:text-xs uppercase tracking-[0.18em] text-[#C5A880] font-semibold block">
                  Delivered Scale
                </span>
                <p className="font-serif text-base sm:text-2xl text-[#FAF8F5] font-bold">
                  ₹18,500+ Cr
                </p>
                <p className="text-[10px] text-[#FAF8F5]/60 hidden sm:block">Across NCR & Coast</p>
              </div>

              <div className="space-y-0.5">
                <span className="text-[9px] sm:text-xs uppercase tracking-[0.18em] text-[#C5A880] font-semibold block">
                  RERA Compliance
                </span>
                <p className="font-serif text-base sm:text-2xl text-[#FAF8F5] font-bold">
                  100% Verified
                </p>
                <p className="text-[10px] text-[#FAF8F5]/60 hidden sm:block">Clear Legal Titles</p>
              </div>

              <div className="space-y-0.5">
                <span className="text-[9px] sm:text-xs uppercase tracking-[0.18em] text-[#C5A880] font-semibold block">
                  Active Portfolio
                </span>
                <p className="font-serif text-base sm:text-2xl text-[#FAF8F5] font-bold">
                  12+ Developments
                </p>
                <p className="text-[10px] text-[#FAF8F5]/60 hidden sm:block">Residences & Land</p>
              </div>

              <div className="space-y-0.5">
                <span className="text-[9px] sm:text-xs uppercase tracking-[0.18em] text-[#C5A880] font-semibold block">
                  VIP Concierge
                </span>
                <p className="font-serif text-base sm:text-2xl text-[#FAF8F5] font-bold">
                  Direct Developer
                </p>
                <p className="text-[10px] text-[#FAF8F5]/60 hidden sm:block">Zero Brokerage</p>
              </div>

            </div>
          </div>
        </div>

      </section>


      {/* 
        ========================================================================
        2. INVENTORY & DEVELOPMENTS (Clearly presenting what's for sale: 1/2/3 BHK, Plots, Villas)
        ========================================================================
      */}
      <section id="our-projects" className="py-24 bg-[#101014] relative border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-white/10 gap-6">
            <div className="space-y-3 text-left">
              <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Active Inventory & Developments</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
                Available Residences & Land Parcels
              </h2>
              <p className="text-xs sm:text-sm text-[#FAF8F5]/70 font-light max-w-xl">
                Explore real-time unit availability, RERA certifications, blueprints, and transparent price sheets across our residential developments.
              </p>
            </div>

            {/* Dropdown Selector for Fast Selection */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <label htmlFor="unit-filter-select" className="sr-only">Filter by Configuration</label>
                <select
                  id="unit-filter-select"
                  value={selectedUnitType}
                  onChange={(e) => setSelectedUnitType(e.target.value)}
                  className="w-full sm:w-64 bg-[#181824] text-[#FAF8F5] text-xs uppercase tracking-wider px-4 py-3.5 border border-[#C5A880]/40 focus:border-[#C5A880] focus:outline-none cursor-pointer rounded-none appearance-none"
                >
                  <option value="ALL">All Configurations ({projects.length})</option>
                  <option value="Upcoming">🌟 Upcoming Launches Only</option>
                  <option value="PLOT">🌿 PLOT / Land Parcels</option>
                  <option value="Studio">🏢 Studio Suites</option>
                  <option value="1BHK">🛋️ 1 BHK Luxury Suites</option>
                  <option value="2BHK">🏡 2 BHK Premium Homes</option>
                  <option value="3BHK">🏛️ 3 BHK Grand Residences</option>
                  <option value="4BHK">🏰 4+ BHK & Sky Mansions</option>
                  <option value="Villa">🌴 Luxury Villas</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#C5A880]">
                  <ArrowDown className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick-Tap Pill Bar */}
          <div className="mb-10 flex flex-wrap items-center gap-2 sm:gap-2.5 pb-2">
            {[
              { label: 'All Developments', val: 'ALL' },
              { label: '🌟 Upcoming', val: 'Upcoming' },
              { label: '🌿 PLOT / Land', val: 'PLOT' },
              { label: '🏢 Studio', val: 'Studio' },
              { label: '🛋️ 1 BHK', val: '1BHK' },
              { label: '🏡 2 BHK', val: '2BHK' },
              { label: '🏛️ 3 BHK', val: '3BHK' },
              { label: '🏰 4 BHK / Villas', val: '4BHK' },
            ].map((tab) => (
              <button
                key={tab.val}
                onClick={() => setSelectedUnitType(tab.val)}
                className={`px-4 py-2.5 text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-1.5 ${
                  selectedUnitType === tab.val
                    ? 'bg-[#C5A880] text-[#0D0D0F] font-bold shadow-lg'
                    : 'bg-[#15151F] text-[#FAF8F5]/70 hover:text-white border border-white/10 hover:border-[#C5A880]/30'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Dynamic Results Status Bar */}
          <div className="mb-8 flex items-center justify-between text-xs text-[#FAF8F5]/60 bg-[#15151E] p-3.5 border border-white/5">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-[#C5A880]" />
              <span>
                Showing <strong className="text-white">{filteredProjects.length}</strong> developments matching{' '}
                <span className="text-[#C5A880] font-mono">
                  {selectedUnitType === 'ALL' ? 'All Units' : selectedUnitType}
                </span>
              </span>
            </div>

            {selectedUnitType !== 'ALL' && (
              <button
                onClick={() => setSelectedUnitType('ALL')}
                className="text-[#C5A880] hover:underline uppercase text-[11px] font-medium tracking-wider"
              >
                Reset Filter
              </button>
            )}
          </div>

          {/* Project Cards Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} layout="grid" />
              ))}
            </div>
          ) : (
            <div className="bg-[#15151E] border border-white/10 p-12 text-center space-y-4">
              <p className="text-lg text-[#FAF8F5]">No matching developments found for "{selectedUnitType}".</p>
              <p className="text-xs text-[#FAF8F5]/50">
                We have custom unlisted bespoke holdings in this category. Contact our private concierge for exclusive off-market options.
              </p>
              <button
                onClick={() => setSelectedUnitType('ALL')}
                className="px-6 py-2.5 bg-[#C5A880] text-black text-xs uppercase font-semibold tracking-widest"
              >
                View All Projects
              </button>
            </div>
          )}

          {/* Bottom Explore Complete Portfolio Link */}
          <div className="mt-16 text-center pt-8 border-t border-white/5">
            <Link
              to="/projects"
              className="inline-flex items-center space-x-3 px-8 py-4 border border-[#C5A880]/50 text-[#FAF8F5] hover:bg-[#C5A880] hover:text-[#0D0D0F] transition-all duration-300 text-xs font-semibold uppercase tracking-[0.25em]"
            >
              <span>Explore Master Portfolio ({projects.length} Total Projects)</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>


      {/* 
        ========================================================================
        3. FLAGSHIP IMMERSIVE PROJECT SPOTLIGHT
        ========================================================================
      */}
      {flagshipProject && (
        <section className="py-24 bg-[#08080A] relative overflow-hidden border-b border-[#C5A880]/20">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="relative bg-[#14141A] border border-[#C5A880]/30 overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
                
                {/* Left Visual */}
                <div className="lg:col-span-7 relative h-80 sm:h-96 lg:h-auto overflow-hidden">
                  <img
                    src={flagshipProject.heroImage}
                    alt={flagshipProject.name}
                    className="w-full h-full object-cover brightness-95 hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14141A] via-transparent to-black/30 lg:hidden" />
                  
                  <div className="absolute top-6 left-6 px-3.5 py-1.5 bg-black/80 backdrop-blur-md border border-[#C5A880]/50 text-[#C5A880] text-[10px] uppercase font-bold tracking-[0.25em]">
                    Flagship Signature Showcase
                  </div>
                </div>

                {/* Right Content */}
                <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between text-left space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.3em] text-[#C5A880]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{flagshipProject.location}, {flagshipProject.city}</span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] leading-tight tracking-tight uppercase">
                      {flagshipProject.name}
                    </h2>

                    <p className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-light">
                      {flagshipProject.subtitle}
                    </p>

                    <p className="text-sm text-[#FAF8F5]/75 font-light leading-relaxed line-clamp-4">
                      {flagshipProject.description}
                    </p>
                  </div>

                  {/* Facts Grid */}
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs">
                    <div>
                      <span className="text-[10px] uppercase text-[#FAF8F5]/40 block">Scale</span>
                      <span className="font-serif text-lg text-[#FAF8F5]">{flagshipProject.facts?.units || '32 Bespoke'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#FAF8F5]/40 block">Possession</span>
                      <span className="font-serif text-lg text-[#FAF8F5]">{flagshipProject.facts?.possession || '2027'}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-[#FAF8F5]/40 block">Guide Price</span>
                      <span className="font-serif text-lg text-[#C5A880]">{flagshipProject.price?.split('-')[0] || '₹12.5 Cr'}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to={`/projects/${flagshipProject.slug}`}
                      className="px-6 py-3 bg-[#FAF8F5] text-[#0D0D0F] hover:bg-[#C5A880] text-xs font-semibold uppercase tracking-[0.2em] inline-flex items-center space-x-1.5 transition-colors"
                    >
                      <span>View Monograph</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <a
                      href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hi Aurelis, please send the official PDF brochure and payment schedule for ${flagshipProject.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 bg-[#25D366]/20 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 text-xs font-semibold uppercase tracking-[0.2em] inline-flex items-center space-x-1.5 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp Brochure</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>
      )}


      {/* 
        ========================================================================
        4. FACILITIES & ARCHITECTURAL AMENITIES
        ========================================================================
      */}
      <section className="py-28 bg-[#0D0D0F] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-white/10 gap-6">
            <div className="space-y-3 text-left">
              <span className="text-xs uppercase tracking-[0.35em] text-[#C5A880] font-semibold">
                Unrivaled Sanctuary Privileges
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
                Facilities & Amenities
              </h2>
              <p className="text-xs sm:text-sm text-[#FAF8F5]/60 font-light max-w-xl">
                Every Aurelis development integrates resort-standard wellness, high-tier security, and ultra-connected infrastructure.
              </p>
            </div>

            {/* Facility Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: 'All Facilities' },
                { id: 'wellness', label: 'Wellness & Spa' },
                { id: 'club', label: 'Club & Sports' },
                { id: 'infrastructure', label: 'Aviation & Tech' },
                { id: 'security', label: 'Security & Concierge' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFacilityTab(tab.id)}
                  className={`px-3.5 py-2 text-[11px] uppercase tracking-wider transition-all duration-200 ${
                    activeFacilityTab === tab.id
                      ? 'bg-[#C5A880] text-black font-semibold'
                      : 'bg-[#15151D] text-[#FAF8F5]/70 hover:text-white border border-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Facilities Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredFacilities.map((facility) => {
              const Icon = facility.icon;
              return (
                <div
                  key={facility.id}
                  className="bg-[#121218] border border-white/10 hover:border-[#C5A880]/50 p-6 sm:p-8 space-y-4 text-left transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="w-12 h-12 rounded-sm bg-[#1A1A26] border border-white/10 group-hover:border-[#C5A880]/40 flex items-center justify-center text-[#C5A880] transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-serif text-lg text-[#FAF8F5] tracking-wide uppercase leading-snug group-hover:text-[#C5A880] transition-colors">
                    {facility.title}
                  </h3>

                  <p className="text-xs text-[#FAF8F5]/65 font-light leading-relaxed">
                    {facility.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </section>


      {/* 
        ========================================================================
        5. LOCATION & CONNECTIVITY MAP
        ========================================================================
      */}
      <section className="py-28 bg-[#101014] border-b border-white/10 relative">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="text-left space-y-3 mb-14">
            <span className="text-xs uppercase tracking-[0.35em] text-[#C5A880] font-semibold">
              Strategic Prime Geography
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
              Location & Connectivity Map
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F5]/60 font-light max-w-2xl">
              Anchored in prime micro-markets with immediate connectivity to international airports, rapid metro lines, business CBDs, and elite social infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Google Map Embed */}
            <div className="lg:col-span-7 bg-[#14141B] border border-white/10 p-2 min-h-[420px] relative overflow-hidden flex flex-col">
              <iframe
                title="Aurelis Developers Master Location Map"
                src="https://maps.google.com/maps?q=Golf+Course+Road+Gurugram&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[380px] border-0 grayscale-[50%] contrast-[1.1] invert-[90%] hue-rotate-180"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="p-3 bg-[#121217] flex items-center justify-between text-xs text-[#FAF8F5]/70 border-t border-white/10">
                <span className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>HQ Corridor: Golf Course Road & Dwarka Expressway</span>
                </span>
                <a
                  href="https://maps.google.com?q=Golf+Course+Road+Gurugram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C5A880] hover:underline uppercase text-[10px] font-semibold tracking-widest"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            {/* Right: Key Landmarks Matrix */}
            <div className="lg:col-span-5 bg-[#14141B] border border-white/10 p-6 sm:p-8 flex flex-col justify-between text-left space-y-6">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#C5A880] font-semibold block mb-4">
                  Commute & Proximity Guide
                </span>
                
                <div className="space-y-4">
                  {[
                    { place: "IGI International Airport (T3)", time: "18 Mins", icon: Compass },
                    { place: "Rapid Metro & Cyber City Hub", time: "04 Mins", icon: Clock },
                    { place: "Bespoke Golf & Country Club", time: "03 Mins", icon: Activity },
                    { place: "Top International Schools (Heritage, Pathways)", time: "08 Mins", icon: Building2 },
                    { place: "Super-Specialty Hospitals (Medanta, Fortis)", time: "12 Mins", icon: ShieldCheck },
                    { place: "Central Business District & Retail High Streets", time: "05 Mins", icon: Sparkles }
                  ].map((loc, idx) => {
                    const LocIcon = loc.icon;
                    return (
                      <div key={idx} className="flex items-center justify-between py-2.5 border-b border-white/5 text-xs">
                        <div className="flex items-center space-x-2.5 text-[#FAF8F5]/85">
                          <LocIcon className="w-4 h-4 text-[#C5A880] shrink-0" />
                          <span>{loc.place}</span>
                        </div>
                        <span className="px-2.5 py-1 bg-black/60 text-[#C5A880] font-mono text-[11px] border border-[#C5A880]/30 shrink-0">
                          {loc.time}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 bg-black/40 border border-[#C5A880]/30 space-y-2">
                <p className="text-xs text-[#FAF8F5]/80">
                  <strong className="text-[#C5A880]">Chauffeured Site Visits:</strong> Our fleet of luxury executive vehicles is available for private site inspections with senior advisory partners.
                </p>
                <button
                  onClick={() => openConsultation()}
                  className="text-xs uppercase tracking-wider text-[#C5A880] font-semibold hover:underline inline-flex items-center space-x-1"
                >
                  <span>Book Guided Site Inspection</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* 
        ========================================================================
        6. EDITORIAL TESTIMONIALS (Patrons & Investors)
        ========================================================================
      */}
      <section className="py-24 bg-[#0D0D0F] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-left space-y-2 mb-14">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
              Collector Perspectives
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
              Patrons of Our Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <div
                key={test.id}
                className="bg-[#121218] border border-white/10 hover:border-[#C5A880]/40 p-8 flex flex-col justify-between text-left space-y-6 relative transition-all"
              >
                <Quote className="w-8 h-8 text-[#C5A880]/30" />

                <p className="text-sm text-[#FAF8F5]/80 font-light italic leading-relaxed">
                  "{test.quote}"
                </p>

                <div className="flex items-center space-x-4 pt-4 border-t border-white/10">
                  <img
                    src={test.photo}
                    alt={test.name}
                    className="w-12 h-12 rounded-full object-cover border border-[#C5A880]/40"
                  />
                  <div>
                    <h4 className="font-serif text-base text-[#FAF8F5]">
                      {test.name}
                    </h4>
                    <p className="text-[11px] text-[#C5A880] tracking-wider uppercase">
                      {test.designation}
                    </p>
                    {test.location && (
                      <p className="text-[10px] text-[#FAF8F5]/40">
                        {test.location}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 
        ========================================================================
        7. VIP CONTACT & ENQUIRY FORM WITH INSTANT WHATSAPP INTEGRATION
        ========================================================================
      */}
      <section id="enquiry-form" className="py-28 bg-[#0B0B0E] relative overflow-hidden">
        
        {/* Ambient glow decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A880]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Narrative & Fast Hotline */}
            <div className="lg:col-span-5 text-left space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.35em] text-[#C5A880] font-semibold">
                  Confidential Advisory Desk
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase leading-tight">
                  Inquire For<br />
                  <span className="text-[#C5A880] italic">Pricing & Visits</span>
                </h2>
                <p className="text-sm text-[#FAF8F5]/70 font-light leading-relaxed">
                  Connect directly with our senior residential partners for pricing matrices, customized unit plans, and private walk-through allocations.
                </p>
              </div>

              {/* Direct Hotlines Card */}
              <div className="p-6 bg-[#13131B] border border-white/10 space-y-4">
                <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold block">
                  Direct Private Channels
                </span>

                <a
                  href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hello Aurelis advisory desk, I would like to schedule a private briefing.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-black border border-[#25D366]/40 transition-all text-xs font-semibold uppercase tracking-wider"
                >
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Chat via WhatsApp: {company.whatsapp || '+91 98100 89200'}</span>
                </a>

                <a
                  href={`tel:${company.phone || '+911244899000'}`}
                  className="flex items-center space-x-3 p-3 bg-white/5 hover:bg-[#C5A880] text-[#FAF8F5] hover:text-black border border-white/10 transition-all text-xs font-semibold uppercase tracking-wider"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call Executive Desk: {company.phone || '+91 124 489 9000'}</span>
                </a>

                <div className="pt-2 text-[11px] text-[#FAF8F5]/50 flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Strict Non-Disclosure & Privacy Assurance</span>
                </div>
              </div>

              <div className="text-xs text-[#FAF8F5]/50 space-y-1">
                <p className="font-semibold text-[#FAF8F5]/80">Headquarters Address:</p>
                <p>{company.headOffice || 'The Aurelis Pavilion, Golf Course Extension Road, Gurugram, India'}</p>
              </div>
            </div>


            {/* Right: The Interactive Luxury Form */}
            <div className="lg:col-span-7 bg-[#14141C] border border-[#C5A880]/40 p-8 sm:p-10 shadow-2xl text-left">
              
              {formSubmitted ? (
                <div className="py-12 text-center space-y-6 animate-in fade-in">
                  <div className="w-16 h-16 rounded-full bg-[#C5A880]/20 border border-[#C5A880] flex items-center justify-center mx-auto text-[#C5A880]">
                    <Check className="w-8 h-8" />
                  </div>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] uppercase">
                    Inquiry Received with Priority
                  </h3>

                  <p className="text-sm text-[#FAF8F5]/70 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.name}</strong>. A dedicated Senior Portfolio Director has been assigned to your request and will connect within 30 minutes.
                  </p>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(`Hello, I just submitted an inquiry for ${formData.projectInterest} on your website. My name is ${formData.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-[#25D366] text-black text-xs font-semibold uppercase tracking-wider inline-flex items-center space-x-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Continue on WhatsApp Immediately</span>
                    </a>

                    <button
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          name: '',
                          phone: '',
                          email: '',
                          projectInterest: 'Any / General Inquiry',
                          unitTypeInterest: 'Any Configuration',
                          budget: '₹2 Cr - ₹5 Cr',
                          message: ''
                        });
                      }}
                      className="px-6 py-3 border border-white/20 text-[#FAF8F5] text-xs uppercase tracking-wider hover:bg-white/5"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-6">
                  
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="font-serif text-2xl text-[#FAF8F5] uppercase tracking-wide">
                      Request Private Monograph & Price Sheet
                    </h3>
                    <p className="text-xs text-[#FAF8F5]/60 font-light mt-1">
                      Direct connection with Aurelis Developer's senior leadership.
                    </p>
                  </div>

                  {formError && (
                    <div className="p-3 bg-red-950/50 border border-red-500/50 text-red-200 text-xs">
                      {formError}
                    </div>
                  )}

                  {/* Input Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-widest text-[#FAF8F5]/80 font-semibold block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Vikramaditya Singhania"
                        className="w-full bg-[#1B1B26] border border-white/15 focus:border-[#C5A880] text-xs text-[#FAF8F5] px-4 py-3.5 focus:outline-none placeholder:text-white/25"
                      />
                    </div>

                    {/* WhatsApp / Phone */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-widest text-[#FAF8F5]/80 font-semibold block">
                        WhatsApp / Mobile No. *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full bg-[#1B1B26] border border-white/15 focus:border-[#C5A880] text-xs text-[#FAF8F5] px-4 py-3.5 focus:outline-none placeholder:text-white/25 font-mono"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-widest text-[#FAF8F5]/80 font-semibold block">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="advisory@familyoffice.com"
                        className="w-full bg-[#1B1B26] border border-white/15 focus:border-[#C5A880] text-xs text-[#FAF8F5] px-4 py-3.5 focus:outline-none placeholder:text-white/25"
                      />
                    </div>

                    {/* Unit Type Interest */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-widest text-[#FAF8F5]/80 font-semibold block">
                        Required Configuration
                      </label>
                      <select
                        value={formData.unitTypeInterest}
                        onChange={(e) => setFormData({ ...formData, unitTypeInterest: e.target.value })}
                        className="w-full bg-[#1B1B26] border border-white/15 focus:border-[#C5A880] text-xs text-[#FAF8F5] px-4 py-3.5 focus:outline-none cursor-pointer"
                      >
                        <option value="Any Configuration">Any / Open to Recommendation</option>
                        <option value="PLOT / Land Parcel">🌿 PLOT / Villa Land Parcel</option>
                        <option value="Studio Suite">🏢 Studio Designer Suite</option>
                        <option value="1 BHK Suite">🛋️ 1 BHK Luxury Suite</option>
                        <option value="2 BHK Residence">🏡 2 BHK Premium Residence</option>
                        <option value="3 BHK Grand Residence">🏛️ 3 BHK Grand Residence</option>
                        <option value="4+ BHK / Villa">🏰 4+ BHK Sky Mansion / Villa</option>
                        <option value="Upcoming Launch Pre-Booking">🌟 Upcoming Launch Pre-Booking</option>
                      </select>
                    </div>

                    {/* Project Selection */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-widest text-[#FAF8F5]/80 font-semibold block">
                        Specific Development
                      </label>
                      <select
                        value={formData.projectInterest}
                        onChange={(e) => setFormData({ ...formData, projectInterest: e.target.value })}
                        className="w-full bg-[#1B1B26] border border-white/15 focus:border-[#C5A880] text-xs text-[#FAF8F5] px-4 py-3.5 focus:outline-none cursor-pointer"
                      >
                        <option value="Any / General Inquiry">All Aurelis Developments</option>
                        {projects.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name} ({p.city}) {p.status === 'Upcoming' ? '· Upcoming' : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget Bracket */}
                    <div className="space-y-1.5">
                      <label className="text-[11px] uppercase tracking-widest text-[#FAF8F5]/80 font-semibold block">
                        Guide Budget Range
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full bg-[#1B1B26] border border-white/15 focus:border-[#C5A880] text-xs text-[#FAF8F5] px-4 py-3.5 focus:outline-none cursor-pointer"
                      >
                        <option value="₹85 Lakh - ₹2 Cr">₹85 Lakh - ₹2.0 Cr (Studio & 1 BHK)</option>
                        <option value="₹2 Cr - ₹5 Cr">₹2.0 Cr - ₹5.0 Cr (2 & 3 BHK, Plots)</option>
                        <option value="₹5 Cr - ₹15 Cr">₹5.0 Cr - ₹15.0 Cr (3 & 4 BHK Luxury)</option>
                        <option value="₹15 Cr - ₹50 Cr+">₹15.0 Cr - ₹50.0 Cr+ (Sky Villas & Estates)</option>
                      </select>
                    </div>

                  </div>

                  {/* Message Box */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] uppercase tracking-widest text-[#FAF8F5]/80 font-semibold block">
                      Specific Requirements / Questions
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. Interested in high floor 3 BHK with golf facing deck. Please share payment schedule and schedule Saturday site visit."
                      className="w-full bg-[#1B1B26] border border-white/15 focus:border-[#C5A880] text-xs text-[#FAF8F5] p-4 focus:outline-none placeholder:text-white/25 resize-none"
                    />
                  </div>

                  {/* Dual Action Buttons */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    
                    {/* Send via WhatsApp Button */}
                    <button
                      type="button"
                      onClick={handleSendFormViaWhatsApp}
                      className="flex-1 py-4 bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-2 shadow-xl"
                    >
                      <MessageSquare className="w-4 h-4 fill-current" />
                      <span>Send via WhatsApp (Instant)</span>
                    </button>

                    {/* Submit Standard Form Button */}
                    <button
                      type="submit"
                      className="flex-1 py-4 bg-[#C5A880] hover:bg-[#FAF8F5] text-[#0D0D0F] font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center space-x-2"
                    >
                      <span>Submit Confidential Inquiry</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                  </div>

                  <p className="text-[10px] text-center text-[#FAF8F5]/40">
                    By submitting, you agree to receive confidential project documentation from Aurelis Developers. No unsolicited marketing.
                  </p>

                </form>
              )}

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}
