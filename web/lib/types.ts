// ─── Core Types ───────────────────────────────────────────────────────────────

export type LifecycleStage = 'lead' | 'contact' | 'client' | 'past-client' | 'referral';
export type LeadTemperature = 'Hot' | 'Warm' | 'Cold';
export type PreapprovalStatus = 'pre-approved' | 'in-process' | 'not-started';
export type PropertyType = 'Single Family' | 'Condo' | 'Townhouse' | 'Multi-Family' | 'Commercial' | 'Land';
export type ContactMethod = 'Phone' | 'Text' | 'Email' | 'WhatsApp';
export type PipelineStage =
  | 'New Inquiry'
  | 'Consultation Scheduled'
  | 'Pre-Approval'
  | 'Property Search'
  | 'Offer Submitted'
  | 'Under Contract'
  | 'Inspection/Appraisal'
  | 'Closing'
  | 'Closed Won'
  | 'Closed Lost'
  | 'CMA/Listing Presentation'
  | 'Listing Agreement'
  | 'Pre-Market Prep'
  | 'Active Listing'
  | 'Offer Received';
export type TaskPriority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type NoteType = 'meeting' | 'call' | 'showing' | 'general' | 'ai-enhanced';
export type CalendarEventType = 'showing' | 'meeting' | 'follow-up' | 'open-house' | 'closing';

// ─── Contact / Lead / Client ──────────────────────────────────────────────────

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatarInitials: string;
  avatarColor: string;
  lifecycleStage: LifecycleStage;
  leadSource: string;
  leadType?: 'buyer' | 'seller' | 'investor';
  assignedAgent: string;
  tags: string[];
  // Lead scoring
  leadScore?: number;
  leadTemperature?: LeadTemperature;
  // Buyer info
  budgetMin?: number;
  budgetMax?: number;
  preapprovalStatus?: PreapprovalStatus;
  preapprovalAmount?: number;
  lenderName?: string;
  areasOfInterest?: string[];
  propertyTypePref?: PropertyType;
  bedroomMin?: number;
  bathroomMin?: number;
  // Communication
  preferredContactMethod: ContactMethod;
  lastContactDate: string;
  nextFollowupDate?: string;
  // Transaction
  closingDate?: string;
  commissionAmount?: number;
  // Pipeline
  pipelineStage?: PipelineStage;
  // Meta
  createdAt: string;
  address?: string;
  city?: string;
  state?: string;
  notes?: string;
  aiSummary?: string;
}

// ─── Task ─────────────────────────────────────────────────────────────────────

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  dueTime?: string;
  contactId?: string;
  contactName?: string;
  category: 'follow-up' | 'showing' | 'paperwork' | 'marketing' | 'admin' | 'personal';
  completed: boolean;
  createdAt: string;
}

// ─── Note ─────────────────────────────────────────────────────────────────────

export interface Note {
  id: string;
  title: string;
  content: string;
  noteType: NoteType;
  contactId?: string;
  contactName?: string;
  propertyAddress?: string;
  tags: string[];
  aiEnhanced: boolean;
  aiSummary?: string;
  hasVoiceRecording: boolean;
  duration?: number; // seconds
  createdAt: string;
  updatedAt: string;
}

// ─── Calendar Event ───────────────────────────────────────────────────────────

export interface CalendarEvent {
  id: string;
  title: string;
  eventType: CalendarEventType;
  startDate: string;
  startTime: string;
  endTime: string;
  contactId?: string;
  contactName?: string;
  propertyAddress?: string;
  notes?: string;
  confirmed: boolean;
  color: string;
}

// ─── Property ─────────────────────────────────────────────────────────────────

export interface Property {
  id: string;
  propertyName: string;
  mlsNumber: string;
  propertyType: PropertyType;
  listingPrice: number;
  listingStatus: 'Active' | 'Pending' | 'Sold' | 'Expired' | 'Coming Soon';
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  neighborhood: string;
  imageUrl?: string;
  daysOnMarket: number;
}

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

export interface DashboardStats {
  totalLeads: number;
  hotLeads: number;
  activeClients: number;
  closingsThisMonth: number;
  pendingTasks: number;
  upcomingShowings: number;
  revenueYTD: number;
  conversionRate: number;
}

export interface ActivityItem {
  id: string;
  type: 'new-lead' | 'status-change' | 'note-added' | 'task-completed' | 'showing-scheduled' | 'offer-submitted';
  description: string;
  contactName?: string;
  timestamp: string;
  icon: string;
}
