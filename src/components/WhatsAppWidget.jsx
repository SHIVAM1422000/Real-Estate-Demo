import React, { useState } from 'react';
import { MessageSquare, Phone, X, Send, CheckCircle2, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';

export default function WhatsAppWidget() {
  const { company } = useData();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const rawPhone = company.whatsapp || company.conciergePhone || '919810089200';
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

  const quickPrompts = [
    { label: "Price Sheet & Payment Plans", text: "Hello Aurelis, I would like to request the latest price sheet, unit availability, and payment plans." },
    { label: "Upcoming 1BHK / 2BHK / 3BHK", text: "Hi, I am interested in exploring your upcoming 1 BHK, 2 BHK, and 3 BHK developments." },
    { label: "Freehold Villa Plots / Land", text: "Hello, please share details and site layout for your Emerald Crest Villa Plots." },
    { label: "Book a Private Site Tour", text: "Hi, I would like to schedule a private guided site visit with a senior sales advisor." }
  ];

  const handleSendPrompt = (text) => {
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  const handleCustomSend = (e) => {
    e.preventDefault();
    if (!customMsg.trim()) return;
    handleSendPrompt(customMsg.trim());
    setCustomMsg('');
  };

  return (
    <div className="fixed right-5 bottom-5 sm:right-6 sm:bottom-6 z-[9999] flex flex-col items-end">
      
      {/* Expanded WhatsApp Modal Card */}
      {isOpen && (
        <div className="w-[calc(100vw-40px)] max-w-xs sm:w-96 bg-[#121217] border border-[#C5A880]/40 shadow-2xl overflow-hidden mb-3 text-left transition-all duration-300 animate-in fade-in slide-in-from-bottom-5">
          
          {/* Header */}
          <div className="bg-gradient-to-r from-[#171720] to-[#1F1F2C] p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-[#25D366]/20 border border-[#25D366]/50 flex items-center justify-center text-[#25D366]">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] border-2 border-[#121217]" />
              </div>
              <div>
                <h4 className="font-serif text-sm text-[#FAF8F5] tracking-wide font-medium">VIP WhatsApp Desk</h4>
                <p className="text-[10px] text-[#25D366] font-mono flex items-center space-x-1">
                  <span>●</span>
                  <span>Direct Advisory Active</span>
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/50 hover:text-white p-1 rounded-sm"
              aria-label="Close WhatsApp Concierge"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Prompt Selection */}
          <div className="p-4 space-y-3 bg-[#0D0D0F]">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A880] font-semibold block">
              Direct Inquiries (One-Tap Chat)
            </span>

            <div className="space-y-1.5">
              {quickPrompts.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendPrompt(q.text)}
                  className="w-full text-left p-2.5 bg-[#171720] hover:bg-[#20202E] border border-white/5 hover:border-[#C5A880]/40 rounded-sm text-xs text-[#FAF8F5]/90 transition-all flex items-center justify-between group"
                >
                  <span className="truncate pr-2 font-light">{q.label}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#C5A880] group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <form onSubmit={handleCustomSend} className="pt-2 border-t border-white/10 flex items-center space-x-2">
              <input
                type="text"
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Type your question or requirement..."
                className="flex-1 bg-[#1A1A24] border border-white/10 text-xs text-[#FAF8F5] px-3 py-2.5 focus:outline-none focus:border-[#C5A880] placeholder:text-white/30"
              />
              <button
                type="submit"
                className="p-2.5 bg-[#25D366] hover:bg-[#20ba59] text-black font-semibold rounded-sm transition-colors"
                title="Send on WhatsApp"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

            <div className="pt-2 flex items-center justify-between text-[10px] text-[#FAF8F5]/40 border-t border-white/5">
              <span className="flex items-center space-x-1">
                <CheckCircle2 className="w-3 h-3 text-[#25D366]" />
                <span>Encrypted & Confidential</span>
              </span>
              <a 
                href={`tel:${company.phone || '+911244899000'}`}
                className="text-[#C5A880] hover:underline flex items-center space-x-1"
              >
                <Phone className="w-2.5 h-2.5" />
                <span>Call Hotline</span>
              </a>
            </div>
          </div>

        </div>
      )}

      {/* Main Floating Circular Trigger Button (56px x 56px) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 min-w-[56px] min-h-[56px] rounded-full bg-[#25D366] hover:bg-[#20ba59] text-black shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center border-2 border-white/30 focus:outline-none cursor-pointer"
        aria-label="Open WhatsApp Chat"
      >
        <MessageSquare className="w-6 h-6 text-black fill-current" />
        <span className="sr-only">Chat on WhatsApp</span>
      </button>

    </div>
  );
}
