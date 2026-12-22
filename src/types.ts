export type Language = 'en' | 'te';
export type Theme = 'light' | 'dark';

export interface Scheme {
  id: string;
  name: string;
  nameTe: string;
  category: 'savings' | 'loan' | 'education' | 'livelihood' | 'maternity';
  ministry: string;
  purpose: string;
  purposeTe: string;
  eligibility: string[];
  eligibilityTe: string[];
  benefits: string[];
  benefitsTe: string[];
  officialUrl: string;
  lastVerified: string;
  highlightBadge?: string;
}

export interface EducationResource {
  id: string;
  title: string;
  titleTe: string;
  category: 'girls' | 'adult' | 'digital' | 'higher' | 'scholarship';
  description: string;
  descriptionTe: string;
  keyBenefits: string[];
  keyBenefitsTe: string[];
  targetGroup: string;
  targetGroupTe: string;
  linkUrl: string;
  linkText: string;
  linkTextTe: string;
  icon: string;
}

export interface SkillTrack {
  id: string;
  title: string;
  titleTe: string;
  category: 'digital' | 'vocational' | 'entrepreneurship' | 'softskills';
  icon: string;
  description: string;
  descriptionTe: string;
  learningPoints: string[];
  learningPointsTe: string[];
  duration: string;
  potentialRoles: string;
  potentialRolesTe: string;
  toolsNeeded: string[];
}

export interface FinancialModule {
  id: string;
  title: string;
  titleTe: string;
  icon: string;
  summary: string;
  summaryTe: string;
  practicalSteps: string[];
  practicalStepsTe: string[];
  importantTips: string;
  importantTipsTe: string;
}

export interface LegalRight {
  id: string;
  title: string;
  titleTe: string;
  actName: string;
  actNameTe: string;
  description: string;
  descriptionTe: string;
  protectionScope: string[];
  protectionScopeTe: string[];
  helpline: string;
  icon: string;
}

export interface Helpline {
  name: string;
  nameTe: string;
  number: string;
  service: string;
  serviceTe: string;
  available: string;
  isEmergency?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  titleTe: string;
  category: 'awareness' | 'education' | 'skills' | 'finance' | 'interaction' | 'survey' | 'verification' | 'guidance';
  categoryLabel?: string;
  categoryLabelTe?: string;
  imageSrc: string;
  location: string;
  coordinates: string;
  date: string;
  time?: string;
  description: string;
  descriptionTe: string;
  tags?: string[];
}

export interface CaseStudy {
  id: string;
  title: string;
  titleTe: string;
  participant: string;
  location: string;
  focusArea: string;
  focusAreaTe: string;
  narrative: string;
  narrativeTe: string;
  keyTakeaway: string;
  keyTakeawayTe: string;
  isFieldworkSample: boolean;
}

export interface SurveyFinding {
  id: string;
  metric: string;
  label: string;
  labelTe: string;
  description: string;
  descriptionTe: string;
  category: string;
}
