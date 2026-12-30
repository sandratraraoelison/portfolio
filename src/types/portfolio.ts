export interface Skill {
  id: string;
  name: string;
  category: "frontend" | "backend" | "tools";
  level: "beginner" | "intermediate" | "advanced";
  translations?: {
    en?: Partial<Pick<Skill, "name">>;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  link?: string;
  github?: string;
  featured: boolean;
  category: "web" | "quality" | "systems" | "mobile";
  context: string;
  challenge: string;
  approach: string[];
  outcome: string;
  evidence: string;
  translations?: {
    en?: Partial<Pick<Project, "title" | "description" | "imageAlt" | "context" | "challenge" | "approach" | "outcome" | "evidence">>;
  };
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  technologies: string[];
  translations?: {
    en?: Partial<Pick<Experience, "position" | "period" | "description" | "technologies">>;
  };
}
