// Textos fixos da interface (menu, botões, títulos de seção) em cada idioma.
export const languages = { en: 'EN', es: 'ES', pt: 'PT' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';
export const otherLangs: Lang[] = ['es', 'pt'];
export const htmlLang: Record<Lang, string> = { en: 'en', es: 'es', pt: 'pt-BR' };

export const ui = {
  en: {
    skip: 'Skip to content',
    nav: { home: 'Home', about: 'About', cases: 'Cases', skills: 'Skills', certs: 'Certifications', writing: 'Writing' },
    contact: 'Contact',
    language: 'Language',
    connect: 'Connect on LinkedIn',
    seeCases: 'See case studies',
    whatIWork: 'What I work on',
    caseStudies: 'Case studies',
    livingNote: 'This is a living portfolio. Each case is published once it is backed by public sources or by work I can share.',
    certsInProgress: 'Certifications',
    allCerts: 'All certifications and education →',
    about: 'About',
    aboutDesc: 'About Amanda Andrade Aires: AI Product Manager for financial platforms, with a background in payments, digital assets, product operations and law.',
    experience: 'Experience',
    skillsTitle: 'Skills & tools',
    skillsDesc: 'Tools and methods Amanda Andrade Aires uses every day: AI agents and automation, Jira and Confluence, product methods and payments domains.',
    skillsLead: 'Tools and methods I use every day to work and to build, with or without a certification behind them.',
    certsTitle: 'Certifications & education',
    certsDesc: 'Certifications and education: EXIN PDPE (data protection), INSEAD, Tera, PM3, Pendo, Scrum.org (PSM I, PSPO I), EXIN, ABcripto; postgraduate degrees from PUC-PR and FGV.',
    inProgress: 'In progress',
    exam: 'exam',
    featured: 'Data protection · GDPR-aligned',
    intlBadge: 'International certification',
    languagesLabel: 'Languages',
    verify: 'Verify credential ↗',
    certifications: 'Certifications',
    education: 'Education',
    writingTitle: 'Writing',
    writingDesc: 'Posts and newsletter on payments, digital assets and AI in product work.',
    writingLead: 'I write about payments, digital assets and AI in product work, in Portuguese, for product people in Brazil and Latin America.',
    readNewsletter: 'Read the newsletter',
    postsLinkedIn: 'Posts on LinkedIn',
    casesDesc: 'Case studies in AI workflow automation, product operations, payments, Drex and tokenization.',
    casesLead: 'How I turn market needs, regulation and complex platforms into viable products: understanding the business, organizing the problem, designing the product and its architecture, and going deep into the technical side when the product needs it. Each case shows the challenge, what I did and the results, using only public sources or anonymized material.',
    caseWord: 'Case',
    challenge: 'The challenge',
    whatIDid: 'What I did',
    results: 'Results',
    highlights: 'Highlights',
    readCase: 'Read the case →',
    allCases: '← All case studies',
    writeup: 'Full write-up in progress',
    publicSources: 'Public sources',
    notFound: 'Page not found',
    backHome: 'Back to the home page',
  },
  es: {
    skip: 'Ir al contenido',
    nav: { home: 'Inicio', about: 'Sobre mí', cases: 'Casos', skills: 'Skills', certs: 'Certificaciones', writing: 'Publicaciones' },
    contact: 'Contacto',
    language: 'Idioma',
    connect: 'Conectar en LinkedIn',
    seeCases: 'Ver casos',
    whatIWork: 'En qué trabajo',
    caseStudies: 'Casos',
    livingNote: 'Este es un portafolio vivo. Cada caso se publica cuando está respaldado por fuentes públicas o por trabajo que puedo compartir.',
    certsInProgress: 'Certificaciones',
    allCerts: 'Todas las certificaciones y la formación →',
    about: 'Sobre mí',
    aboutDesc: 'Sobre Amanda Andrade Aires: AI Product Manager para plataformas financieras, con experiencia en pagos, activos digitales, operaciones de producto y derecho.',
    experience: 'Experiencia',
    skillsTitle: 'Skills y herramientas',
    skillsDesc: 'Herramientas y métodos que Amanda Andrade Aires usa a diario: agentes de IA y automatización, Jira y Confluence, métodos de producto y dominios de pagos.',
    skillsLead: 'Herramientas y métodos que uso a diario para trabajar y crear, tenga o no una certificación detrás.',
    certsTitle: 'Certificaciones y formación',
    certsDesc: 'Certificaciones y formación: EXIN PDPE (protección de datos), INSEAD, Tera, PM3, ABcripto, Scrum.org; posgrados en PUC-PR y FGV.',
    inProgress: 'En curso',
    exam: 'examen',
    featured: 'Protección de datos · alineado al RGPD',
    intlBadge: 'Certificación internacional',
    languagesLabel: 'Idiomas',
    verify: 'Verificar credencial ↗',
    certifications: 'Certificaciones',
    education: 'Formación',
    writingTitle: 'Publicaciones',
    writingDesc: 'Publicaciones y newsletter sobre pagos, activos digitales e IA en el trabajo de producto.',
    writingLead: 'Escribo sobre pagos, activos digitales e IA en el trabajo de producto, en portugués, para profesionales de producto de Brasil y América Latina.',
    readNewsletter: 'Leer la newsletter',
    postsLinkedIn: 'Publicaciones en LinkedIn',
    casesDesc: 'Casos de automatización de workflows con IA, operaciones de producto, pagos, Drex y tokenización.',
    casesLead: 'Cómo transformo necesidades de mercado, regulación y plataformas complejas en productos viables: entiendo el negocio, organizo el problema, diseño el producto y su arquitectura, y profundizo en lo técnico cuando el producto lo pide. Cada caso muestra el desafío, lo que hice y los resultados, solo con fuentes públicas o material anonimizado.',
    caseWord: 'Caso',
    challenge: 'El desafío',
    whatIDid: 'Lo que hice',
    results: 'Resultados',
    highlights: 'Destacados',
    readCase: 'Leer el caso →',
    allCases: '← Todos los casos',
    writeup: 'Versión completa en preparación',
    publicSources: 'Fuentes públicas',
    notFound: 'Página no encontrada',
    backHome: 'Volver al inicio',
  },
  pt: {
    skip: 'Ir para o conteúdo',
    nav: { home: 'Início', about: 'Sobre', cases: 'Cases', skills: 'Skills', certs: 'Certificações', writing: 'Publicações' },
    contact: 'Contato',
    language: 'Idioma',
    connect: 'Conectar no LinkedIn',
    seeCases: 'Ver cases',
    whatIWork: 'No que eu trabalho',
    caseStudies: 'Cases',
    livingNote: 'Este é um portfólio vivo. Cada case é publicado quando tem fontes públicas ou material que posso compartilhar.',
    certsInProgress: 'Certificações',
    allCerts: 'Todas as certificações e a formação →',
    about: 'Sobre',
    aboutDesc: 'Sobre Amanda Andrade Aires: AI Product Manager em plataformas financeiras, com experiência em pagamentos, ativos digitais, operações de produto e direito.',
    experience: 'Experiência',
    skillsTitle: 'Skills e ferramentas',
    skillsDesc: 'Ferramentas e métodos que Amanda Andrade Aires usa no dia a dia: agentes de IA e automação, Jira e Confluence, métodos de produto e domínios de pagamentos.',
    skillsLead: 'Ferramentas e métodos que uso no dia a dia para trabalhar e criar, com ou sem certificação por trás.',
    certsTitle: 'Certificações e formação',
    certsDesc: 'Certificações e formação: EXIN PDPE (proteção de dados), INSEAD, Tera, PM3, ABcripto, Scrum.org; pós-graduações na PUC-PR e na FGV.',
    inProgress: 'Em andamento',
    exam: 'prova',
    featured: 'Proteção de dados · alinhado ao GDPR',
    intlBadge: 'Certificação internacional',
    languagesLabel: 'Idiomas',
    verify: 'Verificar credencial ↗',
    certifications: 'Certificações',
    education: 'Formação',
    writingTitle: 'Publicações',
    writingDesc: 'Posts e newsletter sobre pagamentos, ativos digitais e IA no trabalho de produto.',
    writingLead: 'Escrevo sobre pagamentos, ativos digitais e IA no trabalho de produto, em português, para quem trabalha com produto no Brasil e na América Latina.',
    readNewsletter: 'Ler a newsletter',
    postsLinkedIn: 'Posts no LinkedIn',
    casesDesc: 'Cases de automação de workflows com IA, operações de produto, pagamentos, Drex e tokenização.',
    casesLead: 'Como transformo necessidades de mercado, regulação e plataformas complexas em produtos viáveis: entendo o negócio, organizo o problema, desenho o produto e sua arquitetura e mergulho no técnico quando o produto pede. Cada case mostra o desafio, o que eu fiz e os resultados, só com fontes públicas ou material anonimizado.',
    caseWord: 'Case',
    challenge: 'O desafio',
    whatIDid: 'O que eu fiz',
    results: 'Resultados',
    highlights: 'Destaques',
    readCase: 'Ler o case →',
    allCases: '← Todos os cases',
    writeup: 'Versão completa em preparação',
    publicSources: 'Fontes públicas',
    notFound: 'Página não encontrada',
    backHome: 'Voltar para o início',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

/** Monta o endereço de uma página no idioma pedido. p começa com "/". */
export function localPath(lang: Lang, p: string) {
  if (lang === defaultLang) return p;
  return p === '/' ? `/${lang}/` : `/${lang}${p}`;
}

/** Tira o prefixo de idioma de um endereço ("/es/cases" vira "/cases"). */
export function stripLang(pathname: string) {
  const m = pathname.match(/^\/(es|pt)(\/.*)?$/);
  if (!m) return pathname || '/';
  return m[2] && m[2] !== '/' ? m[2] : '/';
}

/** Formata "2026-12" como "Dec 2026" / "dic 2026" / "dez. de 2026". */
export function monthYear(lang: Lang, ym: string) {
  const [y, m] = ym.split('-').map(Number);
  if (!y || !m) return ym;
  return new Intl.DateTimeFormat(htmlLang[lang], { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, 1)));
}
