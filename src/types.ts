export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'web' | 'app' | 'ai' | 'design';
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  period: string;
  highlights: string[];
}

export interface TimelineItem {
  id: string;
  year: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
}

export interface SkillCategory {
  category: string;
  items: {
    name: string;
    level: number; // 1 to 5 or percentage
    color: string;
  }[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
