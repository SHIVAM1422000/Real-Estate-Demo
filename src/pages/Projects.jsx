import React, { useState, useMemo } from 'react';
import { Search, Filter, MapPin, Building, ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import ProjectCard from '../components/ProjectCard.jsx';

export default function Projects() {
  const { projects } = useData();
  const [unitTypeFilter, setUnitTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'featured'

  const unitTypes = [
    { label: 'All Units', val: 'ALL' },
    { label: '🌟 Upcoming', val: 'Upcoming' },
    { label: '🌿 PLOT / Land', val: 'PLOT' },
    { label: '🏢 Studio', val: 'Studio' },
    { label: '🛋️ 1 BHK', val: '1BHK' },
    { label: '🏡 2 BHK', val: '2BHK' },
    { label: '🏛️ 3 BHK', val: '3BHK' },
    { label: '🏰 4+ BHK / Villas', val: '4BHK' },
  ];

  const statuses = ['All', 'Ongoing', 'Upcoming', 'Completed'];

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      // Unit filter
      if (unitTypeFilter === 'Upcoming') {
        if (p.status !== 'Upcoming') return false;
      } else if (unitTypeFilter !== 'ALL') {
        const hasMatchingUnitType = p.unitTypes && p.unitTypes.includes(unitTypeFilter);
        const hasMatchingConfig = p.configurations && p.configurations.some(c => 
          c.toLowerCase().includes(unitTypeFilter.toLowerCase())
        );
        const hasMatchingCategory = (unitTypeFilter === 'PLOT' && (p.category === 'Plots / Land' || p.category === 'Plots'));
        if (!hasMatchingUnitType && !hasMatchingConfig && !hasMatchingCategory) {
          return false;
        }
      }

      // Status filter
      const matchStatus = statusFilter === 'All' || p.status === statusFilter;

      // Search match
      const matchSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.configurations && p.configurations.some(c => c.toLowerCase().includes(searchQuery.toLowerCase())));

      return matchStatus && matchSearch;
    });
  }, [projects, unitTypeFilter, statusFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Page Header */}
        <div className="text-left space-y-4 mb-14 pb-8 border-b border-white/10">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.35em] text-[#C5A880]">
            <Building className="w-3.5 h-3.5" />
            <span>Architectural Portfolio & Unit Inventory</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF8F5] tracking-tight uppercase">
            Selected Developments
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F5]/70 max-w-2xl font-light leading-relaxed">
            An anthology of freehold villa plots, designer studio suites, 1, 2, 3 BHK residences, and palatial sky villas across prime corridors.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#121217] border border-white/10 p-6 mb-12 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FAF8F5]/40" />
              <input
                type="text"
                placeholder="Search by project, 1BHK, 2BHK, Plot, city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1A1A22] border border-white/10 pl-10 pr-4 py-2.5 text-xs text-[#FAF8F5] placeholder-white/30 focus:outline-none focus:border-[#C5A880] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#FAF8F5]/40 hover:text-[#FAF8F5]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Layout Mode Selector */}
            <div className="flex items-center space-x-3 text-xs uppercase tracking-wider text-[#FAF8F5]/60">
              <span>View:</span>
              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 border ${
                  viewMode === 'grid'
                    ? 'border-[#C5A880] text-[#C5A880] bg-[#C5A880]/10 font-medium'
                    : 'border-white/10 hover:text-[#FAF8F5]'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('featured')}
                className={`px-3 py-1.5 border ${
                  viewMode === 'featured'
                    ? 'border-[#C5A880] text-[#C5A880] bg-[#C5A880]/10 font-medium'
                    : 'border-white/10 hover:text-[#FAF8F5]'
                }`}
              >
                Immersive
              </button>
            </div>
          </div>

          {/* Unit Type Filter Pills */}
          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-wider text-[#C5A880] font-semibold flex items-center space-x-1.5">
                <SlidersHorizontal className="w-3 h-3" />
                <span>Configuration & Typology:</span>
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {unitTypes.map((tab) => (
                <button
                  key={tab.val}
                  onClick={() => setUnitTypeFilter(tab.val)}
                  className={`px-3.5 py-1.5 text-xs uppercase tracking-wider transition-all duration-200 ${
                    unitTypeFilter === tab.val
                      ? 'bg-[#C5A880] text-[#0D0D0F] font-bold shadow-md'
                      : 'bg-[#181822] text-[#FAF8F5]/70 hover:text-white border border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-Filters: Status */}
          <div className="flex flex-wrap items-center justify-between pt-3 border-t border-white/5 gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] uppercase tracking-wider text-[#FAF8F5]/40 mr-2">Delivery Status:</span>
              {statuses.map((stat) => (
                <button
                  key={stat}
                  onClick={() => setStatusFilter(stat)}
                  className={`px-3 py-1 text-xs uppercase tracking-wider transition-colors ${
                    statusFilter === stat
                      ? 'border border-[#C5A880] text-[#C5A880] font-semibold bg-[#C5A880]/10'
                      : 'bg-white/5 text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
                  }`}
                >
                  {stat}
                </button>
              ))}
            </div>

            {(unitTypeFilter !== 'ALL' || statusFilter !== 'All' || searchQuery) && (
              <button
                onClick={() => {
                  setUnitTypeFilter('ALL');
                  setStatusFilter('All');
                  setSearchQuery('');
                }}
                className="text-[#C5A880] text-xs uppercase tracking-wider hover:underline"
              >
                Reset All Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex justify-between items-center mb-8 text-xs text-[#FAF8F5]/60 tracking-wider uppercase">
          <span>
            Showing <strong className="text-white">{filteredProjects.length}</strong> {filteredProjects.length === 1 ? 'Development' : 'Developments'}
          </span>
        </div>

        {/* Projects Listing */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-24 bg-[#121217] border border-white/10 space-y-4">
            <p className="text-lg text-[#FAF8F5]/60 font-light">
              No developments found matching your current criteria.
            </p>
            <button
              onClick={() => {
                setUnitTypeFilter('ALL');
                setStatusFilter('All');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 bg-[#C5A880] text-[#0D0D0F] text-xs uppercase tracking-widest font-semibold"
            >
              View All Developments
            </button>
          </div>
        ) : viewMode === 'featured' ? (
          <div className="space-y-12">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} layout="featured-horizontal" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} layout="grid" />
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
