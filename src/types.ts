export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: {
    github?: string;
    live?: string;
  };
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'other';
  level: number; // 0 to 100
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
