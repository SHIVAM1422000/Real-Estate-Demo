import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ShieldCheck, Compass, Phone, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function Navbar() {
  const { company, openConsultation, adminUser } = useData();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Developments', path: '/projects' },
    { name: 'The Studio', path: '/about' },
    { name: 'Journal', path: '/journal' },
    { name: 'Advisory', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D0D0F]/90 backdrop-blur-md border-b border-[#C5A880]/15 py-4'
            : 'bg-gradient-to-b from-[#0D0D0F]/80 via-[#0D0D0F]/30 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="group flex flex-col tracking-widest text-left">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.25em] text-[#FAF8F5] uppercase group-hover:text-[#C5A880] transition-colors duration-300">
              {company.shortName || 'AURELIS'}
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.35em] text-[#C5A880] uppercase -mt-1 font-medium">
              EST. {company.foundedYear || '2006'} · DEVELOPERS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs uppercase tracking-[0.25em] transition-all duration-300 relative py-1 ${
                    isActive
                      ? 'text-[#C5A880] font-semibold'
                      : 'text-[#FAF8F5]/70 hover:text-[#FAF8F5]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C5A880] animate-in fade-in duration-300" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action & Admin Shortcut */}
          <div className="hidden lg:flex items-center space-x-5">
            {/* Quick Admin Entry Link */}
            <Link
              to="/admin"
              className="text-[11px] uppercase tracking-[0.2em] text-[#FAF8F5]/50 hover:text-[#C5A880] flex items-center space-x-1.5 transition-colors duration-200 py-1.5 px-3 rounded-full border border-white/10 hover:border-[#C5A880]/30"
              title="Enter Real Estate Developer CMS Portal"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>{adminUser ? 'CMS Studio' : 'Developer CMS'}</span>
            </Link>

            {/* VIP Book a Viewing Pill Button (Inspired by reference) */}
            <button
              onClick={() => openConsultation()}
              className="group relative inline-flex items-center space-x-2 px-5 py-2 rounded-full bg-[#FAF8F5] text-[#0D0D0F] hover:bg-[#C5A880] hover:text-[#0D0D0F] transition-all duration-300 text-xs font-semibold tracking-normal shadow-lg hover:shadow-[#C5A880]/20"
            >
              <span>Book a Viewing</span>
              <Calendar className="w-3.5 h-3.5 text-[#0D0D0F] group-hover:scale-110 transition-transform" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              onClick={() => openConsultation()}
              className="px-3.5 py-1.5 rounded-full bg-[#FAF8F5] text-[#0D0D0F] text-[11px] font-semibold flex items-center space-x-1"
            >
              <span>Book Tour</span>
              <Calendar className="w-3 h-3" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#FAF8F5] hover:text-[#C5A880] transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0D0D0F] flex flex-col justify-between p-8 pt-28 animate-in fade-in duration-300 md:hidden">
          <div className="space-y-6 text-left">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A880] block mb-2">
              Navigation Menu
            </span>
            {navLinks.map((link, idx) => (
              <Link
                key={link.name}
                to={link.path}
                className="block text-2xl font-serif text-[#FAF8F5] hover:text-[#C5A880] transition-colors duration-200 tracking-wide border-b border-white/5 pb-3"
              >
                <span className="text-xs font-sans text-[#C5A880] mr-3">0{idx + 1}</span>
                {link.name}
              </Link>
            ))}
            <Link
              to="/admin"
              className="block text-base font-serif text-[#C5A880] hover:text-[#FAF8F5] transition-colors duration-200 tracking-wide pt-2 flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin & Developer CMS Portal</span>
            </Link>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openConsultation();
              }}
              className="w-full py-3.5 bg-[#C5A880] text-[#0D0D0F] text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-2"
            >
              <span>Schedule Private Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="flex justify-between items-center text-[11px] text-[#FAF8F5]/60 pt-2">
              <span>{company.city}, India</span>
              <a href={`tel:${company.phone}`} className="hover:text-[#C5A880] flex items-center space-x-1">
                <Phone className="w-3 h-3 text-[#C5A880]" />
                <span>{company.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
