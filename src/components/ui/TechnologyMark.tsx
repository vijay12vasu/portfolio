import type { IconType } from 'react-icons';
import {
  SiC,
  SiCisco,
  SiCplusplus,
  SiCss,
  SiFastapi,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOllama,
  SiPython,
  SiQt,
  SiReact,
  SiScikitlearn,
  SiSpringboot,
  SiSqlite,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';
import { DiJava } from 'react-icons/di';
import { FiBarChart2, FiCheckSquare, FiCpu, FiDatabase, FiGitBranch, FiLock, FiServer, FiTerminal } from 'react-icons/fi';

const technologyIcons: Record<string, IconType> = {
  c: SiC,
  'c++': SiCplusplus,
  java: DiJava,
  python: SiPython,
  html: SiHtml5,
  html5: SiHtml5,
  css: SiCss,
  css3: SiCss,
  javascript: SiJavascript,
  react: SiReact,
  vite: SiVite,
  'tailwind css': SiTailwindcss,
  recharts: FiBarChart2,
  'spring boot': SiSpringboot,
  'node.js': SiNodedotjs,
  mongodb: SiMongodb,
  mysql: SiMysql,
  sqlite: SiSqlite,
  fastapi: SiFastapi,
  pyside6: SiQt,
  ollama: SiOllama,
  'llama.cpp': FiTerminal,
  'scikit-learn': SiScikitlearn,
  playwright: FiCheckSquare,
  sql: FiDatabase,
  dbms: FiDatabase,
  dsa: FiGitBranch,
  'jwt / rbac': FiLock,
  'ccna networking': SiCisco,
  'system design': FiCpu,
  'python/fastapi': SiFastapi,
};

export function TechnologyMark({
  name,
  className = 'h-7 w-7',
}: {
  name: string;
  className?: string;
}) {
  const Icon = technologyIcons[name.trim().toLowerCase()] ?? FiServer;

  return <Icon aria-hidden="true" className={`${className} text-[#111318]`} />;
}
