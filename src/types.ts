export interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
  category: 'ML' | 'Web' | 'CLI' | 'Data Science' | 'Other';
}

export interface Skill {
  name: string;
  category: 'Language' | 'Framework' | 'Tool' | 'Domain';
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}
