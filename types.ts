export enum RequestType {
  PRAYER = 'PRAYER',
  BIBLE_STUDY = 'BIBLE_STUDY',
  VISITATION = 'VISITATION'
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  content: string;
  category: 'Event' | 'News' | 'Important';
}

export interface Bulletin {
  id: string;
  title: string;
  date: string;
  downloadUrl: string;
}

export interface FinancialRecord {
  month: string;
  
  // Persepuluhan
  tithe: number;
  titheBudget: number;

  // Persembahan Terpadu
  combinedOffering: number;
  combinedOfferingBudget: number;

  // Persembahan Khusus
  specialOffering: number;
  specialOfferingBudget: number;

  // Persembahan Lainnya (Tanpa Anggaran)
  maintenanceOffering: number; // Pemeliharaan
  educationOffering: number;   // Pendidikan
  dorcasOffering: number;      // Dorkas

  // Pengeluaran
  expense: number;
  expenseBudget: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ServiceRequest {
  id: string;
  type: RequestType;
  name: string;
  phone: string;
  date: string;
  message: string;
  address?: string; // Optional, specific to Visitation
  topic?: string;   // Optional, specific to Bible Study
  status: 'Pending' | 'Completed';
}