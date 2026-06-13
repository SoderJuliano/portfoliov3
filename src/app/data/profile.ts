/**
 * Dados do perfil — edite aqui para atualizar o conteúdo do site
 * sem mexer nos componentes.
 */

export const LINKS = {
  github: 'https://github.com/SoderJuliano',
  githubWork: 'https://github.com/Juliano-Soder',
  // TODO(Juliano): confirme a URL do seu LinkedIn
  linkedin: 'https://www.linkedin.com/in/juliano-soder',
  email: 'julianosoder.js@gmail.com',
  portfolioV1: 'https://julianoportfolio.netlify.app',
  portfolioV2: 'https://juliano-soder.netlify.app',
} as const;

/**
 * Backend (Oracle) que dispara o email de contato.
 * Rota: POST {endpoint}/{destinatario}/{mensagem}/{assunto} — cada segmento
 * é codificado com encodeURIComponent. Resposta esperada: 201 { success: true }.
 */
export const CONTACT_ENDPOINT = 'https://abra-api.top/email/send-email';

export interface SkillCategory {
  /** chave de tradução do título da categoria */
  labelKey: 'skills.backend' | 'skills.frontend' | 'skills.devops' | 'skills.database' | 'skills.mobile';
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  { labelKey: 'skills.backend', skills: ['Java', 'Spring Boot', 'Python', 'Node.js'] },
  { labelKey: 'skills.frontend', skills: ['Angular', 'React', 'TypeScript', 'JavaScript'] },
  { labelKey: 'skills.devops', skills: ['Docker', 'Kubernetes', 'AWS'] },
  { labelKey: 'skills.database', skills: ['PostgreSQL', 'MongoDB', 'Redis'] },
  { labelKey: 'skills.mobile', skills: ['Android (Java)', 'Qt / C++'] },
];

export interface ExperienceItem {
  roleKey: 'exp.gcb.role' | 'exp.fs.role';
  company: string | null; // null = usa chave de tradução companyKey
  companyKey?: 'exp.fs.company';
  period: string;
  descKey: 'exp.gcb.desc' | 'exp.fs.desc';
  current: boolean;
  link?: string;
}

// TODO(Juliano): ajuste os períodos e adicione experiências anteriores
export const EXPERIENCE: ExperienceItem[] = [
  {
    roleKey: 'exp.gcb.role',
    company: 'Grupo Casas Bahia',
    period: '2022 — ',
    descKey: 'exp.gcb.desc',
    current: true,
    link: 'https://github.com/Juliano-Soder',
  },
  {
    roleKey: 'exp.fs.role',
    company: null,
    companyKey: 'exp.fs.company',
    period: '2019 — 2022',
    descKey: 'exp.fs.desc',
    current: false,
    link: 'https://github.com/SoderJuliano?tab=repositories',
  },
];

/**
 * Projetos em destaque — lista curada (não puxa mais da API do GitHub).
 * `language` é o bucket usado no filtro e na cor do "dot";
 * `tech` são os badges exibidos no card.
 */
export interface Project {
  name: string;
  description: { pt: string; en: string };
  language: string;
  tech: string[];
  repo: string;
  live?: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'helper-node',
    description: {
      pt: 'Aplicação desktop construída com Electron e Node.js.',
      en: 'Desktop application built with Electron and Node.js.',
    },
    language: 'JavaScript',
    tech: ['Electron', 'Node.js'],
    repo: 'https://github.com/SoderJuliano/helper-node',
  },
  {
    name: 'ask-chat',
    description: {
      pt: 'Clone de chat de IA no estilo ChatGPT, em HTML e JavaScript puro.',
      en: 'ChatGPT-style AI chat clone, in vanilla HTML and JavaScript.',
    },
    language: 'JavaScript',
    tech: ['HTML', 'JS'],
    repo: 'https://github.com/SoderJuliano/ask-chat',
    live: 'https://ask-chat.netlify.app/',
  },
  {
    name: 'offline-music-player',
    description: {
      pt: 'Player de música offline construído em Vue.',
      en: 'Offline music player built with Vue.',
    },
    language: 'Vue',
    tech: ['Vue'],
    repo: 'https://github.com/SoderJuliano/offline-music-player',
  },
  {
    name: 'pikachu',
    description: {
      pt: 'API em Java com arquitetura hexagonal (ports & adapters).',
      en: 'Java API with hexagonal architecture (ports & adapters).',
    },
    language: 'Java',
    tech: ['Java', 'Hexagonal'],
    repo: 'https://github.com/SoderJuliano/pikachu',
  },
  {
    name: 'anota',
    description: {
      pt: 'Aplicação desktop em Java para anotações.',
      en: 'Java desktop notes application.',
    },
    language: 'Java',
    tech: ['Java', 'Desktop'],
    repo: 'https://github.com/SoderJuliano/anota',
  },
  {
    name: 'dragonite',
    description: {
      pt: 'Primeira versão do pikachu — a base que evoluiu para a arquitetura hexagonal.',
      en: 'First version of pikachu — the base that evolved into the hexagonal architecture.',
    },
    language: 'Java',
    tech: ['Java'],
    repo: 'https://github.com/SoderJuliano/dragonite',
  },
  {
    name: 'moon',
    description: {
      pt: 'Estudo de objetos 3D na web com Three.js e WebGL.',
      en: 'Web 3D objects study with Three.js and WebGL.',
    },
    language: 'JavaScript',
    tech: ['Three.js', 'WebGL'],
    repo: 'https://github.com/SoderJuliano/moon',
  },
  {
    name: 'cv',
    description: {
      pt: 'Currículo online feito com HTML, CSS e JavaScript puro.',
      en: 'Online résumé built with vanilla HTML, CSS and JavaScript.',
    },
    language: 'JavaScript',
    tech: ['HTML', 'CSS', 'JS'],
    repo: 'https://github.com/SoderJuliano/cv',
  },
];
