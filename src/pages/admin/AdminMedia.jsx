import React, { useState } from 'react';
import { Image, Copy, Check, ExternalLink, Sparkles } from 'lucide-react';

export default function AdminMedia() {
  const [copiedUrl, setCopiedUrl] = useState(null);

  const handleCopy = (url) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2000);
    }
  };

  const assetCategories = [
    {
      name: 'Monolithic Facades & Towers',
      images: [
        {
          title: 'Aurelis Sovereign Tower (Exterior)',
          url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
          tag: 'Tower'
        },
        {
          title: 'Minimalist Stone Estate Villa',
          url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85',
          tag: 'Villa'
        },
        {
          title: 'Glass Pavilion & Water Courtyard',
          url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85',
          tag: 'Pavilion'
        },
        {
          title: 'Brutalist Architectural Concrete',
          url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=2000&q=85',
          tag: 'Concrete'
        }
      ]
    },
    {
      name: 'Grand Salons & Double-Height Living',
      images: [
        {
          title: 'Calacatta Marble Great Hall',
          url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85',
          tag: 'Living'
        },
        {
          title: 'Acoustic Bronze & Wood Paneling',
          url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=2000&q=85',
          tag: 'Interior'
        },
        {
          title: 'Minimalist Dining & Courtyard View',
          url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=2000&q=85',
          tag: 'Dining'
        },
        {
          title: 'Sculptural Floating Staircase',
          url: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=2000&q=85',
          tag: 'Staircase'
        }
      ]
    },
    {
      name: 'Sky Terraces, Pools & Landscapes',
      images: [
        {
          title: 'Cantilevered Horizon Lap Pool',
          url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=85',
          tag: 'Pool'
        },
        {
          title: 'Private Sky Garden Terrace',
          url: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2000&q=85',
          tag: 'Terrace'
        },
        {
          title: 'Master En-suite with Travertine Tub',
          url: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=2000&q=85',
          tag: 'Bath'
        },
        {
          title: 'Curated Wine Vault & Tasting Room',
          url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=2000&q=85',
          tag: 'Cellar'
        }
      ]
    }
  ];

  return (
    <div className="space-y-10 text-left max-w-6xl">
      
      {/* Header */}
      <div className="pb-6 border-b border-white/10">
        <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] font-mono">
          Architectural Asset Library
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] uppercase tracking-tight">
          Curated Media & Photography
        </h1>
        <p className="text-xs text-[#FAF8F5]/60 mt-1 font-light">
          High-resolution architectural photography presets ready to copy into your project cards and hero banners.
        </p>
      </div>

      {/* Asset Categories */}
      <div className="space-y-12">
        {assetCategories.map((cat, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="font-serif text-xl text-[#FAF8F5] uppercase tracking-wider flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-[#C5A880] rounded-full" />
              <span>{cat.name}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cat.images.map((img, i) => (
                <div
                  key={i}
                  className="bg-[#121217] border border-white/10 overflow-hidden group space-y-3 p-3 flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] bg-black/40 overflow-hidden relative">
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 text-[9px] uppercase tracking-wider font-mono text-[#C5A880]">
                      {img.tag}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-sm text-[#FAF8F5] truncate">
                      {img.title}
                    </h4>

                    <button
                      onClick={() => handleCopy(img.url)}
                      className={`w-full py-2 text-[11px] uppercase tracking-wider font-mono flex items-center justify-center space-x-1.5 border transition-colors ${
                        copiedUrl === img.url
                          ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                          : 'bg-[#181820] border-white/10 hover:border-[#C5A880] text-[#FAF8F5]/80 hover:text-[#FAF8F5]'
                      }`}
                    >
                      {copiedUrl === img.url ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>URL Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Image URL</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
