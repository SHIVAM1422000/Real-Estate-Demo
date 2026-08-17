import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Calendar, Clock, User, Share2, BookOpen } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function JournalDetail() {
  const { slug } = useParams();
  const { getArticleBySlug, journal, openConsultation } = useData();

  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] flex flex-col items-center justify-center p-6 text-center space-y-6">
        <h1 className="font-serif text-4xl text-[#FAF8F5]">Monograph Not Found</h1>
        <p className="text-sm text-[#FAF8F5]/60 max-w-md">
          The requested essay could not be located in our publication archives.
        </p>
        <Link
          to="/journal"
          className="px-6 py-3 bg-[#C5A880] text-[#0D0D0F] text-xs uppercase tracking-widest font-semibold"
        >
          Return to Journal
        </Link>
      </div>
    );
  }

  const relatedArticles = journal.filter(j => j.id !== article.id && j.published).slice(0, 2);

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Back Link */}
        <div className="mb-8 text-left">
          <Link
            to="/journal"
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#FAF8F5]/70 hover:text-[#C5A880] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>The Aurelis Journal</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="space-y-6 text-left mb-12">
          <div className="flex items-center space-x-3 text-xs uppercase tracking-widest text-[#C5A880]">
            <span>{article.category}</span>
            <span>·</span>
            <span className="text-[#FAF8F5]/50">{article.date}</span>
            <span>·</span>
            <span className="text-[#FAF8F5]/50">{article.readTime}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#FAF8F5] leading-tight tracking-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#FAF8F5]/75 font-light leading-relaxed italic border-l-2 border-[#C5A880] pl-6 py-1">
            "{article.excerpt}"
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-[#FAF8F5]/60">
            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-[#C5A880]" />
              <span>By <strong className="text-[#FAF8F5] font-medium">{article.author}</strong></span>
            </div>

            <button
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Monograph link copied to clipboard.');
                }
              }}
              className="inline-flex items-center space-x-1.5 text-xs text-[#C5A880] hover:underline uppercase tracking-wider"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Essay</span>
            </button>
          </div>
        </header>

        {/* Main Cover Image */}
        <div className="aspect-[16/9] bg-black/40 border border-white/10 overflow-hidden mb-12">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body Content */}
        <article className="prose prose-invert max-w-none text-left space-y-6 text-sm sm:text-base text-[#FAF8F5]/80 font-light leading-relaxed">
          {article.content ? (
            article.content.split('\n\n').map((para, idx) => {
              if (para.startsWith('### ')) {
                return (
                  <h3 key={idx} className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] pt-6 uppercase tracking-wide">
                    {para.replace('### ', '')}
                  </h3>
                );
              }
              return (
                <p key={idx} className="leading-relaxed">
                  {para}
                </p>
              );
            })
          ) : (
            <p>Monograph content forthcoming.</p>
          )}
        </article>

        {/* Advisory Box at Footer of Article */}
        <div className="mt-16 bg-[#121217] border border-[#C5A880]/30 p-8 sm:p-10 text-left space-y-4">
          <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-mono">
            Advisory Commentary
          </span>
          <h3 className="font-serif text-2xl text-[#FAF8F5]">
            Interested in Acquiring Generational Real Estate?
          </h3>
          <p className="text-xs sm:text-sm text-[#FAF8F5]/70 font-light leading-relaxed">
            Schedule an encrypted private discussion with our Senior Managing Partners to explore off-market inventory and bespoke custom residences.
          </p>
          <button
            onClick={() => openConsultation()}
            className="px-6 py-3 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center space-x-2"
          >
            <span>Consult Our Partners</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Related Monographs */}
        {relatedArticles.length > 0 && (
          <div className="mt-20 pt-12 border-t border-white/10 text-left space-y-8">
            <h3 className="font-serif text-2xl text-[#FAF8F5] uppercase tracking-wide">
              Related Monographs
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/journal/${rel.slug}`}
                  className="p-6 bg-[#14141B] border border-white/10 hover:border-[#C5A880]/40 transition-colors block group"
                >
                  <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block mb-2">
                    {rel.category}
                  </span>
                  <h4 className="font-serif text-xl text-[#FAF8F5] group-hover:text-[#C5A880] transition-colors leading-snug">
                    {rel.title}
                  </h4>
                  <span className="text-xs text-[#FAF8F5]/50 mt-4 block">
                    Read Article →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
