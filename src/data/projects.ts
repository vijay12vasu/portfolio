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
      'Offline-first Windows 11 desktop AI companion (29,000+ lines of Python) engineered across modular perception, memory, cognition, and execution stages. Routes locally via Ollama and llama.cpp with optional cloud fallback and safety-gated Windows automation.',
    cardHighlights: [
      'Modular 4-stage pipeline & hybrid Ollama, llama.cpp, Groq, Gemini, Cerebras router',
      'SQLite FTS5 Ebbinghaus memory, secret redaction & local-only attachment vault',
      'Safety-gated Windows OS controls · 664 automated tests passing',
    ],
    aura: 'amber-indigo',
    primaryTech: ['Python', 'PySide6', 'Ollama', 'llama.cpp', 'SQLite'],
    tech: ['Python', 'PySide6', 'Ollama', 'llama.cpp', 'SQLite'],
    highlights: [
      '29,000+ lines of Python across modular perception, memory, cognition, and execution pipeline stages',
      'Local-first word-by-word streaming through Ollama and llama.cpp, with optional fallback to Groq, Gemini, or Cerebras',
      'SQLite FTS5 memory engine with importance encoding, Ebbinghaus decay, recall reinforcement, and 24h cross-session continuity',
      'Safety rails: confirmation gate for destructive actions, protected system directories, secret redaction, and strict local-only attachments',
      'Windows 11 (ARM64/x64) OS controls (brightness, volume, Wi-Fi, Bluetooth, file operations) via centralized ToolExecutor · 664 passing tests',
    ],
    github: 'https://github.com/vijay12vasu/Echo',
    architectureCaption: 'System architecture',
    layers: [
      {
        id: 'top',
        step: '01',
        slabTitle: 'Desktop & Safety Gates',
        slabSpec: 'PySide6 UI · Confirmation Gate · Windows OS Controls',
        planeLabel: 'UI & Execution',
        zDepth: 78,
        title: 'PySide6 + ToolExecutor Safety Layer',
        subtitle: 'Perception & execution stages on Windows 11 ARM64/x64',
        items: ['Brightness, volume, Wi-Fi, Bluetooth', 'Protected system directories', 'Destructive-action confirmation'],
      },
      {
        id: 'core',
        step: '02',
        slabTitle: 'Cognition & Hybrid Router',
        slabSpec: 'Ollama · llama.cpp · Optional Cloud Fallback',
        planeLabel: 'Inference Layer',
        zDepth: 48,
        title: 'Hybrid AI Router',
        subtitle: 'Local Ollama & llama.cpp · optional Groq, Gemini, Cerebras',
        items: ['Local-first inference', 'Opt-in cloud fallback', 'Token streaming'],
      },
      {
        id: 'base',
        step: '03',
        slabTitle: 'Memory & Privacy Vault',
        slabSpec: 'SQLite FTS5 · Secret Redaction · Local Vault',
        planeLabel: 'Memory & Privacy',
        zDepth: 18,
        title: 'SQLite FTS5 & Local Vault',
        subtitle: 'Secret redaction & files strictly on disk',
        items: ['Ebbinghaus decay', 'Recall reinforcement', '24h continuity'],
      },
    ],
    caseStudy: {
      overview:
        'Echo v1.1.0 is an offline-first desktop AI companion (29,000+ lines of Python 3.14 & PySide6) for Windows 11 (ARM64/x64) built across perception, memory, cognition, and execution stages. Inference, memory, and attachments stay local by default with optional Groq, Gemini, or Cerebras fallback.',
      architecture:
        'Perception & silent PySide6 interface → Cognition & hybrid router (Ollama/llama.cpp locally, optional Groq/Gemini/Cerebras fallback) → SQLite FTS5 memory store (importance encoding, Ebbinghaus decay, 24h continuity, secret redaction, local-only attachment vault) → Execution via confirmation-gated ToolExecutor controlling system directories and Windows OS settings.',
      direction:
        'Enforce strict defense-in-depth for desktop automation: confirmation gates before destructive operations, protected OS directory boundaries, secret redaction, and local-only attachment handling.',
      state:
        'Shipped v1.1.0 on GitHub with 29,000+ lines of Python and 664 passing automated tests across unit, integration, and regression suites.',
      learning:
        'Built modular perception/memory/cognition/execution boundaries, Ebbinghaus decay queries in SQLite FTS5, Windows OS control guardrails, and non-blocking streaming in PySide6.',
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
      'Centralized student achievement platform (SIH FSJ28-INTERN-057) spanning 25+ responsive screens, 30+ OpenAPI-documented REST endpoints, JWT/BCrypt RBAC across 4 roles, NAAC/NBA PDF export, and FastAPI ML activity scoring.',
    cardHighlights: [
      '25+ responsive screens & 30+ OpenAPI REST endpoints across Spring Boot & FastAPI',
      'JWT + BCrypt RBAC, Apache Tika file validation & zero-PII Employer isolation',
      'FastAPI ML activity scoring · 18 Maven & 5 Playwright E2E tests',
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
      '25+ responsive screens and analytics dashboards built with React 19, Vite 8, Tailwind CSS, and Recharts',
      '30+ OpenAPI-documented REST endpoints across Java 21 / Spring Boot 4.1 microservices (Gateway + Eureka) and Python FastAPI ML scoring',
      'JWT authentication, BCrypt password hashing, and 4-role RBAC isolating Student, Faculty, Admin, and zero-PII verified-only Employer workflows',
      'Apache Tika certificate validation with owner-bound file storage, filtered NAAC/NBA PDF reporting, and turnkey PowerShell setup scripts',
      '18/18 Maven backend tests and 5/5 Playwright 4-role E2E browser tests passing locally',
    ],
    github: 'https://github.com/vijay12vasu/EduTrack',
    releaseUrl: 'https://github.com/vijay12vasu/EduTrack/releases/tag/v1.0.0',
    architectureCaption: 'System architecture',
    layers: [
      {
        id: 'top',
        step: '01',
        slabTitle: '25+ Screen Web Portal',
        slabSpec: 'React 19 · Tailwind · Recharts · 4-Role Dashboards',
        planeLabel: 'Client Portal',
        zDepth: 78,
        title: '4-Role React 19 Portal (25+ Screens)',
        subtitle: 'Student · Faculty · Admin · Employer analytics & NAAC/NBA PDF',
        items: ['25+ responsive screens', 'Analytics dashboards', 'NAAC/NBA PDF export'],
      },
      {
        id: 'core',
        step: '02',
        slabTitle: '30+ OpenAPI Services & RBAC',
        slabSpec: 'Gateway · Eureka · JWT + BCrypt · Apache Tika',
        planeLabel: 'Service & Security Layer',
        zDepth: 48,
        title: 'Spring Cloud Gateway :8080 · Eureka · RBAC',
        subtitle: 'Java 21 / Spring Boot 4.1 User & Activity APIs (OpenAPI)',
        items: ['30+ OpenAPI endpoints', 'JWT + BCrypt RBAC', 'Apache Tika validation'],
      },
      {
        id: 'base',
        step: '03',
        slabTitle: 'MongoDB & FastAPI ML',
        slabSpec: 'MongoDB · FastAPI RandomForest :8000 · Zero-PII',
        planeLabel: 'Data & Scoring',
        zDepth: 18,
        title: 'MongoDB + FastAPI RandomForest :8000',
        subtitle: 'scikit-learn RandomForestRegressor · Owner-bound storage',
        items: ['Automated ML scoring', 'Zero-PII Employer view', 'Turnkey Windows scripts'],
      },
    ],
    caseStudy: {
      overview:
        'EduTrack v1.0.0 (SIH FSJ28-INTERN-057, Karpagam College of Engineering) is a centralized student achievement platform delivering 25+ responsive screens, 30+ OpenAPI-documented REST endpoints, JWT/BCrypt RBAC, certificate verification, and ML portfolio scoring across Student, Faculty, Admin, and Employer roles.',
      architecture:
        'React 19, Vite 8, Tailwind CSS, and Recharts frontend (25+ screens) → Spring Cloud Gateway (:8080) and Eureka (:8761) → Java 21 / Spring Boot 4.1 User and Activity services (30+ OpenAPI endpoints, JWT + BCrypt RBAC, Apache Tika file validation, owner-bound storage, filtered NAAC/NBA PDF export) + Python FastAPI (:8000) scikit-learn RandomForestRegressor → MongoDB.',
      direction:
        'Enforce JWT + BCrypt RBAC across all 4 roles, restrict Employer accounts to verified zero-PII records, validate certificates with Apache Tika into owner-bound storage, and ship turnkey PowerShell setup scripts.',
      state:
        'Tagged v1.0.0 on GitHub with 18/18 Maven backend tests and 5/5 Playwright 4-role E2E browser tests passing locally. No live cloud deployment is claimed.',
      learning:
        'Designed OpenAPI-documented microservices with Spring Cloud Gateway and Eureka, JWT/BCrypt RBAC isolation, Apache Tika file inspection, FastAPI ML scoring integration, and Playwright E2E coverage.',
    },
  },
];
