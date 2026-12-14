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
  headline: 'Platform & Data-Driven Products · Fintech & Payments Infrastructure',
  tagline:
    'I’m an AI Product Manager who designs AI workflows for product teams in financial platforms: card processing, payments, digital assets and tokenization. My legal background helps me turn regulatory and technical constraints into requirements engineers can build on.',
  // Usado no Google e nas prévias de link (até ~155 caracteres)
  description:
    'Amanda Andrade Aires, AI Product Manager for platform and data-driven products in fintech and payments infrastructure: AI workflows, product ops, Drex and tokenization.',
  location: 'Relocating to Brussels, Belgium · available immediately · open to hybrid or remote roles in Benelux, Spain and the Netherlands',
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
    text: 'Built a product team’s AI-assisted workflow three times as tools changed: GPT assistants, Rovo agents in Jira and Confluence, and now Copilot and Copilot Studio. PRDs with Mermaid flows and reverse engineering of platform behavior from engineering documents.',
  },
  {
    title: 'Product operations',
    text: 'Upstream process from intake to PRD, process metrics, time saved measured in days and hours, and documentation that works as the team’s source of truth.',
  },
  {
    title: 'Payments, card networks & tokenization',
    text: 'Card processing in 9 countries, including card scheme mandates; Drex (Brazilian CBDC) and tokenization. Turning regulation into buildable requirements.',
  },
];

// Linha do tempo (página About). Mesmos fatos do LinkedIn.
export const experience = [
  {
    company: 'Getnet',
    role: 'Product Operations & AI Automation Specialist | Product Strategy',
    period: 'Feb 2026 – present',
    points: [
      'Formal title: Especialista em Estratégia de Produtos (Product Strategy Specialist).',
      'Shape product strategy with my lead and manager for a card processing platform operating in 9 countries: I work with the country teams, understand their requests (card scheme mandates, local regulation) and run the initial triage before handing them to the specialist PMs.',
      'Structure the strategy and roadmap narrative that product leadership presents to stakeholders.',
      'Designed and run the upstream process PMs use to move demands from intake to PRD.',
      'Built the team’s AI-assisted product workflow three times as tools changed, including PRDs with Mermaid flows and reverse engineering of platform behavior from engineering documents and diagrams.',
      'Defined process metrics and measure AI productivity gains in days and hours saved.',
    ],
  },
  {
    company: 'Banco BV',
    role: 'Senior Digital Assets Product Analyst, Tokenization & Innovation',
    period: 'Apr 2025 – Jan 2026',
    points: [
      'Formal title: Analista Sênior de Produtos de Ativos Digitais e Inovação (Senior Digital Assets & Innovation Product Analyst).',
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
      'Formal title: Analista Sênior de Produtos de Ativos Digitais e Inovação (Senior Digital Assets & Innovation Product Analyst).',
      'Business-side product analyst for Drex pilot use cases (second phase, tokenized agribusiness assets: green CPR and CRA): BPMN flows, user stories, prototypes with UX/UI and routines with developers.',
      'Product owner of Nexchain, a Blockchain-as-a-Service platform (B2B and B2B2C), launched in July 2024 with a public MVP test in December 2024: vision, roadmap, client demos, pricing studies, OKRs and KPIs.',
    ],
  },
  {
    company: 'Agrotools',
    role: 'Agile Delivery Analyst, Engineering Metrics & Flow',
    period: 'Apr 2022 – Jan 2024',
    points: [
      'Formal title: Analista de Projetos Ágeis (Agile Project Analyst).',
      'Worked with seven infrastructure squads (APIs and back-end), four of them every day, supporting four product owners and running developer planning.',
      'Implemented agile metrics in Azure DevOps dashboards, reviewed daily with the squads and weekly with leadership; development lead time fell from about 90 to about 10 days.',
    ],
  },
  {
    company: 'VilelaCoelho',
    role: 'Associate Lawyer, Tech, IP & Digital Assets | Legal Ops',
    period: 'Apr 2021 – Apr 2022',
    points: [
      'Formal title: Advogada Associada (Associate Lawyer).',
      'Legal consultant on copyright projects for NFTs and the gaming market, plus digital law, contracts and data protection.',
      'Implemented agile legal management at the firm: Kanban workflows, lead time and cycle time, and agile delivery to clients.',
    ],
  },
];

// Certificações. status: 'done' (concluída) ou 'in-progress' (em andamento).
// Quando passar numa prova: troque para 'done', troque "target" pelo ano
// em "year" e cole o link da credencial em "url".
export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', status: 'in-progress', target: '2026-12', year: '', url: '' },
  { name: 'Microsoft AI-901', issuer: 'Microsoft', status: 'in-progress', target: '2026-12', year: '', url: '' },
  { name: 'Privacy & Data Protection Essentials Certified (PDPE)', issuer: 'EXIN', status: 'done', target: '', year: '', featured: true, url: 'https://mylogin.exin.nl/?CertificateNumber=6285774.20773018&LastName=Andrade+Aires&ModuleID=630692&PageID=0&ToolName=CertificateCheckTool' },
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
  { name: 'Professional Scrum Product Owner I (PSPO I)', issuer: 'Scrum.org', status: 'done', target: '', year: '2022', url: 'https://www.credly.com/users/amanda-priscila-andrade-aires/badges' },
  { name: 'Professional Scrum Master I (PSM I)', issuer: 'Scrum.org', status: 'done', target: '', year: '2022', url: 'https://www.credly.com/users/amanda-priscila-andrade-aires/badges' },
  { name: 'Kanban Management Professional (KMP I)', issuer: 'Kanban University', status: 'done', target: '', year: '', url: '' },
];

// Texto longo da página About
export const aboutParagraphs = [
  'Today I support product strategy and operations for a card processing platform operating in 9 countries, including card scheme mandates. I structure the strategy our product leadership presents, run the upstream process that takes demands from intake to PRD, and keep country materials, wikis and repositories as the team’s source of truth.',
  'I have built our AI-assisted product workflow three times as our tools changed: first with GPT assistants, then with Rovo agents inside Jira and Confluence, and now with Copilot and Copilot Studio. Along the way I learned to reverse-engineer platform behavior from engineering documents and diagrams, write PRDs with Mermaid flows, and measure the time the workflow saves in days and hours.',
  'Before that I worked on Drex (the Brazilian CBDC pilot) and a Blockchain-as-a-Service platform at TecBan, on tokenization and AI discoveries for capital markets at Banco BV, on delivery flow for up to seven squads at Agrotools, and as a lawyer in digital law, data protection and contracts. I am admitted to the Brazilian Bar (OAB/SP).',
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
  { value: '5+', label: 'years in product, agile delivery and product ops' },
  { value: '9', label: 'countries on the card platform I support' },
  { value: '3×', label: 'AI product workflow rebuilt as tools changed' },
  { value: '7', label: 'cross-functional squads in one delivery flow at Agrotools' },
];
