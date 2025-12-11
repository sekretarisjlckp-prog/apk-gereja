import { Announcement, FinancialRecord, ServiceRequest, Bulletin } from '../types';

// Default Data (Initial State)
const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'Kebaktian Padang Gabungan',
    date: '12 Oktober 2023',
    content: 'Akan diadakan kebaktian padang gabungan di Taman Bunga Nusantara. Mohon mendaftar kepada diakon/diakones.',
    category: 'Event'
  },
  {
    id: '2',
    title: 'Rapat Majelis Jemaat',
    date: '15 Oktober 2023',
    content: 'Rapat Majelis Jemaat bulanan akan diadakan via Zoom pada pukul 19:00 WIB. Link akan dibagikan di grup WhatsApp.',
    category: 'Important'
  },
  {
    id: '3',
    title: 'Potluck Sabat Ini',
    date: '07 Oktober 2023',
    content: 'Jemaat diundang untuk mengikuti acara ramah tamah (Potluck) setelah kebaktian. Mohon membawa makanan untuk dibagikan.',
    category: 'News'
  }
];

const DEFAULT_BULLETINS: Bulletin[] = [
  { id: '1', title: 'Buletin Sabat - 21 Okt 2023', date: '21 Okt 2023', downloadUrl: '#' },
  { id: '2', title: 'Buletin Sabat - 14 Okt 2023', date: '14 Okt 2023', downloadUrl: '#' },
  { id: '3', title: 'Buletin Sabat - 07 Okt 2023', date: '07 Okt 2023', downloadUrl: '#' },
];

const DEFAULT_FINANCIALS: FinancialRecord[] = [
  { 
    month: 'Jan', 
    tithe: 12500000, titheBudget: 15000000,
    combinedOffering: 4500000, combinedOfferingBudget: 5000000,
    specialOffering: 1200000, specialOfferingBudget: 1000000,
    maintenanceOffering: 800000, educationOffering: 500000, dorcasOffering: 300000,
    expense: 15000000, expenseBudget: 18000000
  },
  { 
    month: 'Feb', 
    tithe: 14200000, titheBudget: 15000000,
    combinedOffering: 4800000, combinedOfferingBudget: 5000000,
    specialOffering: 1500000, specialOfferingBudget: 1000000,
    maintenanceOffering: 750000, educationOffering: 550000, dorcasOffering: 350000,
    expense: 16500000, expenseBudget: 18000000
  },
  { 
    month: 'Mar', 
    tithe: 16800000, titheBudget: 15000000,
    combinedOffering: 5200000, combinedOfferingBudget: 5000000,
    specialOffering: 1100000, specialOfferingBudget: 1000000,
    maintenanceOffering: 900000, educationOffering: 600000, dorcasOffering: 400000,
    expense: 21000000, expenseBudget: 18000000
  },
  { 
    month: 'Apr', 
    tithe: 14500000, titheBudget: 15000000,
    combinedOffering: 5500000, combinedOfferingBudget: 5000000,
    specialOffering: 1300000, specialOfferingBudget: 1000000,
    maintenanceOffering: 850000, educationOffering: 500000, dorcasOffering: 300000,
    expense: 14000000, expenseBudget: 18000000
  },
  { 
    month: 'May', 
    tithe: 13000000, titheBudget: 15000000,
    combinedOffering: 5000000, combinedOfferingBudget: 5000000,
    specialOffering: 1400000, specialOfferingBudget: 1000000,
    maintenanceOffering: 800000, educationOffering: 520000, dorcasOffering: 320000,
    expense: 15500000, expenseBudget: 18000000
  },
  { 
    month: 'Jun', 
    tithe: 15000000, titheBudget: 15000000,
    combinedOffering: 6000000, combinedOfferingBudget: 5000000,
    specialOffering: 2000000, specialOfferingBudget: 1000000,
    maintenanceOffering: 1000000, educationOffering: 600000, dorcasOffering: 500000,
    expense: 28000000, expenseBudget: 25000000 // Contoh bulan ada acara besar
  },
];

// Keys for LocalStorage
const STORAGE_KEYS = {
  ANNOUNCEMENTS: 'gap_announcements',
  FINANCIALS: 'gap_financials',
  REQUESTS: 'gap_requests',
  AUTH: 'gap_admin_auth',
  BULLETINS: 'gap_bulletins'
};

const DEFAULT_PASSWORD = 'admin123';

export const dataService = {
  // --- Auth ---
  getAdminPassword: (): string => {
    return localStorage.getItem(STORAGE_KEYS.AUTH) || DEFAULT_PASSWORD;
  },

  setAdminPassword: (password: string) => {
    localStorage.setItem(STORAGE_KEYS.AUTH, password);
  },

  // --- Announcements ---
  getAnnouncements: (): Announcement[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(DEFAULT_ANNOUNCEMENTS));
      return DEFAULT_ANNOUNCEMENTS;
    }
    return JSON.parse(stored);
  },

  saveAnnouncements: (data: Announcement[]) => {
    localStorage.setItem(STORAGE_KEYS.ANNOUNCEMENTS, JSON.stringify(data));
  },

  addAnnouncement: (item: Omit<Announcement, 'id'>) => {
    const current = dataService.getAnnouncements();
    const newItem = { ...item, id: Date.now().toString() };
    const updated = [newItem, ...current];
    dataService.saveAnnouncements(updated);
    return updated;
  },

  deleteAnnouncement: (id: string) => {
    const current = dataService.getAnnouncements();
    const updated = current.filter(item => item.id !== id);
    dataService.saveAnnouncements(updated);
    return updated;
  },

  // --- Bulletins ---
  getBulletins: (): Bulletin[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.BULLETINS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.BULLETINS, JSON.stringify(DEFAULT_BULLETINS));
      return DEFAULT_BULLETINS;
    }
    return JSON.parse(stored);
  },

  saveBulletins: (data: Bulletin[]) => {
    localStorage.setItem(STORAGE_KEYS.BULLETINS, JSON.stringify(data));
  },

  addBulletin: (item: Omit<Bulletin, 'id'>) => {
    const current = dataService.getBulletins();
    const newItem = { ...item, id: Date.now().toString() };
    const updated = [newItem, ...current];
    dataService.saveBulletins(updated);
    return updated;
  },

  deleteBulletin: (id: string) => {
    const current = dataService.getBulletins();
    const updated = current.filter(item => item.id !== id);
    dataService.saveBulletins(updated);
    return updated;
  },

  // --- Financials ---
  getFinancials: (): FinancialRecord[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.FINANCIALS);
    if (!stored) {
      localStorage.setItem(STORAGE_KEYS.FINANCIALS, JSON.stringify(DEFAULT_FINANCIALS));
      return DEFAULT_FINANCIALS;
    }
    return JSON.parse(stored);
  },

  saveFinancials: (data: FinancialRecord[]) => {
    localStorage.setItem(STORAGE_KEYS.FINANCIALS, JSON.stringify(data));
  },
  
  updateFinancialRecord: (updatedRecord: FinancialRecord) => {
    const current = dataService.getFinancials();
    const index = current.findIndex(r => r.month === updatedRecord.month);
    if (index !== -1) {
      current[index] = updatedRecord;
      dataService.saveFinancials(current);
    }
    return current;
  },

  // --- Service Requests ---
  getRequests: (): ServiceRequest[] => {
    const stored = localStorage.getItem(STORAGE_KEYS.REQUESTS);
    return stored ? JSON.parse(stored) : [];
  },

  addRequest: (request: Omit<ServiceRequest, 'id' | 'date' | 'status'>) => {
    const current = dataService.getRequests();
    const newRequest: ServiceRequest = {
      ...request,
      id: Date.now().toString(),
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'Pending'
    };
    const updated = [newRequest, ...current];
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(updated));
    return updated;
  },

  updateRequestStatus: (id: string, status: 'Completed' | 'Pending') => {
    const current = dataService.getRequests();
    const updated = current.map(req => req.id === id ? { ...req, status } : req);
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(updated));
    return updated;
  },

  deleteRequest: (id: string) => {
    const current = dataService.getRequests();
    const updated = current.filter(req => req.id !== id);
    localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(updated));
    return updated;
  }
};