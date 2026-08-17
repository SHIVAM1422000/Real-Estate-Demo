import React, { useState } from 'react';
import { 
  MessageSquare, Phone, Mail, Search, CheckCircle, Clock, 
  Trash2, ExternalLink, Filter, UserCheck, Edit3
} from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminEnquiries() {
  const { enquiries, updateEnquiryStatus, updateEnquiryNotes, deleteEnquiry } = useData();

  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [editingNotesId, setEditingNotesId] = useState(null);
  const [tempNotes, setTempNotes] = useState('');

  const filteredEnquiries = enquiries.filter(enq => {
    const matchStatus = statusFilter === 'All' || enq.status === statusFilter;
    const matchSearch = !search || 
      enq.name.toLowerCase().includes(search.toLowerCase()) || 
      enq.phone.includes(search) || 
      enq.email.toLowerCase().includes(search.toLowerCase()) ||
      (enq.projectInterest && enq.projectInterest.toLowerCase().includes(search.toLowerCase()));
    return matchStatus && matchSearch;
  });

  const handleSaveNotes = (id) => {
    updateEnquiryNotes(id, tempNotes);
    setEditingNotesId(null);
  };

  const statusBadgeStyles = {
    New: 'bg-[#C5A880]/20 text-[#C5A880] border-[#C5A880]/30',
    Contacted: 'bg-blue-950/40 text-blue-300 border-blue-500/30',
    Qualified: 'bg-emerald-950/40 text-emerald-300 border-emerald-500/30',
    Closed: 'bg-zinc-800 text-zinc-400 border-zinc-700'
  };

  return (
    <div className="space-y-8 text-left">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-mono">
            Investor Pipeline & CRM
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase tracking-tight">
            VIP Advisory Inquiries ({enquiries.length})
          </h1>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-[#121217] border border-white/10 p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FAF8F5]/40" />
          <input
            type="text"
            placeholder="Search by patron name, phone, development..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#1A1A22] border border-white/10 pl-10 pr-4 py-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          <span className="text-xs uppercase tracking-wider text-[#FAF8F5]/40 mr-1">Status:</span>
          {['All', 'New', 'Contacted', 'Qualified', 'Closed'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 text-xs uppercase tracking-wider transition-colors ${
                statusFilter === st
                  ? 'bg-[#C5A880] text-[#0D0D0F] font-semibold'
                  : 'bg-white/5 text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Inquiries List */}
      <div className="space-y-4">
        {filteredEnquiries.length === 0 ? (
          <div className="bg-[#121217] border border-white/10 p-12 text-center text-[#FAF8F5]/50 text-xs">
            No inquiries match the active filter criteria.
          </div>
        ) : (
          filteredEnquiries.map((enq) => {
            const cleanPhone = enq.phone.replace(/[^0-9]/g, '');

            return (
              <div
                key={enq.id}
                className="bg-[#121217] border border-white/10 p-6 space-y-4 hover:border-[#C5A880]/30 transition-colors"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-serif text-xl text-[#FAF8F5]">
                        {enq.name}
                      </h3>
                      <span className={`text-[10px] px-2.5 py-0.5 border uppercase tracking-wider font-mono ${statusBadgeStyles[enq.status] || statusBadgeStyles.New}`}>
                        {enq.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#C5A880] font-mono">
                      Interest: <strong>{enq.projectInterest}</strong> {enq.budget ? `· ${enq.budget}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-[#FAF8F5]/50 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{enq.timestamp ? new Date(enq.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Recent'}</span>
                  </div>
                </div>

                {/* Contact & Message Details */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  
                  {/* Left: Message & Channel Links */}
                  <div className="md:col-span-7 space-y-3">
                    <div className="p-3 bg-[#181820] border border-white/5 text-xs text-[#FAF8F5]/80 italic">
                      "{enq.message}"
                    </div>

                    <div className="flex flex-wrap gap-3 text-xs">
                      <a
                        href={`tel:${enq.phone}`}
                        className="px-3 py-1.5 bg-white/5 hover:bg-[#C5A880]/20 border border-white/10 text-[#FAF8F5] flex items-center space-x-1.5 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
                        <span>{enq.phone}</span>
                      </a>

                      <a
                        href={`mailto:${enq.email}`}
                        className="px-3 py-1.5 bg-white/5 hover:bg-[#C5A880]/20 border border-white/10 text-[#FAF8F5] flex items-center space-x-1.5 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#C5A880]" />
                        <span>{enq.email}</span>
                      </a>

                      <a
                        href={`https://wa.me/${cleanPhone}?text=Dear%20${encodeURIComponent(enq.name)},%20thank%20you%20for%20your%20inquiry%20regarding%20${encodeURIComponent(enq.projectInterest)}.`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-[#25D366]/15 hover:bg-[#25D366]/30 border border-[#25D366]/40 text-[#25D366] flex items-center space-x-1.5 transition-colors font-medium"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Direct WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  {/* Right: Status Pipeline & Internal Notes */}
                  <div className="md:col-span-5 space-y-3 bg-[#16161E] p-4 border border-white/5">
                    
                    {/* Status Changer */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-[#FAF8F5]/50 mb-1.5 font-mono">
                        Pipeline Status
                      </label>
                      <div className="grid grid-cols-4 gap-1">
                        {['New', 'Contacted', 'Qualified', 'Closed'].map((s) => (
                          <button
                            key={s}
                            onClick={() => updateEnquiryStatus(enq.id, s)}
                            className={`py-1 text-[10px] uppercase tracking-wider border transition-colors ${
                              enq.status === s
                                ? 'bg-[#C5A880] text-[#0D0D0F] border-[#C5A880] font-bold'
                                : 'bg-[#1A1A22] text-[#FAF8F5]/60 border-white/10 hover:text-[#FAF8F5]'
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Internal Notes */}
                    <div>
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-[#FAF8F5]/50 mb-1 font-mono">
                        <span>Internal Partner Notes</span>
                        {editingNotesId !== enq.id && (
                          <button
                            onClick={() => {
                              setEditingNotesId(enq.id);
                              setTempNotes(enq.notes || '');
                            }}
                            className="text-[#C5A880] hover:underline flex items-center space-x-1"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>Edit Note</span>
                          </button>
                        )}
                      </div>

                      {editingNotesId === enq.id ? (
                        <div className="space-y-2">
                          <textarea
                            rows={2}
                            value={tempNotes}
                            onChange={(e) => setTempNotes(e.target.value)}
                            placeholder="Add confidential notes on client preference, budget verification..."
                            className="w-full bg-[#1A1A22] border border-white/10 p-2 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
                          />
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => setEditingNotesId(null)}
                              className="px-2 py-1 text-[10px] uppercase text-[#FAF8F5]/60 hover:text-[#FAF8F5]"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSaveNotes(enq.id)}
                              className="px-3 py-1 bg-[#C5A880] text-[#0D0D0F] text-[10px] uppercase font-semibold"
                            >
                              Save Note
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-[#FAF8F5]/70 font-light italic">
                          {enq.notes || 'No internal notes added yet.'}
                        </p>
                      )}
                    </div>

                    {/* Delete Lead */}
                    <div className="pt-2 border-t border-white/5 flex justify-end">
                      <button
                        onClick={() => {
                          if (window.confirm(`Delete inquiry from ${enq.name}?`)) {
                            deleteEnquiry(enq.id);
                          }
                        }}
                        className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center space-x-1"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete Lead</span>
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
