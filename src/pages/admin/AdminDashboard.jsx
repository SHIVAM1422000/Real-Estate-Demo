import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, Users, MessageSquare, Eye, ArrowUpRight, PlusCircle, 
  Settings, BookOpen, Clock, ShieldCheck, CheckCircle2, AlertCircle, Phone, Mail
} from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminDashboard() {
  const { projects, enquiries, views, company, journal, updateEnquiryStatus } = useData();

  const totalProjects = projects.length;
  const ongoingProjects = projects.filter(p => p.status === 'Ongoing').length;
  const upcomingProjects = projects.filter(p => p.status === 'Upcoming').length;
  const completedProjects = projects.filter(p => p.status === 'Completed').length;
  const newEnquiriesCount = enquiries.filter(e => e.status === 'New').length;

  const recentEnquiries = enquiries.slice(0, 4);
  const recentProjects = projects.slice(0, 4);

  return (
    <div className="space-y-10 text-left">
      
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-mono">
            Executive Command Suite
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase tracking-tight">
            Developer Portfolio Overview
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/admin/projects/new"
            className="px-4 py-2.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-wider flex items-center space-x-2 shadow-lg"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Development</span>
          </Link>

          <Link
            to="/"
            target="_blank"
            className="px-4 py-2.5 border border-white/20 hover:border-[#C5A880] text-xs uppercase tracking-wider text-[#FAF8F5] transition-colors flex items-center space-x-1.5"
          >
            <span>Live Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1: Total Projects */}
        <div className="bg-[#121217] border border-white/10 p-6 space-y-2 relative overflow-hidden">
          <div className="flex justify-between items-center text-[#FAF8F5]/50">
            <span className="text-[11px] uppercase tracking-wider">Total Developments</span>
            <Building2 className="w-4 h-4 text-[#C5A880]" />
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-[#FAF8F5]">
            {totalProjects}
          </div>
          <div className="text-[11px] text-[#FAF8F5]/60 flex items-center space-x-2 pt-1 font-mono">
            <span className="text-[#C5A880]">{ongoingProjects} Active</span>
            <span>·</span>
            <span>{upcomingProjects} Upcoming</span>
          </div>
        </div>

        {/* Metric 2: VIP Enquiries */}
        <div className="bg-[#121217] border border-white/10 p-6 space-y-2 relative overflow-hidden">
          <div className="flex justify-between items-center text-[#FAF8F5]/50">
            <span className="text-[11px] uppercase tracking-wider">VIP Inquiries</span>
            <MessageSquare className="w-4 h-4 text-[#C5A880]" />
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-[#FAF8F5]">
            {enquiries.length}
          </div>
          <div className="text-[11px] text-[#FAF8F5]/60 flex items-center space-x-2 pt-1">
            {newEnquiriesCount > 0 ? (
              <span className="text-[#C5A880] font-semibold">{newEnquiriesCount} Pending Action</span>
            ) : (
              <span className="text-emerald-400">All leads actioned</span>
            )}
          </div>
        </div>

        {/* Metric 3: Portfolio Value */}
        <div className="bg-[#121217] border border-white/10 p-6 space-y-2 relative overflow-hidden">
          <div className="flex justify-between items-center text-[#FAF8F5]/50">
            <span className="text-[11px] uppercase tracking-wider">Asset Scale</span>
            <ShieldCheck className="w-4 h-4 text-[#C5A880]" />
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] truncate">
            {company.stats?.find(s => s.id === 'stat-4')?.value || '₹8,000 Cr+'}
          </div>
          <div className="text-[11px] text-[#FAF8F5]/60 pt-1 font-light">
            4.2M+ Delivered Sq. Ft.
          </div>
        </div>

        {/* Metric 4: Website Views */}
        <div className="bg-[#121217] border border-white/10 p-6 space-y-2 relative overflow-hidden">
          <div className="flex justify-between items-center text-[#FAF8F5]/50">
            <span className="text-[11px] uppercase tracking-wider">Investor Impressions</span>
            <Eye className="w-4 h-4 text-[#C5A880]" />
          </div>
          <div className="font-serif text-3xl sm:text-4xl text-[#FAF8F5]">
            {views.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-400 pt-1 font-mono">
            +18.4% this quarter
          </div>
        </div>

      </div>

      {/* Quick Actions Bar */}
      <div className="bg-[#14141B] border border-white/10 p-6 space-y-4">
        <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">
          Quick Management Shortcuts
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Link
            to="/admin/projects/new"
            className="p-4 bg-white/5 hover:bg-[#C5A880]/15 border border-white/5 hover:border-[#C5A880]/40 transition-colors block text-left"
          >
            <PlusCircle className="w-5 h-5 text-[#C5A880] mb-2" />
            <span className="text-xs font-semibold text-[#FAF8F5] uppercase block">Add Development</span>
            <span className="text-[10px] text-[#FAF8F5]/50">Create new project page</span>
          </Link>

          <Link
            to="/admin/company"
            className="p-4 bg-white/5 hover:bg-[#C5A880]/15 border border-white/5 hover:border-[#C5A880]/40 transition-colors block text-left"
          >
            <Settings className="w-5 h-5 text-[#C5A880] mb-2" />
            <span className="text-xs font-semibold text-[#FAF8F5] uppercase block">Brand & Contacts</span>
            <span className="text-[10px] text-[#FAF8F5]/50">Update company identity</span>
          </Link>

          <Link
            to="/admin/testimonials"
            className="p-4 bg-white/5 hover:bg-[#C5A880]/15 border border-white/5 hover:border-[#C5A880]/40 transition-colors block text-left"
          >
            <Users className="w-5 h-5 text-[#C5A880] mb-2" />
            <span className="text-xs font-semibold text-[#FAF8F5] uppercase block">Testimonials</span>
            <span className="text-[10px] text-[#FAF8F5]/50">Manage patron quotes</span>
          </Link>

          <Link
            to="/admin/journal"
            className="p-4 bg-white/5 hover:bg-[#C5A880]/15 border border-white/5 hover:border-[#C5A880]/40 transition-colors block text-left"
          >
            <BookOpen className="w-5 h-5 text-[#C5A880] mb-2" />
            <span className="text-xs font-semibold text-[#FAF8F5] uppercase block">The Journal</span>
            <span className="text-[10px] text-[#FAF8F5]/50">Publish architectural essays</span>
          </Link>
        </div>
      </div>

      {/* 2-Column Split: Recent Leads + Developments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Recent VIP Inquiries */}
        <div className="lg:col-span-7 bg-[#121217] border border-white/10 p-6 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#C5A880] font-semibold block">
                Lead Intelligence CRM
              </span>
              <h3 className="font-serif text-2xl text-[#FAF8F5]">
                Recent VIP Inquiries
              </h3>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-xs text-[#C5A880] hover:underline uppercase tracking-wider"
            >
              View All ({enquiries.length}) →
            </Link>
          </div>

          <div className="space-y-4">
            {recentEnquiries.map((enq) => {
              const statusBadgeStyles = {
                New: 'bg-[#C5A880]/20 text-[#C5A880] border-[#C5A880]/30',
                Contacted: 'bg-blue-950/40 text-blue-300 border-blue-500/30',
                Qualified: 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30',
                Closed: 'bg-zinc-800 text-zinc-400 border-zinc-700'
              };

              return (
                <div
                  key={enq.id}
                  className="p-4 bg-[#181820] border border-white/5 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold text-sm text-[#FAF8F5] block">
                        {enq.name}
                      </span>
                      <span className="text-xs text-[#C5A880] font-mono">
                        Interest: {enq.projectInterest} {enq.budget ? `· ${enq.budget}` : ''}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className={`text-[10px] px-2.5 py-0.5 border uppercase tracking-wider font-mono ${statusBadgeStyles[enq.status] || statusBadgeStyles.New}`}>
                        {enq.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#FAF8F5]/70 italic line-clamp-2">
                    "{enq.message}"
                  </p>

                  <div className="flex flex-wrap items-center justify-between pt-2 border-t border-white/5 text-[11px] text-[#FAF8F5]/50 gap-2">
                    <div className="flex items-center space-x-3">
                      <a href={`tel:${enq.phone}`} className="hover:text-[#C5A880] flex items-center space-x-1">
                        <Phone className="w-3 h-3" />
                        <span>{enq.phone}</span>
                      </a>
                      <a href={`mailto:${enq.email}`} className="hover:text-[#C5A880] flex items-center space-x-1">
                        <Mail className="w-3 h-3" />
                        <span>{enq.email}</span>
                      </a>
                    </div>

                    {/* Quick Status Buttons */}
                    <div className="flex items-center space-x-1">
                      {enq.status === 'New' && (
                        <button
                          onClick={() => updateEnquiryStatus(enq.id, 'Contacted')}
                          className="px-2 py-1 bg-white/5 hover:bg-blue-600/20 text-[10px] text-blue-300 border border-blue-500/20 uppercase"
                        >
                          Mark Contacted
                        </button>
                      )}
                      {enq.status !== 'Qualified' && (
                        <button
                          onClick={() => updateEnquiryStatus(enq.id, 'Qualified')}
                          className="px-2 py-1 bg-white/5 hover:bg-emerald-600/20 text-[10px] text-emerald-300 border border-emerald-500/20 uppercase"
                        >
                          Qualify
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Developments List */}
        <div className="lg:col-span-5 bg-[#121217] border border-white/10 p-6 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#C5A880] font-semibold block">
                Portfolio Assets
              </span>
              <h3 className="font-serif text-2xl text-[#FAF8F5]">
                Developments
              </h3>
            </div>
            <Link
              to="/admin/projects"
              className="text-xs text-[#C5A880] hover:underline uppercase tracking-wider"
            >
              Manage All →
            </Link>
          </div>

          <div className="space-y-4">
            {recentProjects.map((p) => (
              <div
                key={p.id}
                className="flex items-center space-x-4 p-3 bg-[#181820] border border-white/5 hover:border-[#C5A880]/30 transition-colors"
              >
                <img
                  src={p.heroImage}
                  alt={p.name}
                  className="w-16 h-16 object-cover border border-white/10 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-serif text-base text-[#FAF8F5] truncate">
                      {p.name}
                    </h4>
                    {p.featured && (
                      <span className="text-[9px] bg-[#C5A880]/20 text-[#C5A880] px-1.5 py-0.2 border border-[#C5A880]/30 uppercase font-mono">
                        Featured
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#FAF8F5]/60 truncate">
                    {p.city} · {p.category} · {p.status}
                  </p>
                  <p className="text-[11px] text-[#C5A880] font-mono">
                    {p.price || 'Price on request'}
                  </p>
                </div>
                <Link
                  to={`/admin/projects/edit/${p.id}`}
                  className="px-3 py-1.5 border border-white/20 hover:border-[#C5A880] text-xs text-[#FAF8F5] uppercase tracking-wider shrink-0"
                >
                  Edit
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
