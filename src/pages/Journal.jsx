import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Clock, Tag } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function Journal() {
  const { journal } = useData();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const publishedArticles = journal.filter(j => j.published);
  const categories = ['All', ...new Set(publishedArticles.map(a => a.category).filter(Boolean))];

  const filteredArticles = publishedArticles.filter(a => {
    if (selectedCategory === 'All') return true;
    return a.category === selectedCategory;
  });

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-left space-y-4 mb-16 pb-8 border-b border-white/10">
          <div className="flex items-center space-x-2 text-xs uppercase tracking-[0.35em] text-[#C5A880]">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Monographs & Perspectives</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#FAF8F5] tracking-tight uppercase">
            The Aurelis Journal
          </h1>
          <p className="text-sm sm:text-base text-[#FAF8F5]/70 max-w-2xl font-light leading-relaxed">
            Curated essays on architectural restraint, daylight mathematics, bespoke materiality, and generational real-estate wealth preservation.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#C5A880] text-[#0D0D0F] font-semibold'
                  : 'bg-[#15151C] text-[#FAF8F5]/70 hover:text-[#FAF8F5] border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Big Article */}
        {featuredArticle && (
          <div className="mb-16">
            <Link
              to={`/journal/${featuredArticle.slug}`}
              className="group block bg-[#121217] border border-white/10 hover:border-[#C5A880]/40 overflow-hidden text-left transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 aspect-[16/10] overflow-hidden bg-black/40">
                  <img
                    src={featuredArticle.coverImage}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
                  />
                </div>
                <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-xs uppercase tracking-widest text-[#C5A880]">
                      <span>{featuredArticle.category}</span>
                      <span>·</span>
                      <span className="text-[#FAF8F5]/50">{featuredArticle.date}</span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] group-hover:text-[#C5A880] transition-colors leading-tight">
                      {featuredArticle.title}
                    </h2>

                    <p className="text-sm text-[#FAF8F5]/70 font-light leading-relaxed">
                      {featuredArticle.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-white/10 text-xs text-[#FAF8F5]/60">
                    <span>By {featuredArticle.author}</span>
                    <span className="text-[#C5A880] uppercase tracking-wider font-semibold inline-flex items-center space-x-1">
                      <span>Read Essay</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* Grid of Remaining Articles */}
        {remainingArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {remainingArticles.map((article) => (
              <Link
                key={article.id}
                to={`/journal/${article.slug}`}
                className="group block bg-[#14141B] border border-white/10 hover:border-[#C5A880]/40 overflow-hidden text-left transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden bg-black/40">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#C5A880]">
                    <span>{article.category}</span>
                    <span className="text-[#FAF8F5]/40">{article.readTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#FAF8F5] group-hover:text-[#C5A880] transition-colors leading-snug line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#FAF8F5]/60 line-clamp-3 font-light leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-[#FAF8F5]/50">
                    <span>{article.date}</span>
                    <span className="text-[#C5A880] uppercase tracking-wider font-semibold inline-flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                      <span>Read</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
