export type ProjectCategory = 'all' | 'social-media' | 'content-creation' | 'canva-designs' | 'digital-marketing' | 'seo';

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  iconName: string;
  deliverables: string[];
  tools: string[];
  detailedOverview: string;
  bestFor: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Social Media' | 'Design & Content' | 'Strategy & Growth' | 'Marketing & SEO';
  levelPercentage: number;
  highlightText: string;
  iconName: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  tagline: string;
  description: string;
  activities: string[];
  deliverable: string;
  iconName: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  serviceProvided: string;
  category: ProjectCategory;
  shortDescription: string;
  fullOverview: string;
  clientType: string;
  deliverables: string[];
  tags: string[];
  mockupType: 'instagram-grid' | 'carousel-post' | 'canva-banner' | 'digital-campaign' | 'seo-audit' | 'story-set';
  colorGradient: string;
}

export interface WhyWorkWithMeItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  institution: string;
  durationOrStatus: string;
  type: 'training' | 'course' | 'degree';
  description: string;
  highlights: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  serviceRequired: string;
  message: string;
}
