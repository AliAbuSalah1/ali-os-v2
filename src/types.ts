export type SystemModule = 
  | 'dashboard' 
  | 'about' 
  | 'projects' 
  | 'ailab' 
  | 'building' 
  | 'education' 
  | 'certificates' 
  | 'activity' 
  | 'contact';

export interface PipelineNode {
  label: string;
  labelAr?: string;
  iconName: string;
  sub?: string;
  subAr?: string;
}

export interface Project {
  id: string;
  title: string;
  titleAr?: string;
  shortDesc: string;
  shortDescAr?: string;
  fullDesc: string;
  fullDescAr?: string;
  category: 'LLM & RAG' | 'AI & SQL' | 'Machine Learning' | 'Data Analytics' | 'Computer Vision' | 'Database';
  categoryAr?: string;
  technologies: string[];
  githubUrl: string;
  featured: boolean;
  pipelineNodes: PipelineNode[];
}

export interface TechSkill {
  name: string;
  category: 'LLMs & RAG' | 'Computer Vision' | 'Machine Learning' | 'Data & SQL' | 'Backend & Tools';
  categoryAr?: string;
  level: string;
  usedInProjectIds: string[];
  highlightColor: string;
}

export interface SystemFolder {
  id: SystemModule;
  number: string;
  name: string;
  nameAr?: string;
  itemCount: number;
  color: 'blue' | 'purple' | 'green' | 'orange' | 'yellow' | 'white';
  description: string;
  descriptionAr?: string;
}

export interface EducationRecord {
  institution: string;
  institutionAr?: string;
  degree: string;
  degreeAr?: string;
  field: string;
  fieldAr?: string;
  status: string;
  statusAr?: string;
  focusAreas: string[];
  location: string;
}

export interface CertificateRecord {
  title: string;
  titleAr?: string;
  issuer: string;
  issuerAr?: string;
  category: string;
  categoryAr?: string;
  verified: boolean;
  badgeText: string;
  url?: string;
}

export interface BuildLogEntry {
  date: string;
  title: string;
  description: string;
  tags: string[];
  type: 'project' | 'initiative' | 'learning';
}
