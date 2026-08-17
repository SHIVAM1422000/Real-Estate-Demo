import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { 
  Building2, Layers, Settings, Users, BookOpen, MessageSquare, 
  Image, Database, LogOut, ExternalLink, ShieldCheck, Menu, X, 
  BarChart3, PlusCircle, CheckCircle, Home
} from 'lucide-react';
import { useData } from '../../context/DataContext.jsx';

export default function AdminLayout() {
  const { adminUser, logoutAdmin, company, enquiries, projects } = useData();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // If not logged in, prompt to login
  if (!adminUser) {
    navigate('/admin/login');
    return null;
  }

  const unreadEnquiries = enquiries.filter(e => e.status === 'New').length;

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: BarChart3, exact: true },
    { name: 'Developments', path: '/admin/projects', icon: Building2, badge: projects.length },
    { name: 'VIP Enquiries', path: '/admin/enquiries', icon: MessageSquare, badge: unreadEnquiries > 0 ? `${unreadEnquiries} new` : null, badgeColor: 'bg-[#C5A880] text-[#0D0D0F]' },
    { name: 'Company & Brand', path: '/admin/company', icon: Settings },
    { name: 'Testimonials', path: '/admin/testimonials', icon: Users },
    { name: 'The Journal', path: '/admin/journal', icon: BookOpen },
    { name: 'Media Library', path: '/admin/media', icon: Image },
    { name: 'Client Import / Export', path: '/admin/backup', icon: Database },
  ];

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#09090C] text-[#FAF8F5] flex flex-col md:flex-row">
      
      {/* 1. SIDEBAR (DESKTOP) */}
      <aside className="hidden md:flex md:w-64 lg:w-72 flex-col justify-between bg-[#0F0F14] border-r border-white/10 p-6 z-20">
        <div className="space-y-8">
          
          {/* Brand Header */}
          <div className="space-y-2 text-left">
            <Link to="/" className="flex items-center space-x-2 text-xs uppercase tracking-[0.25em] text-[#C5A880]">
              <ShieldCheck className="w-4 h-4" />
              <span>Developer CMS</span>
            </Link>
            <h2 className="font-serif text-xl tracking-wider text-[#FAF8F5] truncate">
              {company.name || 'Aurelis Developers'}
            </h2>
            <div className="flex items-center space-x-2 text-[10px] text-emerald-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Live Production Sync Active</span>
            </div>
          </div>

          {/* Quick Action: New Project */}
          <Link
            to="/admin/projects/new"
            className="w-full py-2.5 px-4 bg-[#C5A880] text-[#0D0D0F] hover:bg-[#FAF8F5] transition-colors text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Development</span>
          </Link>

          {/* Nav Items */}
          <nav className="space-y-1 text-left">
            {navItems.map((item) => {
              const isActive = item.exact 
                ? location.pathname === item.path 
                : location.pathname.startsWith(item.path);

              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center justify-between px-3.5 py-2.5 text-xs uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[#C5A880]/15 text-[#C5A880] border-l-2 border-[#C5A880] font-semibold'
                      : 'text-[#FAF8F5]/70 hover:bg-white/5 hover:text-[#FAF8F5]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="w-4 h-4 text-[#C5A880]" />
                    <span>{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[10px] px-2 py-0.5 rounded font-mono font-medium ${item.badgeColor || 'bg-white/10 text-[#FAF8F5]'}`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

        </div>

        {/* Footer Admin Actions */}
        <div className="space-y-3 pt-6 border-t border-white/10 text-left">
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3 py-2 text-xs text-[#FAF8F5]/70 hover:text-[#C5A880] hover:bg-white/5 transition-colors"
          >
            <span className="flex items-center space-x-2">
              <Home className="w-3.5 h-3.5" />
              <span>Public Website</span>
            </span>
            <ExternalLink className="w-3 h-3" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-950/30 transition-colors uppercase tracking-wider font-mono"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* 2. MOBILE TOPBAR */}
      <div className="md:hidden bg-[#0F0F14] border-b border-white/10 p-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-[#C5A880]" />
          <span className="font-serif text-lg text-[#FAF8F5]">{company.shortName || 'AURELIS'} CMS</span>
        </div>
        <button
          onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
          className="p-2 text-[#FAF8F5] hover:text-[#C5A880]"
        >
          {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE MENU DROPDOWN */}
      {mobileSidebarOpen && (
        <div className="md:hidden bg-[#0F0F14] border-b border-white/10 p-6 space-y-4 text-left z-30">
          <Link
            to="/admin/projects/new"
            onClick={() => setMobileSidebarOpen(false)}
            className="w-full py-2.5 bg-[#C5A880] text-[#0D0D0F] text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 mb-4"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Development</span>
          </Link>

          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMobileSidebarOpen(false)}
              className="flex items-center justify-between py-2 text-sm text-[#FAF8F5]/80 hover:text-[#C5A880]"
            >
              <span>{item.name}</span>
              {item.badge && (
                <span className="text-[10px] px-2 py-0.5 bg-[#C5A880] text-[#0D0D0F] font-semibold rounded">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}

          <div className="pt-4 border-t border-white/10 flex justify-between items-center text-xs">
            <Link to="/" target="_blank" className="text-[#C5A880] flex items-center space-x-1">
              <span>View Live Website</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <button onClick={handleLogout} className="text-rose-400">
              Sign Out
            </button>
          </div>
        </div>
      )}

      {/* 3. MAIN CONTENT WORKSPACE */}
      <main className="flex-1 p-6 sm:p-10 lg:p-12 overflow-y-auto max-w-7xl">
        <Outlet />
      </main>

    </div>
  );
}
