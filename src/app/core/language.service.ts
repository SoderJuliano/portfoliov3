import { Injectable, computed, signal } from '@angular/core';

export type Lang = 'pt' | 'en';

const DICT = {
  pt: {
    'nav.about': 'Sobre',
    'nav.skills': 'Skills',
    'nav.experience': 'Experiência',
    'nav.projects': 'Projetos',
    'nav.contact': 'Contato',

    'hero.greeting': '$ whoami',
    'hero.role': 'Software Engineer',
    'hero.tagline':
      'Construo aplicações completas, do backend em Java ao frontend em Angular e React, com foco em performance e experiência.',
    'hero.cta.projects': 'Ver projetos',
    'hero.cta.github': 'GitHub',
    'hero.scroll': 'scroll',

    'about.label': '01 // sobre',
    'about.title': 'Sobre mim',
    'about.p1':
      'Sou Software Engineer no Grupo Casas Bahia, onde trabalho com sistemas de larga escala no e-commerce brasileiro. Atuo full stack: Java e Spring Boot no backend, Angular e React no frontend.',
    'about.p2':
      'Gosto de código limpo, arquitetura bem pensada e interfaces que respondem rápido. Este portfolio é a terceira versão — cada uma marca uma fase da minha evolução como dev.',
    'about.location': 'Santa Catarina, Brasil',
    'about.company': 'Grupo Casas Bahia',
    'about.role': 'Full Stack · Java & Angular',
    'about.timeline.title': 'A jornada dos portfolios',
    'about.v1': 'Primeiro portfolio, em Angular. O começo de tudo.',
    'about.v2': 'Segunda versão, com slider de fotos e novo visual.',
    'about.v3': 'Você está aqui. Angular 22, signals e zoneless.',

    'skills.label': '02 // stack',
    'skills.title': 'Tecnologias',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend',
    'skills.devops': 'DevOps & Cloud',
    'skills.database': 'Banco de Dados',
    'skills.mobile': 'Mobile',

    'exp.label': '03 // trajetória',
    'exp.title': 'Experiência',
    'exp.current': 'atual',
    'exp.gcb.role': 'Software Engineer',
    'exp.gcb.desc':
      'Desenvolvimento full stack em um dos maiores e-commerces do Brasil. Microsserviços em Java e Spring Boot, frontends em Angular, integração contínua e cloud.',
    'exp.fs.role': 'Desenvolvedor Full Stack',
    'exp.fs.company': 'Projetos próprios & freelance',
    'exp.fs.desc':
      'Aplicações web completas para clientes e projetos open source: APIs REST, SPAs, automações e deploys em cloud.',

    'projects.label': '04 // trabalhos',
    'projects.title': 'Projetos',
    'projects.all': 'Todos',
    'projects.live': 'Live',
    'projects.code': 'Código',
    'projects.loading': 'Buscando repositórios no GitHub...',
    'projects.more': 'Ver todos no GitHub',

    'contact.label': '05 // contato',
    'contact.title': 'Vamos conversar',
    'contact.text':
      'Aberto a novas oportunidades, colaborações e bons papos sobre tecnologia. Me chama em qualquer canal ou manda uma mensagem direto por aqui.',
    'contact.name': 'Nome',
    'contact.email': 'Email',
    'contact.message': 'Mensagem',
    'contact.send': 'Enviar mensagem',
    'contact.sending': 'Enviando...',
    'contact.success': 'Mensagem enviada. Obrigado, respondo em breve.',
    'contact.error': 'Algo falhou no envio. Tenta de novo ou me chama por email.',

    'footer.made': 'Feito com café e Java por Juliano Soder',
    'footer.history': 'Versões anteriores:',
  },
  en: {
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',

    'hero.greeting': '$ whoami',
    'hero.role': 'Software Engineer',
    'hero.tagline':
      'I build complete applications, from Java backends to Angular and React frontends, focused on performance and experience.',
    'hero.cta.projects': 'View projects',
    'hero.cta.github': 'GitHub',
    'hero.scroll': 'scroll',

    'about.label': '01 // about',
    'about.title': 'About me',
    'about.p1':
      "I'm a Software Engineer at Grupo Casas Bahia, working on large-scale systems for Brazilian e-commerce. I work full stack: Java and Spring Boot on the backend, Angular and React on the frontend.",
    'about.p2':
      'I care about clean code, well-thought-out architecture and interfaces that respond fast. This portfolio is the third version — each one marks a phase of my evolution as a dev.',
    'about.location': 'Santa Catarina, Brazil',
    'about.company': 'Grupo Casas Bahia',
    'about.role': 'Full Stack · Java & Angular',
    'about.timeline.title': 'The portfolio journey',
    'about.v1': 'First portfolio, built with Angular. Where it all began.',
    'about.v2': 'Second version, with a photo slider and a new look.',
    'about.v3': 'You are here. Angular 22, signals and zoneless.',

    'skills.label': '02 // stack',
    'skills.title': 'Technologies',
    'skills.backend': 'Backend',
    'skills.frontend': 'Frontend',
    'skills.devops': 'DevOps & Cloud',
    'skills.database': 'Databases',
    'skills.mobile': 'Mobile',

    'exp.label': '03 // career',
    'exp.title': 'Experience',
    'exp.current': 'current',
    'exp.gcb.role': 'Software Engineer',
    'exp.gcb.desc':
      'Full stack development at one of the largest e-commerce companies in Brazil. Java and Spring Boot microservices, Angular frontends, CI/CD and cloud.',
    'exp.fs.role': 'Full Stack Developer',
    'exp.fs.company': 'Personal projects & freelance',
    'exp.fs.desc':
      'Complete web applications for clients and open source projects: REST APIs, SPAs, automation and cloud deploys.',

    'projects.label': '04 // work',
    'projects.title': 'Projects',
    'projects.all': 'All',
    'projects.live': 'Live',
    'projects.code': 'Code',
    'projects.loading': 'Fetching repositories from GitHub...',
    'projects.more': 'See all on GitHub',

    'contact.label': '05 // contact',
    'contact.title': "Let's talk",
    'contact.text':
      'Open to new opportunities, collaborations and good tech conversations. Reach me on any channel or send a message right here.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.sending': 'Sending...',
    'contact.success': "Message sent. Thanks, I'll reply soon.",
    'contact.error': 'Something went wrong. Try again or reach me by email.',

    'footer.made': 'Made with coffee and Java by Juliano Soder',
    'footer.history': 'Previous versions:',
  },
} as const;

export type DictKey = keyof (typeof DICT)['pt'];

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly lang = signal<Lang>(this.initialLang());

  private readonly dict = computed(() => DICT[this.lang()]);

  t(key: DictKey): string {
    return this.dict()[key];
  }

  toggle(): void {
    const next: Lang = this.lang() === 'pt' ? 'en' : 'pt';
    this.lang.set(next);
    localStorage.setItem('lang', next);
    document.documentElement.lang = next === 'pt' ? 'pt-BR' : 'en';
  }

  private initialLang(): Lang {
    const saved = localStorage.getItem('lang');
    if (saved === 'pt' || saved === 'en') return saved;
    return navigator.language?.startsWith('pt') ? 'pt' : 'en';
  }
}
