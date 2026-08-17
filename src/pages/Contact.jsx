import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function Contact() {
  const { company, projects, addEnquiry } = useData();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectInterest: projects[0]?.name || 'General Portfolio Advisory',
    budget: '₹15 Cr - ₹35 Cr',
    source: 'Website Contact Page',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    addEnquiry({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      projectInterest: formData.projectInterest,
      budget: formData.budget,
      message: formData.message || 'General advisory request submitted via contact page.',
      source: 'Contact Page Advisory Desk'
    });

    setSubmitted(true);
  };

  const offices = [
    {
      city: 'Gurugram',
      title: 'Global Headquarters & Architectural Atelier',
      address: company.headOffice || 'The Aurelis Pavilion, Golf Course Extension Road, Sector 58, Gurugram, Haryana 122102',
      phone: company.phone || '+91 124 489 9000',
      email: 'hq@aurelisdevelopers.com'
    },
    {
      city: 'South Mumbai',
      title: 'Private Client Suite & Sea Face Lounge',
      address: 'Level 32, The Obsidian Pavilion, Worli Sea Face, Mumbai 400030',
      phone: '+91 22 6900 8800',
      email: 'mumbai@aurelisdevelopers.com'
    },
    {
      city: 'Dubai (DIFC)',
      title: 'International Family Office Liaison',
      address: 'Gate Precinct 4, Dubai International Financial Centre (DIFC), UAE',
      phone: '+971 4 390 1200',
      email: 'difc@aurelisdevelopers.com'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Page Header */}
        <div className="text-left space-y-4 mb-16 pb-8 border-b border-white/10">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.35em] text-[#C5A880]">
            <Shield className="w-3.5 h-3.5" />
            <span>Private Client Engagement</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF8F5] tracking-tight uppercase">
            Advisory & Concierge
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F5]/70 max-w-2xl font-light leading-relaxed">
            Direct, strictly confidential engagement with our Managing Partners and Senior Wealth Advisors.
          </p>
        </div>

        {/* Main Grid: Form + Direct Desks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-24">
          
          {/* Left Form */}
          <div className="lg:col-span-7 bg-[#121217] border border-[#C5A880]/30 p-8 sm:p-12 text-left space-y-8">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                Confidential Inquiry
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase">
                Initiate a Private Dialogue
              </h2>
              <p className="text-xs text-[#FAF8F5]/60 font-light leading-relaxed">
                Please provide your contact details. A designated senior advisory officer will reach out promptly.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 bg-[#C5A880]/15 border border-[#C5A880]/40 text-center space-y-4 animate-in zoom-in-95">
                <CheckCircle2 className="w-12 h-12 text-[#C5A880] mx-auto" />
                <h3 className="font-serif text-3xl text-[#FAF8F5]">Inquiry Registered</h3>
                <p className="text-sm text-[#FAF8F5]/80 max-w-md mx-auto leading-relaxed font-light">
                  Thank you, {formData.name}. Our Senior Partner for {formData.projectInterest} has received your dossier and will reach out shortly.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        projectInterest: projects[0]?.name || '',
                        budget: '₹15 Cr - ₹35 Cr',
                        source: 'Contact Page',
                        message: ''
                      });
                    }}
                    className="px-6 py-2.5 border border-white/20 hover:border-[#C5A880] text-xs uppercase tracking-widest text-[#FAF8F5]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Siddharth Singhania"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#1A1A22] border border-white/10 px-4 py-3 text-xs text-[#FAF8F5] placeholder-white/20 focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                      Telephone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98000 00000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#1A1A22] border border-white/10 px-4 py-3 text-xs text-[#FAF8F5] placeholder-white/20 focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                      Official Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="siddharth@familyoffice.in"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#1A1A22] border border-white/10 px-4 py-3 text-xs text-[#FAF8F5] placeholder-white/20 focus:outline-none focus:border-[#C5A880]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                      Portfolio / Development Interest
                    </label>
                    <select
                      value={formData.projectInterest}
                      onChange={(e) => setFormData({ ...formData, projectInterest: e.target.value })}
                      className="w-full bg-[#1A1A22] border border-white/10 px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.name} className="bg-[#1A1A22]">
                          {p.name} ({p.city})
                        </option>
                      ))}
                      <option value="General Portfolio Advisory" className="bg-[#1A1A22]">
                        General Ultra-Luxury Portfolio Advisory
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                    Estimated Investment Scale
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-3 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
                  >
                    <option value="₹10 Cr - ₹25 Cr" className="bg-[#1A1A22]">₹10 Cr - ₹25 Cr</option>
                    <option value="₹25 Cr - ₹50 Cr" className="bg-[#1A1A22]">₹25 Cr - ₹50 Cr</option>
                    <option value="₹50 Cr - ₹100 Cr" className="bg-[#1A1A22]">₹50 Cr - ₹100 Cr</option>
                    <option value="₹100 Cr+" className="bg-[#1A1A22]">₹100 Cr+ (Institutional / Strata)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
                    Confidential Requirements / Timeline
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide any specific architectural layout preferences, immediate handover timelines, or bespoke specifications..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#1A1A22] border border-white/10 px-4 py-3 text-xs text-[#FAF8F5] placeholder-white/20 focus:outline-none focus:border-[#C5A880]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!formData.name || !formData.phone) {
                        alert('Please fill your name and phone number.');
                        return;
                      }
                      const text = `*VIP Confidential Inquiry - Aurelis Advisory*\n\n` +
                        `*Name:* ${formData.name}\n` +
                        `*Phone:* ${formData.phone}\n` +
                        `*Email:* ${formData.email}\n` +
                        `*Interest:* ${formData.projectInterest}\n` +
                        `*Budget:* ${formData.budget}\n` +
                        `*Message:* ${formData.message || 'Advisory request.'}`;
                      const clean = (company.whatsapp || '919810089200').replace(/[^0-9]/g, '');
                      window.open(`https://wa.me/${clean}?text=${encodeURIComponent(text)}`, '_blank');
                      handleSubmit({ preventDefault: () => {} });
                    }}
                    className="flex-1 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-black transition-colors text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-2 shadow-lg"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Send via WhatsApp</span>
                  </button>

                  <button
                    type="submit"
                    className="flex-1 py-3.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-2"
                  >
                    <span>Submit Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Direct Concierge Channels */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="bg-[#14141C] border border-white/10 p-8 space-y-6">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold block">
                Direct Channels
              </span>

              <div className="space-y-4">
                <a
                  href={`tel:${company.phone}`}
                  className="flex items-center space-x-4 p-4 bg-white/5 hover:bg-[#C5A880]/10 border border-white/5 hover:border-[#C5A880]/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded bg-[#C5A880]/20 flex items-center justify-center text-[#C5A880]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#FAF8F5]/50 block">Telephone Hotline</span>
                    <span className="text-sm font-serif text-[#FAF8F5]">{company.phone}</span>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${company.whatsapp?.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-4 p-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded bg-[#25D366]/20 flex items-center justify-center text-[#25D366]">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#25D366] block font-semibold">WhatsApp Concierge Desk</span>
                    <span className="text-sm font-serif text-[#FAF8F5]">Encrypted Instant Messaging</span>
                  </div>
                </a>

                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center space-x-4 p-4 bg-white/5 hover:bg-[#C5A880]/10 border border-white/5 hover:border-[#C5A880]/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded bg-[#C5A880]/20 flex items-center justify-center text-[#C5A880]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#FAF8F5]/50 block">Direct Advisory Email</span>
                    <span className="text-sm font-mono text-[#FAF8F5]">{company.email}</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Non-Disclosure Assurance */}
            <div className="bg-[#121217] border border-[#C5A880]/20 p-6 space-y-2">
              <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#C5A880]">
                <Shield className="w-4 h-4" />
                <span>Strict Discretion</span>
              </div>
              <p className="text-xs text-[#FAF8F5]/60 font-light leading-relaxed">
                All client acquisitions are handled under strict bilateral non-disclosure agreements. We protect the privacy of prominent family offices and private collectors.
              </p>
            </div>
          </div>

        </div>

        {/* Global Regional Offices */}
        <div className="border-t border-white/10 pt-16 text-left">
          <div className="space-y-2 mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
              Regional Presence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase">
              Corporate Ateliers & Suites
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((off, idx) => (
              <div
                key={idx}
                className="bg-[#14141C] border border-white/10 p-8 space-y-4"
              >
                <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#C5A880] font-mono">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{off.city}</span>
                </div>

                <h3 className="font-serif text-xl text-[#FAF8F5]">
                  {off.title}
                </h3>

                <p className="text-xs text-[#FAF8F5]/60 font-light leading-relaxed">
                  {off.address}
                </p>

                <div className="pt-2 text-xs text-[#FAF8F5]/70 space-y-1 font-mono">
                  <p>{off.phone}</p>
                  <p className="text-[#C5A880]">{off.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
