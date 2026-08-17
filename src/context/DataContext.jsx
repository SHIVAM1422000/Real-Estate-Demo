import React, { createContext, useContext, useState, useEffect } from 'react';
import { dataService } from '../services/dataService.js';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [company, setCompanyState] = useState(() => dataService.getCompany());
  const [projects, setProjectsState] = useState(() => dataService.getProjects());
  const [journal, setJournalState] = useState(() => dataService.getJournal());
  const [testimonials, setTestimonialsState] = useState(() => dataService.getTestimonials());
  const [enquiries, setEnquiriesState] = useState(() => dataService.getEnquiries());
  const [views, setViewsState] = useState(() => dataService.getViews());
  const [adminUser, setAdminUserState] = useState(() => dataService.getAuthSession());
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [selectedProjectForConsultation, setSelectedProjectForConsultation] = useState(null);

  // Track page views smoothly
  useEffect(() => {
    const updatedViews = dataService.incrementViews();
    setViewsState(updatedViews);
  }, []);

  // --- COMPANY METHODS ---
  const updateCompany = (newCompanyData) => {
    const updated = { ...company, ...newCompanyData };
    setCompanyState(updated);
    dataService.saveCompany(updated);
  };

  // --- PROJECT METHODS ---
  const addProject = (projectData) => {
    const newId = `proj-${Date.now()}`;
    const slug = projectData.slug || projectData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const newProject = {
      ...projectData,
      id: newId,
      slug: slug || `project-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    const updated = [newProject, ...projects];
    setProjectsState(updated);
    dataService.saveProjects(updated);
    return newProject;
  };

  const updateProject = (id, updatedFields) => {
    const updated = projects.map(p => (p.id === id ? { ...p, ...updatedFields } : p));
    setProjectsState(updated);
    dataService.saveProjects(updated);
  };

  const deleteProject = (id) => {
    const updated = projects.filter(p => p.id !== id);
    setProjectsState(updated);
    dataService.saveProjects(updated);
  };

  const duplicateProject = (id) => {
    const target = projects.find(p => p.id === id);
    if (!target) return;
    const duplicated = {
      ...target,
      id: `proj-${Date.now()}`,
      name: `${target.name} (Copy)`,
      slug: `${target.slug}-copy-${Date.now().toString().slice(-4)}`,
      featured: false
    };
    const updated = [duplicated, ...projects];
    setProjectsState(updated);
    dataService.saveProjects(updated);
  };

  const getProjectBySlug = (slug) => {
    return projects.find(p => p.slug === slug) || null;
  };

  // --- JOURNAL METHODS ---
  const addArticle = (articleData) => {
    const newId = `journal-${Date.now()}`;
    const slug = articleData.slug || articleData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const newArticle = {
      ...articleData,
      id: newId,
      slug,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };
    const updated = [newArticle, ...journal];
    setJournalState(updated);
    dataService.saveJournal(updated);
    return newArticle;
  };

  const updateArticle = (id, updatedFields) => {
    const updated = journal.map(a => (a.id === id ? { ...a, ...updatedFields } : a));
    setJournalState(updated);
    dataService.saveJournal(updated);
  };

  const deleteArticle = (id) => {
    const updated = journal.filter(a => a.id !== id);
    setJournalState(updated);
    dataService.saveJournal(updated);
  };

  const getArticleBySlug = (slug) => {
    return journal.find(a => a.slug === slug) || null;
  };

  // --- TESTIMONIAL METHODS ---
  const addTestimonial = (testimonialData) => {
    const newTestimonial = {
      ...testimonialData,
      id: `test-${Date.now()}`
    };
    const updated = [newTestimonial, ...testimonials];
    setTestimonialsState(updated);
    dataService.saveTestimonials(updated);
  };

  const updateTestimonial = (id, updatedFields) => {
    const updated = testimonials.map(t => (t.id === id ? { ...t, ...updatedFields } : t));
    setTestimonialsState(updated);
    dataService.saveTestimonials(updated);
  };

  const deleteTestimonial = (id) => {
    const updated = testimonials.filter(t => t.id !== id);
    setTestimonialsState(updated);
    dataService.saveTestimonials(updated);
  };

  // --- ENQUIRY METHODS ---
  const addEnquiry = (enquiryData) => {
    const newEnquiry = {
      ...enquiryData,
      id: `enq-${Date.now()}`,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'New'
    };
    const updated = [newEnquiry, ...enquiries];
    setEnquiriesState(updated);
    dataService.saveEnquiries(updated);
    return newEnquiry;
  };

  const updateEnquiryStatus = (id, status, notes) => {
    const updated = enquiries.map(e => {
      if (e.id === id) {
        return {
          ...e,
          status,
          ...(notes !== undefined ? { notes } : {})
        };
      }
      return e;
    });
    setEnquiriesState(updated);
    dataService.saveEnquiries(updated);
  };

  const deleteEnquiry = (id) => {
    const updated = enquiries.filter(e => e.id !== id);
    setEnquiriesState(updated);
    dataService.saveEnquiries(updated);
  };

  // --- AUTH METHODS (MOCK PROTOTYPE) ---
  const loginAdmin = (email, password) => {
    // For demo/prototype purposes, accept admin credentials or demo bypass
    const user = {
      email: email || 'director@aurelisdevelopers.com',
      name: 'Advisory Director',
      role: 'Principal Partner',
      loggedInAt: new Date().toISOString()
    };
    setAdminUserState(user);
    dataService.setAuthSession(user);
    return { success: true, user };
  };

  const logoutAdmin = () => {
    setAdminUserState(null);
    dataService.clearAuthSession();
  };

  // --- GLOBAL RESET & EXPORT/IMPORT ---
  const resetAllData = () => {
    const pristine = dataService.resetToDefault();
    setCompanyState(pristine.company);
    setProjectsState(pristine.projects);
    setJournalState(pristine.journal);
    setTestimonialsState(pristine.testimonials);
    setEnquiriesState(pristine.enquiries);
    setViewsState(pristine.views);
  };

  const exportDataJSON = () => {
    return dataService.exportFullDataset();
  };

  const importDataJSON = (jsonString) => {
    const res = dataService.importFullDataset(jsonString);
    if (res.success) {
      setCompanyState(dataService.getCompany());
      setProjectsState(dataService.getProjects());
      setJournalState(dataService.getJournal());
      setTestimonialsState(dataService.getTestimonials());
      setEnquiriesState(dataService.getEnquiries());
      setViewsState(dataService.getViews());
    }
    return res;
  };

  // Helper for opening consultation popup
  const openConsultation = (project = null) => {
    setSelectedProjectForConsultation(project);
    setIsConsultationOpen(true);
  };

  const closeConsultation = () => {
    setIsConsultationOpen(false);
    setSelectedProjectForConsultation(null);
  };

  const value = {
    company,
    updateCompany,
    projects,
    addProject,
    updateProject,
    deleteProject,
    duplicateProject,
    getProjectBySlug,
    journal,
    addArticle,
    updateArticle,
    deleteArticle,
    getArticleBySlug,
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    enquiries,
    addEnquiry,
    updateEnquiryStatus,
    deleteEnquiry,
    views,
    adminUser,
    loginAdmin,
    logoutAdmin,
    resetAllData,
    exportDataJSON,
    importDataJSON,
    isConsultationOpen,
    selectedProjectForConsultation,
    openConsultation,
    closeConsultation
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
