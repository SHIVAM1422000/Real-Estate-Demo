import { initialCompany } from '../data/initialCompany.js';
import { initialProjects } from '../data/initialProjects.js';
import { initialJournal } from '../data/initialJournal.js';
import { initialTestimonials } from '../data/initialTestimonials.js';
import { initialEnquiries } from '../data/initialEnquiries.js';

const STORAGE_KEYS = {
  COMPANY: 'aurelis_company_data_v2',
  PROJECTS: 'aurelis_projects_data_v2',
  JOURNAL: 'aurelis_journal_data_v2',
  TESTIMONIALS: 'aurelis_testimonials_data_v2',
  ENQUIRIES: 'aurelis_enquiries_data_v2',
  VIEWS: 'aurelis_website_views_v2',
  AUTH: 'aurelis_admin_session_v2'
};

function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${key} from storage:`, err);
    return fallback;
  }
}

function safeSet(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error(`Error saving ${key} to storage:`, err);
  }
}

export const dataService = {
  getCompany: () => safeGet(STORAGE_KEYS.COMPANY, initialCompany),
  saveCompany: (company) => safeSet(STORAGE_KEYS.COMPANY, company),

  getProjects: () => safeGet(STORAGE_KEYS.PROJECTS, initialProjects),
  saveProjects: (projects) => safeSet(STORAGE_KEYS.PROJECTS, projects),

  getJournal: () => safeGet(STORAGE_KEYS.JOURNAL, initialJournal),
  saveJournal: (journal) => safeSet(STORAGE_KEYS.JOURNAL, journal),

  getTestimonials: () => safeGet(STORAGE_KEYS.TESTIMONIALS, initialTestimonials),
  saveTestimonials: (testimonials) => safeSet(STORAGE_KEYS.TESTIMONIALS, testimonials),

  getEnquiries: () => safeGet(STORAGE_KEYS.ENQUIRIES, initialEnquiries),
  saveEnquiries: (enquiries) => safeSet(STORAGE_KEYS.ENQUIRIES, enquiries),

  getViews: () => {
    const views = parseInt(localStorage.getItem(STORAGE_KEYS.VIEWS) || '14280', 10);
    return isNaN(views) ? 14280 : views;
  },
  incrementViews: () => {
    const current = dataService.getViews();
    const next = current + 1;
    localStorage.setItem(STORAGE_KEYS.VIEWS, next.toString());
    return next;
  },

  getAuthSession: () => safeGet(STORAGE_KEYS.AUTH, null),
  setAuthSession: (user) => safeSet(STORAGE_KEYS.AUTH, user),
  clearAuthSession: () => localStorage.removeItem(STORAGE_KEYS.AUTH),

  resetToDefault: () => {
    safeSet(STORAGE_KEYS.COMPANY, initialCompany);
    safeSet(STORAGE_KEYS.PROJECTS, initialProjects);
    safeSet(STORAGE_KEYS.JOURNAL, initialJournal);
    safeSet(STORAGE_KEYS.TESTIMONIALS, initialTestimonials);
    safeSet(STORAGE_KEYS.ENQUIRIES, initialEnquiries);
    localStorage.setItem(STORAGE_KEYS.VIEWS, '14280');
    return {
      company: initialCompany,
      projects: initialProjects,
      journal: initialJournal,
      testimonials: initialTestimonials,
      enquiries: initialEnquiries,
      views: 14280
    };
  },

  exportFullDataset: () => {
    return JSON.stringify({
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      company: dataService.getCompany(),
      projects: dataService.getProjects(),
      journal: dataService.getJournal(),
      testimonials: dataService.getTestimonials(),
      enquiries: dataService.getEnquiries(),
      views: dataService.getViews()
    }, null, 2);
  },

  importFullDataset: (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.company) dataService.saveCompany(parsed.company);
      if (parsed.projects) dataService.saveProjects(parsed.projects);
      if (parsed.journal) dataService.saveJournal(parsed.journal);
      if (parsed.testimonials) dataService.saveTestimonials(parsed.testimonials);
      if (parsed.enquiries) dataService.saveEnquiries(parsed.enquiries);
      if (parsed.views) localStorage.setItem(STORAGE_KEYS.VIEWS, parsed.views.toString());
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }
};
