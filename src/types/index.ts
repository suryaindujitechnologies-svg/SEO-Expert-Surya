export type ProjectIndustry =
  | 'Healthcare & Medical'
  | 'Dental'
  | 'Home Services'
  | 'Local Services'
  | 'Professional Services'
  | 'Other Industries';

export type CaseStudyStatus =
  | 'Outline Ready'
  | 'In Progress'
  | 'Verified Case Study'
  | 'Data Pending';

export interface PerformanceMetricRow {
  metric: string;
  before: string;
  after: string;
  timeframe: string;
  notes?: string;
}

export interface Project {
  id: string;
  domain: string;
  url: string;
  title: string;
  slug: string;
  industry: ProjectIndustry;
  country: string;
  projectType: string;
  seoFocus: string[];
  description: string;
  caseStudyStatus: CaseStudyStatus;
  aboutWebsite: string;
  objectives: string[];
  challenges: string[];
  strategy: string[];
  implementation: string[];
  results: PerformanceMetricRow[];
  keyLearnings: string[];
  screenshotUrl?: string;
  featured: boolean;
  sortOrder: number;
  isDeleted?: boolean;
}

export interface SEOServiceItem {
  id: string;
  code: string;
  slug: string;
  title: string;
  shortDescription: string;
  introduction: string;
  problemsAddressed: string[];
  optimizationProcess: string[];
  deliverables: string[];
  strategicBenefits: string[];
  faqs: { question: string; answer: string }[];
}

export interface ContactSubmissionInput {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  websiteUrl: string;
  country: string;
  serviceRequired: string;
  monthlyBudget: string;
  projectDescription: string;
  consentAccepted: boolean;
  websiteHoneypot?: string;
}

export interface ContactSubmission extends ContactSubmissionInput {
  id: string;
  status: 'new' | 'reviewed' | 'replied' | 'archived';
  adminNotes?: string;
  emailNotificationSent?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SiteSettings {
  portraitUrl: string;
  heroHeadline: string;
  heroSupportingText: string;
  aboutIntro: string;
  businessEmail: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
}
