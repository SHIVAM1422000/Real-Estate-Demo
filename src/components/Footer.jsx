import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function Footer() {
  const { company, projects, openConsultation } = useData();

  const featuredProjects = projects.slice(0, 4);

  return (
    <footer className="bg-[#08080A] text-[#FAF8F5] border-t border-[#C5A880]/15 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Top Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Col 1 & 2: Brand Manifesto */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-block">
              <span className="font-serif text-3xl tracking-[0.25em] text-[#FAF8F5] uppercase block">
                {company.name || 'AURELIS DEVELOPERS'}
              </span>
              <span className="text-[10px] tracking-[0.35em] text-[#C5A880] uppercase block mt-1">
                {company.tagline || 'Architecture That Outlives Generations.'}
              </span>
            </Link>

            <p className="text-sm text-[#FAF8F5]/60 leading-relaxed max-w-md font-light">
              {company.description ||
                'Pioneering generational ultra-luxury residences and landmark commercial developments across India, engineered with enduring materials and quiet architectural distinction.'}
            </p>

            <div className="pt-2 flex items-center space-x-4">
              <button
                onClick={() => openConsultation()}
                className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors duration-300 text-xs font-semibold uppercase tracking-[0.2em]"
              >
                <span>Private Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <a
                href={`https://wa.me/${company.whatsapp?.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2.5 border border-[#C5A880]/30 hover:border-[#C5A880] text-[#FAF8F5] text-xs uppercase tracking-wider transition-colors duration-200"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Col 3: Selected Developments */}
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">
              Developments
            </span>
            <ul className="space-y-2.5 text-sm">
              {featuredProjects.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/projects/${p.slug}`}
                    className="text-[#FAF8F5]/70 hover:text-[#FAF8F5] hover:translate-x-1 inline-flex items-center transition-all duration-200 group"
                  >
                    <span>{p.name}</span>
                    <ArrowUpRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity text-[#C5A880]" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/projects"
                  className="text-xs uppercase tracking-wider text-[#C5A880] hover:underline pt-1 inline-block"
                >
                  View All Projects →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: The Firm Navigation */}
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">
              The Firm
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-[#FAF8F5]/70 hover:text-[#FAF8F5] transition-colors">
                  Architectural Philosophy
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-[#FAF8F5]/70 hover:text-[#FAF8F5] transition-colors">
                  Leadership & Advisory
                </Link>
              </li>
              <li>
                <Link to="/journal" className="text-[#FAF8F5]/70 hover:text-[#FAF8F5] transition-colors">
                  The Aurelis Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#FAF8F5]/70 hover:text-[#FAF8F5] transition-colors">
                  Private Client Advisory
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-xs uppercase tracking-widest text-[#C5A880] hover:text-[#FAF8F5] transition-colors inline-flex items-center space-x-1.5 pt-2"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Developer CMS Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Head Office & Contact */}
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold block">
              Head Office
            </span>
            <div className="space-y-3 text-xs text-[#FAF8F5]/70 leading-relaxed">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                <span>{company.headOffice}</span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a href={`tel:${company.phone}`} className="hover:text-[#FAF8F5]">
                  {company.phone}
                </a>
              </div>
              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#C5A880] shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-[#FAF8F5]">
                  {company.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-start md:items-center text-[11px] text-[#FAF8F5]/40 gap-4">
          <p>
            © {new Date().getFullYear()} {company.name}. All Rights Reserved. Built for elite property developers.
          </p>
          <div className="max-w-xl text-left md:text-right">
            <p className="text-[10px] leading-relaxed">
              {company.reraDisclaimer}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
