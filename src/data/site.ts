// =============================================================
// ARQUIVO PRINCIPAL DE EDIÇÃO (versão em inglês)
// As versões em espanhol e português ficam em site.es.ts e site.pt.ts:
// quando mudar um fato aqui, mude também lá.
// Quase tudo o que aparece no site vem daqui. Edite os textos
// entre aspas e salve. Regra: só entra o que você consegue provar.
// =============================================================

export const site = {
  name: 'Amanda Andrade Aires',
  role: 'AI Product Manager',
  // Mesma linha de título do CV (aparece no topo da home)
  headline: 'Payments, Pix & Cards · Generative AI & AI Workflow Automation · Digital Assets & Tokenization',
  tagline:
    'I am a product manager with a business mindset: I start from the market, the customer and what makes a product create value for the business, and I make decisions weighing finance, go‑to‑market, risk and regulation.\nOver ten years of legal and regulatory work widen that view and help me turn rules into requirements engineers can build.\nI go deep into the technical side when the product needs it, across Payments, Cards, Digital Assets and AI, without losing sight of the business. As a product owner, I made the scope calls, including what not to build.',
  // Usado no Google e nas prévias de link (até ~155 caracteres)
  description:
    'Amanda Andrade Aires, AI Product Manager for platform and data-driven products in fintech and payments infrastructure: AI workflows, product ops, Drex and tokenization.',
  location: 'Available for remote and hybrid roles across Europe',
  // Idiomas (aparecem no topo da home, com bandeira)
  languages: [
    { flag: 'gb', name: 'English', level: 'B1+' },
    { flag: 'es', name: 'Spanish', level: 'A2' },
    { flag: 'fr', name: 'French', level: 'learning' },
    { flag: 'nl', name: 'Dutch', level: 'learning' },
    { flag: 'br', name: 'Portuguese', level: 'native' },
  ],
  linkedin: 'https://www.linkedin.com/in/amandaandradeaires',
  // Preencha quando tiver: link da newsletter no LinkedIn
  newsletter: '',
  // Preencha quando o repositório público de cases existir
  github: '',
};

// As três frentes da home, na ordem de prioridade dos cargos
export const focusAreas = [
  {
    title: 'AI Workflow & Process Automation',
    text: 'I have built several AI workflows for a product team, evolving with the tools: GPT, Rovo, Devin, Copilot and Copilot Studio. Day to day I also work with market AI tools such as ChatGPT, Claude, Gemini and Perplexity. The workflows run in production across demand intake, triage with a quality score, spec drafting and duplicate detection, always with human approval.',
  },
  {
    title: 'AI Products',
    text: 'Agents with versioned governance libraries and a domain RAG library, written, versioned and tested, behind a knowledge assistant (Rovo) that must cite its sources. AI quality is measured against human reviewers, not only by adoption.',
  },
  {
    title: 'Platform Products & Product Operations',
    text: 'A demand‑management process that became the official flow, a deterministic data pipeline from Jira, operations and executive hubs, and metrics for the process, the product and the AI itself.',
  },
  {
    title: 'Payments, PIX, Drex, Cards & Digital Assets Products',
    text: 'Product solutions for card processing in 9 countries, including card scheme mandates. In Digital Assets, tokenization of traditional assets, such as agribusiness capital markets securities (green CPR, CRA and CDCA), and of digital and capital markets assets: Drex pilot use cases, the Nexchain Blockchain‑as‑a‑Service platform and a tokenized capital markets security (CDCA).',
  },
];

// Linha do tempo (página About). Mesmos fatos do LinkedIn.
export const experience = [
  {
    company: 'Card processor',
    role: 'Product Strategy & Operations Lead | AI Automation',
    period: 'Feb 2026 – present',
    points: [
      'Lead intake, prioritization and routing of demands from 9 countries to the specialist PMs.',
      'Build product strategy with stakeholders for a card processing platform currently operating in 9 countries: I work with the countries (Latin America and Europe), understand their requests (card scheme mandates, local regulation and requests from clients that are financial institutions) and assess feasibility and whether each request fits the platform scope before routing it to the specialist team.',
      'Structure the strategy and roadmap narrative that product leadership presents to stakeholders.',
      'Co-own the platform’s annual roadmap for countries in Latin America and Europe: scope per market, gaps and release sequencing; I coordinate dependencies with local teams, engineering, architecture and integrators and reflect card scheme mandate decisions in the releases.',
      'Designed, improved and run the upstream process PMs use to move demands from intake to PRD.',
      'Built several AI-assisted product workflows for the team as the tools evolved, including PRDs with flows, BPMN, flowcharts and product management documentation.',
      'Defined process metrics, and measure and keep improving AI productivity gains.',
    ],
  },
  {
    company: 'Banco BV',
    role: 'Senior Digital Assets Product Analyst, Tokenization & Innovation',
    period: 'Apr 2025 – Jan 2026',
    points: [
      'Ran product discoveries on AI and tokenization opportunities for regulated financial products, mainly capital markets and agribusiness credit instruments.',
      'Structured business models within CVM and Central Bank rules, turning innovation ideas into feasible proposals.',
      'Presented and aligned strategy with executives, CTOs and C-level stakeholders.',
    ],
  },
  {
    company: 'TecBan',
    role: 'Senior Business Product Owner, Digital Assets & Tokenization (Drex, Nexchain)',
    period: 'Jan 2024 – Mar 2025',
    points: [
      'Business-side product analyst for Drex pilot use cases (second phase, tokenized agribusiness capital markets securities: green CPR and CRA): BPMN flows, user stories, prototypes with UX/UI and routines with developers.',
      'Product manager / product owner of Nexchain, a Blockchain‑as‑a‑Service platform (B2B and B2B2C), launched in July 2024 with a public MVP run with a partner from December 2024 to January 2025: vision, roadmap, client demos, pricing studies, OKRs and KPIs.',
    ],
  },
  {
    company: 'Agrotools',
    role: 'Agile Delivery Analyst, Engineering Metrics & Flow',
    period: 'Apr 2022 – Jan 2024',
    points: [
      'Worked with seven infrastructure squads (APIs and back-end), four of them every day, supporting four product owners and running developer planning.',
      'Implemented agile metrics in Azure DevOps dashboards, reviewed daily with the squads and weekly with leadership; development lead time fell from about 90 to about 10 days.',
    ],
  },
  {
    company: 'VilelaCoelho',
    role: 'Associate Lawyer, Tech, IP & Digital Assets | Legal Ops',
    period: 'Apr 2021 – Apr 2022',
    points: [
      'Legal consultant on copyright projects for NFTs and the gaming market, plus digital law, contracts and data protection.',
      'Implemented agile legal management at the firm: Kanban workflows, lead time and cycle time, and agile delivery to clients.',
    ],
  },
];

// Certificações. status: 'done' (concluída) ou 'in-progress' (em andamento).
// Quando passar numa prova: troque para 'done', troque "target" pelo ano
// em "year" e cole o link da credencial em "url".
export const certifications = [
  { name: 'Privacy & Data Protection Essentials Certified (PDPE)', issuer: 'EXIN', status: 'done', target: '', year: '', featured: true, badge: 'gdpr', url: 'https://mylogin.exin.nl/?CertificateNumber=6285774.20773018&LastName=Andrade+Aires&ModuleID=630692&PageID=0&ToolName=CertificateCheckTool' },
  { name: 'Professional Scrum Product Owner I (PSPO I)', issuer: 'Scrum.org', status: 'done', target: '', year: '2022', featured: true, badge: 'intl', url: 'https://www.credly.com/users/amanda-priscila-andrade-aires/badges' },
  { name: 'Professional Scrum Master I (PSM I)', issuer: 'Scrum.org', status: 'done', target: '', year: '2022', featured: true, badge: 'intl', url: 'https://www.credly.com/users/amanda-priscila-andrade-aires/badges' },
  { name: 'AI Product Leaders', issuer: 'Tera', status: 'done', target: '', year: '', url: '' },
  { name: 'Blockchain and Business: Applications and Implications', issuer: 'INSEAD (Coursera)', status: 'done', target: '', year: '2025', url: 'https://www.coursera.org/account/accomplishments/verify/6R00PONOD5CF' },
  { name: 'Transacting on the Blockchain', issuer: 'INSEAD (Coursera)', status: 'done', target: '', year: '2025', url: 'https://www.coursera.org/account/accomplishments/verify/AWMAZLT5JILM' },
  { name: 'CEAV Fundamentals (virtual assets specialist)', issuer: 'ABcripto', status: 'done', target: '', year: '2025', url: 'https://drive.google.com/file/d/1hlciTyeUQcDCjG6Gz_fwe-wF8lm3EA0x/view' },
  { name: 'Digital Product Leadership', issuer: 'Tera', status: 'done', target: '', year: '2024', url: 'https://credentials.somostera.com/1beeea13b9f8d95129a4c38088a16658' },
  { name: 'Digital Product Design', issuer: 'Tera', status: 'done', target: '', year: '2024', url: 'https://credentials.somostera.com/eebf37f3a043c64c98ef6ecfe9535cfc' },
  { name: 'Product Management (40h)', issuer: 'PM3', status: 'done', target: '', year: '2023', url: 'https://www.credential.net/da21d23f-6f84-475f-99f3-2fec80bfd103' },
  { name: 'Product Discovery (30h)', issuer: 'PM3', status: 'done', target: '', year: '2023', url: 'https://www.credential.net/0934f4af-3cbf-4fe5-85af-2a6bdf147edb' },
  { name: 'Product Discovery', issuer: 'Produtos Incríveis', status: 'done', target: '', year: '2023', url: 'https://www.credential.net/profile/amandaandradeaires/wallet' },
  { name: 'Product-Led Growth', issuer: 'Produtos Incríveis', status: 'done', target: '', year: '2023', url: 'https://www.credential.net/profile/amandaandradeaires/wallet' },
  { name: 'Product Analytics Certification', issuer: 'Pendo', status: 'done', target: '', year: '2023', url: 'https://www.credly.com/users/amanda-priscila-andrade-aires/badges' },
  { name: 'Product-Led Certification', issuer: 'Pendo', status: 'done', target: '', year: '2023', url: 'https://www.credly.com/users/amanda-priscila-andrade-aires/badges' },
  { name: 'Kanban Management Professional (KMP I)', issuer: 'Kanban University', status: 'done', target: '', year: '', url: '' },
];

// Texto longo da página About
export const aboutParagraphs = [
  'Currently I support product strategy and operations for a card processing platform operating in 9 countries, including card scheme mandates. I structure the strategy our product leadership presents, run the upstream process that takes demands from intake to PRD, and keep the product area’s alignment and materials up to date with the other business areas.',
  'Since I joined in 2026, I have been bringing AI into how the team works. The first orchestration went live a few months later and evolved with the tools: first GPT, then Rovo and Devin, and today Copilot and Copilot Studio. In practice we work as an agentic and human squad: AI agents score demands, draft specs and flag duplicates, and people decide. This follows the product lifecycle, from intake and prioritization of demands to specification and handoff to engineering, always with human approval. I also write PRDs with flows, BPMN and flowcharts.',
  'Before that I worked on Drex (the Brazilian CBDC pilot) and a Blockchain‑as‑a‑Service platform at TecBan, on tokenization and AI discoveries for capital markets at Banco BV, on delivery flow for up to seven squads at Agrotools, and as a lawyer in digital law, data protection and contracts. I am admitted to the Brazilian Bar (OAB/SP).',
];

// Formação (mesma do CV)
export const education = [
  { name: 'Postgraduate Specialization in Software Architecture, Data Science and Cybersecurity', school: 'PUC-PR', year: 'May 2026' },
  { name: 'Technology Degree in Information Security', school: 'FMU', year: 'expected 2026' },
  { name: 'Postgraduate Specialization in Fintechs and Payment Methods', school: 'FGV-SP', year: '2022' },
  { name: 'Postgraduate Specialization in Digital Law, Compliance and Electronic Taxation', school: 'FGV-SP / Damásio', year: '2017' },
  { name: 'Bachelor’s Degree in Law · admitted to the Brazilian Bar (OAB/SP)', school: 'Universidade da Amazônia', year: '2015' },
];

// Números da home (só fatos que estão no CV)
export const stats = [
  { value: '9', label: 'countries on one card processing platform' },
  { value: '10+', label: 'years of legal and regulatory work that widen the product view' },
  { value: '~90 → ~10', label: 'days of development lead time across infrastructure squads' },
  { value: '7', label: 'squads, plus legal, compliance, sales and finance, aligned' },
];

// Ferramentas e métodos (aba Skills): prática no dia a dia, com ou sem certificação
export const skills = [
  { group: 'AI & automation', items: ['ChatGPT and custom GPTs', 'Claude', 'Gemini', 'Codex', 'Devin', 'Perplexity', 'Rovo', 'Microsoft Copilot', 'Copilot Studio', 'n8n', 'Make', 'Supabase'] },
  { group: 'Work management & documentation', items: ['Jira', 'Confluence (Atlassian)', 'Notion', 'Azure DevOps'] },
  { group: 'Product methods', items: ['PRDs and functional specs', 'BPMN', 'Flowcharts', 'Discovery and prototyping with UX', 'Multi-country roadmap & release planning', 'Dependency management', 'Backlog governance', 'OKRs & KPIs', 'Scrum and Kanban', 'Flow metrics (lead time, cycle time)'] },
  { group: 'Domains', items: ['Card processing and card scheme mandates', 'Payments', 'Platform migration', 'Drex (Brazilian CBDC)', 'Tokenization and digital assets', 'Data protection (LGPD, GDPR)', 'Digital law and contracts'] },
];
