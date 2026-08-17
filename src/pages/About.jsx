import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, Compass, Sparkles, Building2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function About() {
  const { company, openConsultation } = useData();

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] pt-32 pb-24">
      
      {/* 1. Header & Vision Statement */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-24">
        <div className="text-left space-y-4 max-w-4xl border-b border-white/10 pb-12">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.35em] text-[#C5A880]">
            <Compass className="w-3.5 h-3.5" />
            <span>The Firm & Lineage</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#FAF8F5] tracking-tight uppercase leading-none">
            BUILT WITH PATIENCE.<br />
            <span className="text-[#C5A880] italic">DESIGNED WITH PURPOSE.</span>
          </h1>
          <p className="text-base sm:text-xl text-[#FAF8F5]/80 font-light max-w-2xl leading-relaxed pt-2">
            Founded in {company.foundedYear || '2006'}, {company.name} was established to challenge the disposable nature of speculative real estate and return architecture to its historical dignity.
          </p>
        </div>
      </section>


      {/* 2. Architectural Philosophy Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
              The Atelier Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase">
              Monolithic Materials, Pure Light & Acoustic Stillness
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#FAF8F5]/70 font-light leading-relaxed">
              <p>
                We believe that a truly magnificent home cannot be manufactured on an assembly line. It requires geological time, patient craftsmen, and an obsession with how morning shadows fall across hand-chiseled stone walls.
              </p>
              <p>
                From structural post-tensioned floor slabs engineered for zero vibrational transfer, to triple-glazed German acoustic curtain wall envelopes, our residences represent the zenith of structural science and poetic spatial proportion.
              </p>
            </div>

            <div className="pt-4 flex items-center space-x-6 text-xs text-[#FAF8F5]/80 uppercase tracking-widest font-mono">
              <div>
                <span className="text-[#C5A880] block text-xl font-serif">100+ Yrs</span>
                <span>Structural Lifespan</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div>
                <span className="text-[#C5A880] block text-xl font-serif">44 dB</span>
                <span>Acoustic Isolation</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div>
                <span className="text-[#C5A880] block text-xl font-serif">LEED</span>
                <span>Platinum Mandate</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] bg-black/40 border border-[#C5A880]/30 overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
              alt="Architectural Materiality"
              className="w-full h-full object-cover brightness-90"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-md p-4 border border-white/10 text-left">
              <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block">Materiality</span>
              <p className="text-xs text-[#FAF8F5] font-light">
                Hand-quarried Italian Travertine and thermally insulated acoustic bronze facades.
              </p>
            </div>
          </div>

        </div>
      </section>


      {/* 3. Leadership & Senior Partners */}
      {company.leadership && company.leadership.length > 0 && (
        <section className="bg-[#101014] py-24 border-y border-white/5 mb-28">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="text-left space-y-2 mb-16 max-w-xl">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
                Executive Governance
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
                Leadership & Vision
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {company.leadership.map((leader) => (
                <div
                  key={leader.id}
                  className="bg-[#14141C] border border-white/10 p-8 text-left space-y-6 group hover:border-[#C5A880]/40 transition-colors"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-black/40 border border-white/5">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                    />
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl text-[#FAF8F5] group-hover:text-[#C5A880] transition-colors">
                      {leader.name}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-[#C5A880] font-mono">
                      {leader.role}
                    </p>
                  </div>

                  <p className="text-xs text-[#FAF8F5]/70 font-light leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}


      {/* 4. Honors & Awards */}
      {company.awards && company.awards.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-28">
          <div className="text-left space-y-2 mb-12">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
              Institutional Recognition
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] tracking-tight uppercase">
              Honors & Accolades
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {company.awards.map((award, idx) => (
              <div
                key={idx}
                className="bg-[#121217] border border-white/10 p-8 text-left space-y-3"
              >
                <div className="flex items-center justify-between">
                  <Award className="w-6 h-6 text-[#C5A880]" />
                  <span className="text-xs font-mono text-[#C5A880]">{award.year}</span>
                </div>
                <h4 className="font-serif text-xl text-[#FAF8F5]">
                  {award.title}
                </h4>
                <p className="text-xs text-[#FAF8F5]/60 font-light">
                  {award.body}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}


      {/* 5. Advisory Consultation CTA */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
        <div className="bg-[#15151C] border border-[#C5A880]/30 p-12 sm:p-16 space-y-6">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">
            Collaborate With Us
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FAF8F5] uppercase">
            Acquire or Commission a Landmark
          </h2>
          <p className="text-sm text-[#FAF8F5]/70 max-w-xl mx-auto font-light leading-relaxed">
            Our Senior Advisory Desk welcomes discreet inquiries from private family offices, sovereign funds, and discerning homeowners.
          </p>
          <div className="pt-2">
            <button
              onClick={() => openConsultation()}
              className="px-8 py-4 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.25em] inline-flex items-center space-x-2 transition-colors"
            >
              <span>Schedule Private Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
