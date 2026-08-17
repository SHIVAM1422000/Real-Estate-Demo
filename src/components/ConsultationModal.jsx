import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, ArrowRight, Shield, MessageSquare, Phone, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function ConsultationModal() {
  const { isConsultationOpen, closeConsultation, selectedProjectForConsultation, projects, addEnquiry, company } = useData();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectInterest: '',
    budget: '₹15 Cr - ₹35 Cr',
    preferredMode: 'Private Site Walkthrough',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState('');

  useEffect(() => {
    if (selectedProjectForConsultation) {
      setFormData(prev => ({
        ...prev,
        projectInterest: selectedProjectForConsultation.name
      }));
    } else if (projects.length > 0) {
      setFormData(prev => ({
        ...prev,
        projectInterest: projects[0].name
      }));
    }
  }, [selectedProjectForConsultation, projects]);

  if (!isConsultationOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email) return;

    const newLead = addEnquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      projectInterest: formData.projectInterest || 'Portfolio Advisory',
      budget: formData.budget,
      message: formData.message || `Client requested ${formData.preferredMode}.`,
      source: selectedProjectForConsultation ? `Project Page (${selectedProjectForConsultation.name})` : 'VIP Modal',
      notes: `Preferred Meeting Type: ${formData.preferredMode}`
    });

    setSubmittedId(newLead.id);
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectInterest: projects[0]?.name || '',
      budget: '₹15 Cr - ₹35 Cr',
      preferredMode: 'Private Site Walkthrough',
      message: ''
    });
    closeConsultation();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-[#08080A]/85 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#121216] border border-[#C5A880]/30 shadow-2xl p-6 sm:p-10 my-8">
        
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 text-[#FAF8F5]/60 hover:text-[#C5A880] p-1.5 transition-colors focus:outline-none"
          aria-label="Close modal"
        >
          <X className="w-6 h-6" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-6 animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#C5A880]/15 flex items-center justify-center text-[#C5A880] border border-[#C5A880]/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880]">
                Private Consultation Request Received
              </span>
              <h3 className="font-serif text-3xl text-[#FAF8F5]">
                Thank you, {formData.name}
              </h3>
              <p className="text-sm text-[#FAF8F5]/70 max-w-md mx-auto leading-relaxed">
                Your private dossier has been dispatched to our Senior Managing Partner. Our VIP Advisory Desk will reach out to you within 2 hours.
              </p>
              <p className="text-xs text-[#C5A880] font-mono pt-1">
                Advisory Reference: {submittedId}
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/${company.whatsapp?.replace(/[^0-9]/g, '')}?text=Hello%20Aurelis%20Advisory,%20I%20just%20submitted%20consultation%20request%20${submittedId}%20for%20${encodeURIComponent(formData.projectInterest)}.`}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3 bg-[#25D366] text-[#0D0D0F] font-semibold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-[#1EBE5D] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Instant WhatsApp Concierge</span>
              </a>

              <button
                onClick={handleResetAndClose}
                className="w-full sm:w-auto px-6 py-3 border border-white/20 hover:border-[#C5A880] text-[#FAF8F5] text-xs uppercase tracking-wider transition-colors"
              >
                Return to Experience
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="space-y-2 mb-8 text-left">
              <div className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.35em] text-[#C5A880]">
                <Shield className="w-3.5 h-3.5" />
                <span>Confidential Wealth Advisory</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] tracking-wide">
                Schedule a Private Consultation
              </h2>
              <p className="text-xs text-[#FAF8F5]/60 leading-relaxed font-light">
                Direct engagement with our Senior Advisory Partners. Strict non-disclosure discretion maintained.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1.5 font-medium">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikramaditya Oberoi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-sm text-[#FAF8F5] placeholder-white/20 focus:outline-none focus:border-[#C5A880] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1.5 font-medium">
                    Direct Telephone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98200 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-sm text-[#FAF8F5] placeholder-white/20 focus:outline-none focus:border-[#C5A880] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1.5 font-medium">
                    Official / Personal Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="v.oberoi@familyoffice.in"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-sm text-[#FAF8F5] placeholder-white/20 focus:outline-none focus:border-[#C5A880] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1.5 font-medium">
                    Development of Interest
                  </label>
                  <select
                    value={formData.projectInterest}
                    onChange={(e) => setFormData({ ...formData, projectInterest: e.target.value })}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A880] transition-colors"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.name} className="bg-[#1A1A22] text-[#FAF8F5]">
                        {p.name} ({p.city})
                      </option>
                    ))}
                    <option value="General Portfolio Advisory" className="bg-[#1A1A22] text-[#FAF8F5]">
                      General Ultra-Luxury Portfolio Advisory
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1.5 font-medium">
                    Estimated Investment Allocation
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A880] transition-colors"
                  >
                    <option value="₹10 Cr - ₹20 Cr" className="bg-[#1A1A22]">₹10 Cr - ₹20 Cr</option>
                    <option value="₹20 Cr - ₹40 Cr" className="bg-[#1A1A22]">₹20 Cr - ₹40 Cr</option>
                    <option value="₹40 Cr - ₹80 Cr" className="bg-[#1A1A22]">₹40 Cr - ₹80 Cr</option>
                    <option value="₹80 Cr+" className="bg-[#1A1A22]">₹80 Cr+ (Ultra-Bespoke)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1.5 font-medium">
                    Preferred Engagement Format
                  </label>
                  <select
                    value={formData.preferredMode}
                    onChange={(e) => setFormData({ ...formData, preferredMode: e.target.value })}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-sm text-[#FAF8F5] focus:outline-none focus:border-[#C5A880] transition-colors"
                  >
                    <option value="Private Site Walkthrough" className="bg-[#1A1A22]">Private Site Walkthrough</option>
                    <option value="In-Person at Head Office" className="bg-[#1A1A22]">In-Person at Head Office</option>
                    <option value="Encrypted Video Conference" className="bg-[#1A1A22]">Encrypted Video Conference</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1.5 font-medium">
                  Specific Architectural Requirements / Timeline
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Interested in duplex penthouses with private elevator and minimum 5 ensuite bedrooms."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#1A1A22] border border-white/10 px-4 py-2.5 text-sm text-[#FAF8F5] placeholder-white/20 focus:outline-none focus:border-[#C5A880] transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors duration-300 text-xs font-semibold uppercase tracking-[0.25em] flex items-center justify-center space-x-2"
                >
                  <span>Request Private Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[10px] text-center text-[#FAF8F5]/40 pt-1">
                Your contact details are strictly guarded under bilateral client non-disclosure protocols.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
