export type ThemeId =
  | 'aeruk-noir'
  | 'abyssal-violet'
  | 'emerald-noir'
  | 'amber-noir'
  | 'gallery-light';

export interface ThemePreset {
  id: ThemeId;
  name: string;
  tagline: string;
  isLight?: boolean;
  swatchPrimary: string;
  swatchSecondary: string;
  swatchBg: string;
  threePrimary: string;
  threeSecondary: string;
  threeParticles: string;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  platform: 'linkedin' | 'instagram' | 'youtube' | 'portfolio' | 'github' | 'mail';
}

export interface ProfileData {
  name: string;
  shortMark: string;
  roleTitle: string;
  heroEyebrow: string;
  heroLeadLine1: string;
  heroLeadLine2Prefix: string;
  heroLeadLine2Italic: string;
  heroSubcopy: string;
  storyChapters: {
    prefix: string;
    italic: string;
    copy: string;
  }[];
  availabilityPill: string;
  availabilityModes: string[];
  location: string;
  timezoneLabel: string;
  email: string;
  phoneDisplay: string;
  whatsappDigits: string;
  resumeUrl: string;
  resumeFileName: string;
  aboutHeadingPrefix: string;
  aboutHeadingItalic: string;
  aboutLead: string;
  aboutStory: string[];
  metrics: { label: string; value: string; detail: string }[];
  socials: SocialLink[];
}

export type ProjectCategory = 'All' | 'React & Full-Stack' | 'WordPress' | 'UI/UX Design';

export interface FigmaPrototype {
  id: string;
  label: string;
  url: string;
  embedUrl: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  year: string;
  category: Exclude<ProjectCategory, 'All'>;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  figmaEmbedUrl?: string;
  figmaPrototypes?: FigmaPrototype[];
  repoUrl?: string;
  /** Drop a screenshot/GIF in public/projects/<file> and reference '/projects/<file>' here. */
  mediaImage?: string;
  mockupStyle: 'erp' | 'builder' | 'corporate' | 'agency' | 'collective' | 'figma';
  accentColor: string;
  secondaryColor: string;
  featured?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  previewProjectId: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  current?: boolean;
  highlights: string[];
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
  focus: string;
}

export interface CollaborationTrack {
  id: string;
  number: string;
  title: string;
  italicTitle: string;
  badge: string;
  description: string;
  idealFor: string[];
  inquiryPreset: string;
  ctaLabel: string;
}
