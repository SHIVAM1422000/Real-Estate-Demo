import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ArrowRight, Sparkles, KeyRound } from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminLogin() {
  const { loginAdmin, company } = useData();
  const navigate = useNavigate();

  const [email, setEmail] = useState('director@aurelisdevelopers.com');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  const handleLogin = (e) => {
    e.preventDefault();
    loginAdmin(email, password);
    navigate('/admin');
  };

  const handleQuickDemoLogin = () => {
    loginAdmin('director@aurelisdevelopers.com', 'admin');
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-[#09090C] text-[#FAF8F5] flex flex-col justify-center items-center p-6 relative overflow-hidden">
      
      {/* Background Architectural Glow */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Architecture"
          className="w-full h-full object-cover brightness-[0.2] blur-sm scale-105"
        />
        <div className="absolute inset-0 bg-[#09090C]/80" />
      </div>

      <div className="relative z-10 w-full max-w-md bg-[#121217] border border-[#C5A880]/30 shadow-2xl p-8 sm:p-10 space-y-8 text-left">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded bg-[#C5A880]/15 border border-[#C5A880]/30 mx-auto flex items-center justify-center text-[#C5A880]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <span className="text-[10px] uppercase tracking-[0.35em] text-[#C5A880] block font-mono">
            Executive Portal
          </span>
          <h1 className="font-serif text-3xl text-[#FAF8F5] tracking-tight uppercase">
            {company.shortName || 'Aurelis'} CMS Studio
          </h1>
          <p className="text-xs text-[#FAF8F5]/60 font-light">
            Real Estate Developer & Portfolio Content Management
          </p>
        </div>

        {/* Quick Demo Bypass Banner */}
        <div className="p-4 bg-[#C5A880]/10 border border-[#C5A880]/30 space-y-2">
          <div className="flex items-center space-x-2 text-[11px] font-semibold text-[#C5A880] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer Review Access</span>
          </div>
          <p className="text-[11px] text-[#FAF8F5]/70 font-light leading-relaxed">
            Click below to instantly access the live Developer CMS with full CRUD capabilities.
          </p>
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full py-2 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] text-xs font-semibold uppercase tracking-wider transition-colors flex items-center justify-center space-x-2"
          >
            <KeyRound className="w-3.5 h-3.5" />
            <span>One-Click Principal Login</span>
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
              Administrator Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FAF8F5]/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1A1A22] border border-white/10 pl-10 pr-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider text-[#FAF8F5]/70 mb-1 font-medium">
              Security Key / Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#FAF8F5]/40" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1A1A22] border border-white/10 pl-10 pr-4 py-2.5 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#C5A880]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#FAF8F5]/60 pt-1">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-white/20 bg-[#1A1A22] text-[#C5A880] focus:ring-0"
              />
              <span>Remember session</span>
            </label>
            <span className="text-[#C5A880] hover:underline cursor-pointer">
              Recover access
            </span>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 border border-[#C5A880] bg-[#121217] hover:bg-[#C5A880] text-[#FAF8F5] hover:text-[#0D0D0F] transition-colors text-xs font-semibold uppercase tracking-[0.2em] flex items-center justify-center space-x-2"
            >
              <span>Authenticate & Open Portal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        <div className="text-center pt-2">
          <Link to="/" className="text-xs text-[#FAF8F5]/50 hover:text-[#C5A880] transition-colors">
            ← Return to Public Website
          </Link>
        </div>

      </div>
    </div>
  );
}
