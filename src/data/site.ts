// =============================================================
// ARQUIVO PRINCIPAL DE EDIÇÃO
// Quase tudo o que aparece no site vem daqui. Edite os textos
// entre aspas e salve. Regra: só entra o que você consegue provar.
// =============================================================

export const site = {
  name: 'Amanda Andrade Aires',
  role: 'AI Product Manager',
  // Linha completa da headline do LinkedIn (aparece no topo da home)
  headline: 'AI Workflow Automation & Product Ops · Payments, Card Networks & Tokenization (Drex)',
  tagline:
    'I’m an AI Product Manager who designs AI workflows for product teams in financial platforms: card processing, payments, digital assets and tokenization. My legal background helps me turn regulatory and technical constraints into requirements engineers can build on.',
  // Usado no Google e nas prévias de link (até ~155 caracteres)
  description:
    'Amanda Andrade Aires, AI Product Manager: AI workflow automation and product ops for financial platforms, payments, card networks and tokenization (Drex).',
  location: 'Brazil · open to remote roles in Latin America, the US and Europe',
  linkedin: 'https://www.linkedin.com/in/amandaandradeaires',
  // Preencha quando tiver: link da newsletter no LinkedIn
  newsletter: '',
  // Preencha quando o repositório público de cases existir
  github: '',
};

// As três frentes da home, na ordem de prioridade dos cargos
export const focusAreas = [
  {
    title: 'AI workflow automation',
    text: 'Built a product team’s AI-assisted workflow three times as tools changed: chat assistant, agents in a work-management tool, and an AI coding agent. PRDs with Mermaid flows and reverse engineering of platform behavior from engineering documents.',
  },
  {
    title: 'Product operations',
    text: 'Upstream process from intake to PRD, process metrics, time saved measured in days and hours, and documentation that works as the team’s source of truth.',
  },
  {
    title: 'Payments, card networks & tokenization',
    text: 'Card processing in around 8 countries, including card scheme mandates; Drex (Brazilian CBDC) and tokenization. Turning regulation into buildable requirements.',
  },
];

// Linha do tempo (página About). Mesmos fatos do LinkedIn.
export const experience = [
  {
    company: 'Getnet',
    role: 'Product Strategy & Operations Specialist',
    period: 'Feb 2026 – present',
    points: [
      'Support product strategy for a card processing platform operating in around 8 countries, covering card scheme mandates and local regulation.',
      'Structure the strategy and roadmap narrative that product leadership presents to stakeholders.',
      'Designed and run the upstream process PMs use to move demands from intake to PRD.',
      'Built the team’s AI-assisted product workflow three times as tools changed, including PRDs with Mermaid flows and reverse engineering of platform behavior from engineering documents and diagrams.',
      'Defined process metrics and measure AI productivity gains in days and hours saved.',
    ],
  },
  {
    company: 'Banco BV',
    role: 'Senior Innovation & Digital Assets Analyst',
    period: 'Apr 2025 – Jan 2026',
    points: [
      'Ran product discoveries on AI and tokenization opportunities for regulated financial products, mainly capital markets and agribusiness credit instruments.',
      'Structured business models within CVM and Central Bank rules, turning innovation ideas into feasible proposals.',
      'Presented and aligned strategy with executives, CTOs and C-level stakeholders.',
    ],
  },
  {
    company: 'TecBan',
    role: 'Senior Product & New Business Analyst · Digital Assets, CBDC, Drex',
    period: 'Jan 2024 – Mar 2025',
    points: [
      'Product owner in a Drex pilot consortium (second phase, agribusiness assets: CPR and green CRA): discovery, requirements, prototypes, agile ceremonies and use-case KPIs.',
      'Product manager and product owner of a Blockchain-as-a-Service platform (B2B and B2B2C): vision, roadmap, client demos, pricing studies, OKRs and KPIs.',
    ],
  },
  {
    company: 'Agrotools',
    role: 'Agile Analyst',
    period: 'Apr 2022 – Jan 2024',
    points: [
      'Coordinated delivery flow for up to seven cross-functional squads across two business units, leading four directly.',
      'Helped define squad metrics (lead time, velocity, throughput) and turned them into insights for leadership.',
    ],
  },
  {
    company: 'VilelaCoelho',
    role: 'Associate Lawyer & Legal Project Manager',
    period: 'Apr 2021 – Apr 2022',
    points: [
      'Legal advice in digital law, contracts and data protection, including technology and digital-asset business models.',
      'Introduced agile practices and Kanban to legal services and created team KPIs.',
    ],
  },
];

// Certificações. status: 'done' (concluída) ou 'in-progress' (em andamento).
// Quando passar numa prova: troque para 'done', apague "target" e
// coloque o link da credencial em "url".
export const certifications = [
  {
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    status: 'in-progress',
    target: 'Dec 2026',
    url: '',
  },
  {
    name: 'Microsoft AI-901',
    issuer: 'Microsoft',
    status: 'in-progress',
    target: 'Dec 2026',
    url: '',
  },
  {
    name: 'Google Cloud Generative AI Leader',
    issuer: 'Google Cloud',
    status: 'in-progress',
    target: 'Jan 2027',
    url: '',
  },
  {
    name: 'AI Product Leaders',
    issuer: 'Tera',
    status: 'done',
    target: '',
    url: '',
  },
  {
    name: 'Admitted to the Brazilian Bar (OAB/SP)',
    issuer: 'Ordem dos Advogados do Brasil',
    status: 'done',
    target: '',
    url: '',
  },
  {
    name: 'CEAV Fundamentos',
    issuer: 'ABcripto',
    status: 'done',
    target: '',
    url: '',
  },
  {
    // CONFERIR: troque pelos nomes exatos dos 2 cursos da INSEAD (ou separe em duas entradas)
    name: 'Blockchain programs (2)',
    issuer: 'INSEAD',
    status: 'done',
    target: '',
    url: '',
  },
  {
    name: 'Digital Product Leadership',
    issuer: 'Tera',
    status: 'done',
    target: '',
    url: '',
  },
  {
    name: 'Digital Product Design',
    issuer: 'Tera',
    status: 'done',
    target: '',
    url: '',
  },
  {
    // CONFERIR: nome exato do curso de pós e ano de conclusão
    name: 'Postgraduate studies in software architecture, data and cybersecurity',
    issuer: 'PUCPR',
    status: 'done',
    target: '',
    url: '',
  },
];
