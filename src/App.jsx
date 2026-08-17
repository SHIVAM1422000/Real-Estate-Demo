import React from 'react';
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { DataProvider } from './context/DataContext.jsx';

// Core UI Components
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ConsultationModal from './components/ConsultationModal.jsx';
import WhatsAppWidget from './components/WhatsAppWidget.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';

// Public Pages
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import ProjectDetail from './pages/ProjectDetail.jsx';
import About from './pages/About.jsx';
import Journal from './pages/Journal.jsx';
import JournalDetail from './pages/JournalDetail.jsx';
import Contact from './pages/Contact.jsx';

// Admin Portal Pages
import AdminLayout from './pages/admin/AdminLayout.jsx';
import AdminLogin from './pages/admin/AdminLogin.jsx';
import AdminDashboard from './pages/admin/AdminDashboard.jsx';
import AdminProjects from './pages/admin/AdminProjects.jsx';
import AdminProjectForm from './pages/admin/AdminProjectForm.jsx';
import AdminCompany from './pages/admin/AdminCompany.jsx';
import AdminTestimonials from './pages/admin/AdminTestimonials.jsx';
import AdminJournal from './pages/admin/AdminJournal.jsx';
import AdminEnquiries from './pages/admin/AdminEnquiries.jsx';
import AdminMedia from './pages/admin/AdminMedia.jsx';
import AdminBackup from './pages/admin/AdminBackup.jsx';

// Public Shell Layout Component
function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0D0D0F] text-[#FAF8F5]">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <ConsultationModal />
      <WhatsAppWidget />
    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          
          {/* Public Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:slug" element={<JournalDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Route>

          {/* Admin Login (Standalone) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Secure Admin Portal Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="projects/new" element={<AdminProjectForm />} />
            <Route path="projects/edit/:id" element={<AdminProjectForm />} />
            <Route path="company" element={<AdminCompany />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="journal" element={<AdminJournal />} />
            <Route path="enquiries" element={<AdminEnquiries />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="backup" element={<AdminBackup />} />
          </Route>

          {/* Fallback 404 Route */}
          <Route
            path="*"
            element={
              <div className="min-h-screen bg-[#0D0D0F] text-[#FAF8F5] flex flex-col items-center justify-center p-6 space-y-6 text-center">
                <span className="text-xs uppercase tracking-[0.35em] text-[#C5A880] font-mono">404 Exception</span>
                <h1 className="font-serif text-5xl text-[#FAF8F5]">Page Not Found</h1>
                <p className="text-sm text-[#FAF8F5]/60 max-w-md">
                  The requested architectural monograph or residence could not be resolved.
                </p>
                <a
                  href="/"
                  className="px-8 py-3.5 bg-[#C5A880] text-[#0D0D0F] text-xs font-semibold uppercase tracking-widest"
                >
                  Return to Sanctuary
                </a>
              </div>
            }
          />

        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}
