// ============================================================
//  lib/types.ts — TypeScript interfaces for portfolio data
// ============================================================

export interface PersonalInfo {
  name: string;
  roles: string[];
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  cgpa: string;
  status: string;
}

export interface SkillCategories {
  Programming: string[];
  Web: string[];
  Tools: string[];
  Soft: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  duration: string;
  points: string[];
}

export interface ProjectItem {
  number: string;
  title: string;
  desc: string;
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}
