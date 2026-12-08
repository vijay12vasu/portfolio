export interface JourneyStage {
  title: string;
  category: string;
  status: 'PAST' | 'CURRENT' | 'FUTURE';
  technologies: string[];
  description: string;
}

export const journey: JourneyStage[] = [
  {
    title: "Started",
    category: "2024",
    status: "PAST",
    technologies: ["C", "C++", "Java Foundations"],
    description: "Started C, C++, and Java at Karpagam College of Engineering (2024–2028)."
  },
  {
    title: "Explored",
    category: "EARLY 2025",
    status: "PAST",
    technologies: ["HTML", "CSS", "JavaScript"],
    description: "Moved from terminal apps to web interfaces with HTML, CSS, and JavaScript."
  },
  {
    title: "Built",
    category: "MID 2025",
    status: "PAST",
    technologies: ["React", "Spring Boot", "MongoDB"],
    description: "Built EduTrack's first version, pairing React with Spring Boot and MongoDB."
  },
  {
    title: "Learned",
    category: "LATE 2025",
    status: "PAST",
    technologies: ["System Design", "SQL"],
    description: "Focused on relational modeling, SQL queries, and cleaner service boundaries."
  },
  {
    title: "Explored AI",
    category: "SEPTEMBER 2026",
    status: "PAST",
    technologies: ["Python", "Local LLMs", "DSA", "Java"],
    description: "Third year (5th sem): Java data structures alongside local Python LLM inference."
  },
  {
    title: "Shipped",
    category: "DECEMBER 2026",
    status: "CURRENT",
    technologies: ["EduTrack v1.0.0", "Echo v1.1.0", "PySide6", "Spring Boot 4.1"],
    description: "Shipped EduTrack v1.0.0 (18 Maven, 5 E2E) and Echo v1.1.0 (664 tests)."
  }
];
