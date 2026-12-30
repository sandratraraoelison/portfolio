/**
 * Données des compétences
 */

import type { Skill } from "../types/portfolio";

export const skills: Skill[] = [
  // Frontend
  { id: "1", name: "HTML / CSS", category: "frontend", level: "advanced" },
  {
    id: "2",
    name: "JavaScript / TypeScript",
    category: "frontend",
    level: "advanced",
  },
  {
    id: "3",
    name: "React.js / Next.js",
    category: "frontend",
    level: "advanced",
  },
  {
    id: "4",
    name: "React Native / Expo",
    category: "frontend",
    level: "advanced",
  },
  {
    id: "5",
    name: "Redux / Context API",
    category: "frontend",
    level: "intermediate",
  },
  {
    id: "6",
    name: "Tailwind CSS / Bootstrap",
    category: "frontend",
    level: "advanced",
  },

  // Backend
  { id: "7", name: "Node.js", category: "backend", level: "advanced" },
  { id: "8", name: "NestJS", category: "backend", level: "advanced" },
  { id: "9", name: "REST API / GraphQL", category: "backend", level: "intermediate" },
  { id: "10", name: "Socket.IO", category: "backend", level: "intermediate" },
  { id: "11", name: "PostgreSQL / MySQL / SQLite", category: "backend", level: "intermediate" },
  { id: "12", name: "PHP", category: "backend", level: "intermediate" },
  { id: "13", name: "WordPress", category: "backend", level: "intermediate" },
  { id: "14", name: "Python", category: "backend", level: "intermediate" },

  // Tools
  { id: "15", name: "Git", category: "tools", level: "advanced" },
  { id: "16", name: "Tests : Jest, Vitest, Playwright", category: "tools", level: "advanced", translations: { en: { name: "Testing: Jest, Vitest, Playwright" } } },
  { id: "17", name: "Docker", category: "tools", level: "intermediate" },
  { id: "18", name: "CI/CD", category: "tools", level: "intermediate" },
  {
    id: "19",
    name: "Intelligence Artificielle",
    category: "tools",
    level: "intermediate",
    translations: { en: { name: "Artificial Intelligence" } },
  },
  {
    id: "20",
    name: "Maintenance & Support",
    category: "tools",
    level: "intermediate",
    translations: { en: { name: "Maintenance & Support" } },
  },
];
