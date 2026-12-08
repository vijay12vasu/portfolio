export interface ArchitectureLayerNode {
  id: 'top' | 'core' | 'base';
  step: string;
  slabTitle: string;
  slabSpec: string;
  planeLabel: string;
  zDepth: number;
  title: string;
  subtitle: string;
  items: string[];
}

export interface Project {
  id: string;
  indexLabel: string;
  domainLabel: string;
  title: string;
  version: string;
  subtitle: string;
  summary: string;
  cardHighlights: string[];
  aura: 'amber-indigo' | 'cobalt-emerald';
  primaryTech: string[];
  tech: string[];
  highlights: string[];
  github: string;
  releaseUrl?: string;
  layers: ArchitectureLayerNode[];
  architectureCaption: string;
  caseStudy: {
    overview: string;
    architecture: string;
    direction: string;
    state: string;
    learning: string;
  };
}

export const projects: Project[] = [
  {
    id: 'echo',
    indexLabel: '01',
    domainLabel: 'Windows Desktop AI',
    title: 'Echo',
    version: 'v1.1.0',
    subtitle: 'Offline-first personal AI desktop companion',
    summary:
      'Offline-first personal AI desktop companion for Windows 11 built for local LLM inference, persistent memory, and safe OS control. Runs without internet via Ollama and llama.cpp, with optional cloud fallback when online.',
    cardHighlights: [
      'Hybrid routing across Ollama, llama.cpp, Groq, Gemini & Cerebras',
      'SQLite FTS5 memory with Ebbinghaus decay & local-only attachment vault',
      'Centralized ToolExecutor OS control · 664 automated tests passing',
    ],
    aura: 'amber-indigo',
    primaryTech: ['Python', 'PySide6', 'Ollama', 'llama.cpp', 'SQLite'],
    tech: ['Python', 'PySide6', 'Ollama', 'llama.cpp', 'SQLite'],
    highlights: [
      'Local-first word-by-word streaming through Ollama and llama.cpp, with optional fallback to Groq, Gemini, or Cerebras',
      'Human-brain memory engine in SQLite FTS5 using importance encoding, Ebbinghaus decay, recall reinforcement, and 24h cross-session continuity',
      'Strict local-only attachment privacy — files never leave the device',
      'Safe Windows 11 (ARM64/x64) OS automation routed through a centralized ToolExecutor inside a silent text-only PySide6 interface',
      '664 passing automated tests across unit, integration, and regression suites',
    ],
    github: 'https://github.com/vijay12vasu/Echo',
    architectureCaption: 'Interactive architecture · not a screenshot',
    layers: [
      {
        id: 'top',
        step: '01',
        slabTitle: 'Desktop & Control',
        slabSpec: 'PySide6 Silent UI · Windows ToolExecutor',
        planeLabel: 'UI & Desktop Tools',
        zDepth: 78,
        title: 'PySide6 UI + ToolExecutor',
        subtitle: 'Windows 11 ARM64/x64 · silent text-only interface',
        items: ['Word-by-word streaming', 'Centralized ToolExecutor', 'Safe OS actions'],
      },
      {
        id: 'core',
        step: '02',
        slabTitle: 'Hybrid AI Router',
        slabSpec: 'Ollama · llama.cpp · Cloud Fallback',
        planeLabel: 'Inference Layer',
        zDepth: 48,
        title: 'Hybrid Router',
        subtitle: 'Ollama & llama.cpp · optional Groq, Gemini, Cerebras',
        items: ['Local-first inference', 'Opt-in cloud fallback', 'Token streaming'],
      },
      {
        id: 'base',
        step: '03',
        slabTitle: 'Memory & Privacy',
        slabSpec: 'SQLite FTS5 · Local Attachment Vault',
        planeLabel: 'Memory & Storage',
        zDepth: 18,
        title: 'SQLite FTS5 & Local Vault',
        subtitle: 'Files never leave the device',
        items: ['Ebbinghaus decay', 'Recall reinforcement', '24h continuity'],
      },
    ],
    caseStudy: {
      overview:
        'Echo v1.1.0 is an offline-first desktop companion for Windows 11 (ARM64/x64) written in Python 3.14 and PySide6. Inference, memory, and attached files remain local by default, with optional cloud fallback to Groq, Gemini, or Cerebras when enabled.',
      architecture:
        'Silent text-only PySide6 interface and centralized ToolExecutor → Hybrid model router (Ollama and llama.cpp locally, optional Groq/Gemini/Cerebras fallback) → SQLite FTS5 memory store with importance encoding, Ebbinghaus decay, recall reinforcement, 24h continuity, and local-only attachment storage.',
      direction:
        'Keep every file attachment strictly on disk, constrain Windows automation behind one centralized ToolExecutor, and strip away noisy UI chrome in favor of quiet text.',
      state:
        'Shipped v1.1.0 on GitHub with 664 passing automated tests across unit, integration, and regression suites.',
      learning:
        'Built stateful decay and recall-reinforcement queries in SQLite FTS5, desktop tool boundaries in Python, and non-blocking streaming loops inside PySide6.',
    },
  },
  {
    id: 'edutrack',
    indexLabel: '02',
    domainLabel: 'Student Achievement Platform',
    title: 'EduTrack',
    version: 'v1.0.0',
    subtitle: 'Centralized student achievement management platform',
    summary:
      'Centralized student achievement platform built for SIH FSJ28-INTERN-057 with faculty certificate verification, NAAC/NBA reporting, and ML portfolio scoring. Separates Student, Faculty, Admin, and zero-PII Employer workflows across Spring Boot microservices.',
    cardHighlights: [
      'React 19 + Spring Cloud Gateway, Eureka, MongoDB & FastAPI ML',
      'Apache Tika certificate validation & zero-PII Employer isolation',
      'Turnkey Windows setup scripts · 18 Maven & 5 Playwright E2E tests',
    ],
    aura: 'cobalt-emerald',
    primaryTech: ['React', 'Spring Boot', 'MongoDB', 'FastAPI', 'scikit-learn'],
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Java',
      'Spring Boot',
      'MongoDB',
      'FastAPI',
      'scikit-learn',
      'Playwright',
    ],
    highlights: [
      'SIH FSJ28-INTERN-057 (Karpagam College of Engineering) across React 19, Vite 8, Tailwind CSS, Recharts, Java 21, Spring Boot 4.1, MongoDB, and FastAPI',
      '4-role workflows across Student, Faculty, Admin, and zero-PII verified-only Employer isolation',
      'Apache Tika certificate validation with owner-bound file storage and filtered NAAC/NBA PDF reporting',
      'Spring Cloud Gateway + Eureka discovery + FastAPI scikit-learn (RandomForestRegressor) scoring with turnkey PowerShell setup/run scripts',
      '18/18 Maven backend tests and 5/5 Playwright 4-role E2E browser tests passing locally',
    ],
    github: 'https://github.com/vijay12vasu/EduTrack',
    releaseUrl: 'https://github.com/vijay12vasu/EduTrack/releases/tag/v1.0.0',
    architectureCaption: 'Interactive architecture · not a screenshot',
    layers: [
      {
        id: 'top',
        step: '01',
        slabTitle: '4-Role Web Portal',
        slabSpec: 'React 19 · Student · Faculty · Admin · Employer',
        planeLabel: 'Client Portal',
        zDepth: 78,
        title: '4-Role React 19 Portal',
        subtitle: 'Vite 8 · Tailwind CSS · Recharts · NAAC/NBA PDF',
        items: ['Student', 'Faculty', 'Admin', 'Employer'],
      },
      {
        id: 'core',
        step: '02',
        slabTitle: 'Spring Microservices',
        slabSpec: 'Gateway · Eureka · User & Activity APIs',
        planeLabel: 'Service Routing',
        zDepth: 48,
        title: 'Gateway :8080 · Eureka · Spring Boot',
        subtitle: 'Java 21 · Spring Boot 4.1 User & Activity Services',
        items: ['Spring Cloud Gateway', 'Apache Tika validation', 'Owner-bound storage'],
      },
      {
        id: 'base',
        step: '03',
        slabTitle: 'Data & ML Scoring',
        slabSpec: 'MongoDB · FastAPI RandomForest',
        planeLabel: 'Data & Scoring',
        zDepth: 18,
        title: 'MongoDB + FastAPI RandomForest :8000',
        subtitle: 'scikit-learn RandomForestRegressor · Turnkey PowerShell setup',
        items: ['MongoDB', 'Zero-PII Employer view', 'FastAPI ML :8000'],
      },
    ],
    caseStudy: {
      overview:
        'EduTrack v1.0.0 (SIH FSJ28-INTERN-057, Karpagam College of Engineering) is a student achievement verification and reporting platform across Student, Faculty, Admin, and Employer roles.',
      architecture:
        'React 19, Vite 8, Tailwind CSS, and Recharts frontend → Spring Cloud Gateway (:8080) and Eureka (:8761) → Java 21 / Spring Boot 4.1 User and Activity services (Apache Tika file validation, owner-bound storage, filtered NAAC/NBA PDF export) plus Python FastAPI (:8000) with scikit-learn RandomForestRegressor → MongoDB.',
      direction:
        'Keep Employer accounts isolated to verified, zero-PII records, inspect uploaded certificates with Apache Tika before saving owner-bound files, and ship turnkey PowerShell scripts for local setup and startup.',
      state:
        'Tagged v1.0.0 on GitHub with 18/18 Maven backend tests and 5/5 Playwright 4-role E2E browser tests passing locally. No live cloud deployment is claimed.',
      learning:
        'Worked through service discovery and gateway routing in Spring Boot 4.1, zero-PII role isolation, Apache Tika file inspection, FastAPI scoring integration, and Playwright end-to-end verification.',
    },
  },
];
