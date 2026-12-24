export type SkillStatus = 'WORKING WITH' | 'LEARNING' | 'BUILDING WITH' | 'EXPLORING';

export interface SkillItem {
  name: string;
  status: SkillStatus;
}

export interface SkillCategory {
  domain: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    domain: "CORE",
    skills: [
      { name: "Java", status: "WORKING WITH" },
      { name: "Python", status: "WORKING WITH" },
      { name: "JavaScript", status: "WORKING WITH" },
      { name: "C++", status: "WORKING WITH" },
      { name: "SQL", status: "WORKING WITH" }
    ]
  },
  {
    domain: "BACKEND & WEB",
    skills: [
      { name: "Spring Boot", status: "WORKING WITH" },
      { name: "FastAPI", status: "WORKING WITH" },
      { name: "Node.js", status: "WORKING WITH" },
      { name: "React", status: "WORKING WITH" },
      { name: "Tailwind CSS", status: "WORKING WITH" }
    ]
  },
  {
    domain: "DATA & AI",
    skills: [
      { name: "MongoDB", status: "WORKING WITH" },
      { name: "SQLite", status: "WORKING WITH" },
      { name: "MySQL", status: "WORKING WITH" },
      { name: "Ollama", status: "WORKING WITH" },
      { name: "llama.cpp", status: "WORKING WITH" },
      { name: "PySide6", status: "WORKING WITH" }
    ]
  },
  {
    domain: "SECURITY & SYSTEMS",
    skills: [
      { name: "JWT / RBAC", status: "WORKING WITH" },
      { name: "CCNA Networking", status: "WORKING WITH" },
      { name: "System Design", status: "LEARNING" }
    ]
  }
];

export const learningPath = [
  {
    stage: "FOUNDATIONS",
    focus: "Programming + CS"
  },
  {
    stage: "PROBLEM SOLVING",
    focus: "DSA"
  },
  {
    stage: "SOFTWARE",
    focus: "Java + Full Stack"
  },
  {
    stage: "INTERFACES",
    focus: "React + Web"
  },
  {
    stage: "INTELLIGENCE",
    focus: "AI / LLM systems"
  },
  {
    stage: "SYSTEM BUILDING",
    focus: "Applied AI"
  }
];
