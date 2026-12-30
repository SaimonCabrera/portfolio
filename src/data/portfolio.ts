export type ProjectCategory = "Todos" | "Front-end" | "Full-stack" | "UI & Design";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "Todos">;
  year: string;
  featured?: boolean;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  tags: string[];
  demoUrl: string;
  repoUrl: string;
  previewVariant: "analytics" | "ecommerce" | "design-system" | "api-monitor";
  codeSnippet: {
    filename: string;
    language: string;
    lines: { text: string; tone?: "default" | "aqua" | "orange" | "muted" }[];
  };
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: {
    name: string;
    level: number;
    core?: boolean;
  }[];
  extraTags: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
  tags: string[];
}

/**
 * Edite este arquivo para personalizar nome, links, bio, projetos e experiências
 * sem precisar alterar os componentes de interface.
 */
export const PROFILE = {
  name: "Saimon Cabrera",
  initials: "SC",
  role: "Desenvolvedor Web • Front-end & Full-stack",
  location: "Brasil",
  availability: "Disponível para projetos",
  email: "contato@saimoncabrera.dev",
  headlineStart: "Construindo experiências web",
  headlineHighlight: "rápidas, claras e escaláveis.",
  bioShort:
    "Desenvolvedor focado em transformar problemas complexos em interfaces intuitivas, acessíveis e de alto desempenho — do design system à arquitetura em produção.",
  aboutParagraphs: [
    "Sou apaixonado por criar produtos digitais que combinam engenharia cuidadosa com estética funcional. Acredito que um bom código não apenas resolve o problema técnico, mas também oferece uma experiência fluida e compreensível para quem usa.",
    "No dia a dia, trabalho com TypeScript, React, Next.js e APIs modernas, priorizando acessibilidade, performance real e manutenção simples. Gosto de colaborar próximo a design e produto para entregar interfaces consistentes em qualquer tamanho de tela.",
  ],
  stats: [
    { value: "4+", label: "anos de prática" },
    { value: "20+", label: "projetos entregues" },
    { value: "100%", label: "foco responsivo" },
    { value: "AA+", label: "contraste e a11y" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ],
};

export const PILLARS = [
  {
    title: "Performance & Clareza",
    description:
      "Páginas leves, semântica limpa e foco em Core Web Vitals para carregamento rápido em qualquer dispositivo.",
  },
  {
    title: "UI & Acessibilidade",
    description:
      "Hierarquia visual forte, contraste confortável e navegação por teclado pensada desde o primeiro componente.",
  },
  {
    title: "Código Escalável",
    description:
      "Arquitetura modular com TypeScript, padrões reutilizáveis e documentação clara para evoluir sem atrito.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Front-end & Interface",
    description: "Construção de interfaces responsivas, tipadas e acessíveis.",
    skills: [
      { name: "TypeScript & JavaScript", level: 92, core: true },
      { name: "React & Next.js", level: 90, core: true },
      { name: "HTML Semântico & CSS / Tailwind", level: 95, core: true },
    ],
    extraTags: ["Acessibilidade", "Design Systems", "Responsive UI"],
  },
  {
    title: "Back-end & Dados",
    description: "Integração de APIs confiáveis, autenticação e modelagem.",
    skills: [
      { name: "Node.js & APIs REST", level: 82, core: true },
      { name: "SQL & PostgreSQL", level: 78 },
      { name: "Python & Automações", level: 74 },
    ],
    extraTags: ["Prisma", "Auth", "Webhooks"],
  },
  {
    title: "Qualidade & Fluxo",
    description: "Entrega contínua, versionamento e boas práticas de engenharia.",
    skills: [
      { name: "Git & Revisão de Código", level: 90 },
      { name: "Testes & Linting", level: 80 },
      { name: "CI/CD & Deploy (Vercel)", level: 84 },
    ],
    extraTags: ["ESLint", "Figma", "Performance"],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Todos",
  "Front-end",
  "Full-stack",
  "UI & Design",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "pulso-analytics",
    title: "Pulso Analytics",
    subtitle: "Painel de métricas de produto em tempo real",
    category: "Full-stack",
    year: "2026",
    featured: true,
    summary:
      "Dashboard web para acompanhamento de conversão, retenção e performance de funis com filtros dinâmicos e leitura clara de dados.",
    challenge:
      "Equipes de produto perdiam tempo cruzando planilhas distintas para acompanhar indicadores diários de engajamento.",
    solution:
      "Desenvolvi uma interface modular com cartões resumidos, gráficos responsivos e endpoints otimizados com cache incremental.",
    highlights: [
      "Redução de 60% no tempo de consulta a relatórios semanais",
      "Filtros acessíveis por teclado com URL sincronizada",
      "Layout fluido adaptado de mobile a monitores ultrawide",
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    demoUrl: "#contato",
    repoUrl: "https://github.com/",
    previewVariant: "analytics",
    codeSnippet: {
      filename: "metrics/query.ts",
      language: "ts",
      lines: [
        { text: "export async function getOverview(period: Period) {", tone: "default" },
        { text: "  const range = resolveDateRange(period);", tone: "muted" },
        { text: "  return db.metrics.aggregate({", tone: "default" },
        { text: '    where: { recordedAt: { gte: range.start } },', tone: "aqua" },
        { text: '    _avg: { conversionRate: true, latencyMs: true },', tone: "orange" },
        { text: "  });", tone: "default" },
        { text: "}", tone: "default" },
      ],
    },
  },
  {
    id: "prisma-ui-kit",
    title: "Prisma UI Kit",
    subtitle: "Biblioteca de componentes acessíveis",
    category: "UI & Design",
    year: "2026",
    featured: true,
    summary:
      "Coleção de tokens de cor, tipografia e componentes reutilizáveis com foco em alto contraste, estados de foco visíveis e documentação prática.",
    challenge:
      "Projetos diferentes apresentavam inconsistências de espaçamento, tipografia e comportamento acessível em formulários e modais.",
    solution:
      "Estruturei tokens semânticos em CSS e primitivos React com foco em HTML nativo (`dialog`, estados `aria-pressed` e escalas `rem`).",
    highlights: [
      "Tokens centralizados para cores, fontes e superfícies",
      "Suporte nativo a navegação por teclado e leitores de tela",
      "Documentação interativa com exemplos copiáveis",
    ],
    tags: ["React", "TypeScript", "CSS", "A11y"],
    demoUrl: "#contato",
    repoUrl: "https://github.com/",
    previewVariant: "design-system",
    codeSnippet: {
      filename: "tokens/palette.css",
      language: "css",
      lines: [
        { text: ":root {", tone: "default" },
        { text: "  --bg-page: #FFFFFF;", tone: "default" },
        { text: "  --bg-surface: #F6F8FA;", tone: "muted" },
        { text: "  --brand-aqua: #4CC5C7;", tone: "aqua" },
        { text: "  --accent-orange: #F26419;", tone: "orange" },
        { text: "  --text-primary: #1F2328;", tone: "default" },
        { text: "}", tone: "default" },
      ],
    },
  },
  {
    id: "loja-norte",
    title: "Catálogo Norte",
    subtitle: "Vitrine digital rápida para produtos autorais",
    category: "Front-end",
    year: "2025",
    summary:
      "Experiência de descoberta de produtos com busca instantânea, filtragem por categoria e checkout guiado otimizado para celular.",
    challenge:
      "O catálogo anterior carregava lentamente no 4G e dificultava comparar especificações em telas pequenas.",
    solution:
      "Implementei renderização estática com revalidação, imagens otimizadas e cartões leves com hierarquia tipográfica clara.",
    highlights: [
      "LCP otimizado e zero deslocamento de layout (CLS)",
      "Filtro combinável por categoria e faixa de preço",
      "Jornada de contato e orçamento em um clique",
    ],
    tags: ["Next.js", "Tailwind", "TypeScript"],
    demoUrl: "#contato",
    repoUrl: "https://github.com/",
    previewVariant: "ecommerce",
    codeSnippet: {
      filename: "catalog/filter.ts",
      language: "ts",
      lines: [
        { text: "export function filterProducts(items: Product[], q: string) {", tone: "default" },
        { text: "  const term = q.trim().toLowerCase();", tone: "muted" },
        { text: "  if (!term) return items;", tone: "default" },
        { text: "  return items.filter((item) =>", tone: "aqua" },
        { text: "    `${item.name} ${item.tag}`.toLowerCase().includes(term)", tone: "orange" },
        { text: "  );", tone: "default" },
        { text: "}", tone: "default" },
      ],
    },
  },
  {
    id: "sentinela-api",
    title: "Sentinela Status",
    subtitle: "Monitoramento de APIs e histórico de incidentes",
    category: "Full-stack",
    year: "2025",
    summary:
      "Página de status e painel técnico para acompanhar latência, disponibilidade e registros de eventos de serviços web.",
    challenge:
      "Faltava visibilidade rápida quando integrações externas degradavam, atrasando a comunicação com usuários.",
    solution:
      "Criei uma interface com visualização clara de uptime por serviço, linha do tempo de incidentes e alertas automatizados.",
    highlights: [
      "Indicadores sem depender apenas de cor (ícones + texto)",
      "Histórico diário de disponibilidade em blocos compactos",
      "Logs legíveis com destaque de sintaxe em tema grafite",
    ],
    tags: ["Node.js", "Python", "SQL", "Next.js"],
    demoUrl: "#contato",
    repoUrl: "https://github.com/",
    previewVariant: "api-monitor",
    codeSnippet: {
      filename: "monitor/health.py",
      language: "py",
      lines: [
        { text: "def check_service(endpoint: str) -> dict:", tone: "default" },
        { text: "    started = perf_counter()", tone: "muted" },
        { text: '    res = httpx.get(endpoint, timeout=5.0)', tone: "default" },
        { text: '    latency = round((perf_counter() - started) * 1000)', tone: "aqua" },
        { text: '    return {"ok": res.is_success, "latency_ms": latency}', tone: "orange" },
      ],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "2024 — Atual",
    role: "Desenvolvedor Web Full-stack",
    company: "Projetos Independentes & Consultoria",
    summary:
      "Desenvolvimento ponta a ponta de aplicações web, landing pages de alta conversão e painéis administrativos com foco em UX e velocidade.",
    tags: ["Next.js", "TypeScript", "Node.js", "Tailwind"],
  },
  {
    period: "2022 — 2024",
    role: "Desenvolvedor Front-end",
    company: "Produtos Digitais & Aplicações SaaS",
    summary:
      "Construção de interfaces reutilizáveis, padronização de componentes visuais e melhoria contínua de acessibilidade e performance.",
    tags: ["React", "Design Systems", "A11y", "SQL"],
  },
  {
    period: "2021 — 2022",
    role: "Estudos & Fundamentos de Engenharia",
    company: "Formação Prática em Web",
    summary:
      "Aprofundamento em HTML semântico, CSS moderno, JavaScript, estruturas de dados, APIs REST e versionamento com Git.",
    tags: ["HTML", "CSS", "JavaScript", "Git"],
  },
];
