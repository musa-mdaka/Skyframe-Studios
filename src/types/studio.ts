export type ServiceCode = 'web' | 'ui' | 'db' | 'it' | 'multimedia' | 'consulting';

export type ProjectCategory = 'Web Apps' | 'Branding' | 'Ecosystem' | 'IT Systems';

export type QuoteStatus = 'new' | 'scoping' | 'quoted' | 'in_progress' | 'completed' | 'archived';

export interface ServiceItem {
  code: ServiceCode;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  baseWeeks: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  subtitle: string;
  summary: string;
  liveUrl: string;
  imageUrl: string;
  deliverables: string[];
  sortOrder: number;
  featured: boolean;
  isFromFirestore?: boolean;
}

export interface BrandArtifact {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  aspect: 'landscape' | 'square' | 'portrait';
}

export interface ScopeConfig {
  serviceCategory: ServiceCode;
  complexity: 'essential' | 'custom' | 'enterprise';
  needsDatabaseOrAuth: boolean;
  maintenanceRequested: boolean;
}

export interface QuoteRequest {
  id: string;
  clientUid: string;
  clientName: string;
  clientEmail: string;
  serviceCategory: ServiceCode;
  timelineEstimate: string;
  maintenanceRequested: boolean;
  message: string;
  status: QuoteStatus;
  quotedAmountZar?: string;
  founderNotes?: string;
  createdAtMs: number;
  updatedAtMs: number;
}

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
export const BLUEPRINT_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 120,
  EMAIL_MIN: 5,
  EMAIL_MAX: 160,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  TIMELINE_MAX: 64,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 3000,
  QUOTED_AMOUNT_MAX: 80,
  FOUNDER_NOTES_MAX: 2000,
  PROJECT_TITLE_MIN: 2,
  PROJECT_TITLE_MAX: 100,
  PROJECT_SUBTITLE_MIN: 2,
  PROJECT_SUBTITLE_MAX: 100,
  PROJECT_SUMMARY_MIN: 10,
  PROJECT_SUMMARY_MAX: 600,
  PROJECT_URL_MIN: 8,
  PROJECT_URL_MAX: 300,
  PROJECT_URL_REGEX: /^https?:\/\/.+/,
  PROJECT_DELIVERABLES_MAX: 6,
  PROJECT_DELIVERABLE_ITEM_MAX: 60,
} as const;
