// Projetos. `repo` = "dono/nome" no GitHub (as estrelas são buscadas no servidor,
// com `stars` como fallback quando a API não responde).

export type ProjectCategory = "ia" | "nuvem" | "web" | "open-source";

export const categoryLabels: Record<ProjectCategory, string> = {
  ia: "ia",
  nuvem: "nuvem",
  web: "web",
  "open-source": "open source",
};

export type ProjectLink = { kind: "site" | "demo" | "codigo"; url: string };

export type Project = {
  id: string;
  name: string;
  period: string;
  summary: string;
  description: string;
  categories: ProjectCategory[];
  tags: string[];
  links: ProjectLink[];
  repo?: string;
  stars?: number;
  note?: string;
  featured?: boolean;
  /** Em construção: aparece com selo próprio. */
  wip?: boolean;
  /** Fotos (já otimizadas em public/img). */
  photos?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    id: "jflux",
    name: "JFlux",
    period: "ago/2025 – atual",
    summary: "Otimização contínua para a JVM, com agentes de IA no meio.",
    description:
      "Nasceu num hackathon e virou projeto de time. O JFlux trabalha junto com a observabilidade que a aplicação já tem (Prometheus, Grafana, ELK, OpenTelemetry): lê logs e traces da JVM, encontra gargalos e sugere otimizações. A análise é uma pipeline que junta dados de runtime, embeddings e agentes de IA raciocinando em Tree of Thoughts, explorando mais de uma hipótese antes de sugerir uma mudança.",
    categories: ["ia"],
    tags: ["Java", "Python", "Agentes de IA", "Embeddings", "Tree of Thoughts", "OpenTelemetry"],
    links: [],
    note: "apresentado na Oracle, a convite do SouJava (out/2025)",
    photos: [
      { src: "/img/jflux/oracle-1.webp", alt: "O time do JFlux reunido na frente do telão com o slide \"IA que entende sua JVM\"" },
      { src: "/img/jflux/oracle-3.webp", alt: "Foto em grupo com o público que assistiu à apresentação no auditório da Oracle" },
      { src: "/img/jflux/oracle-4.webp", alt: "Integrante do time apresentando o JFlux ao microfone, na frente do telão" },
      { src: "/img/jflux/oracle-2.webp", alt: "Integrante do time do JFlux em frente ao letreiro iluminado da Oracle" },
    ],
    featured: true,
  },
  {
    id: "saas-advocacia",
    name: "SaaS para escritórios de advocacia",
    period: "nov/2026 – atual",
    summary: "Gestão de escritório com um assistente de IA que cita as fontes.",
    description:
      "Plataforma multi-escritório: clientes e processos, documentos com busca e assistente de IA (RAG com pgvector) que responde citando de onde tirou cada trecho, modelos de petição, acesso às contas de e-mail e Drive do escritório sem expor a senha, planos e cobrança, painel da plataforma e auditoria completa. Monorepo com uma API em Fastify e quatro fronts em Next.js, pensado para rodar em ECS Fargate na AWS.",
    categories: ["ia", "nuvem", "web"],
    tags: ["TypeScript", "Fastify", "Prisma", "PostgreSQL", "pgvector", "RAG", "Next.js", "AWS"],
    links: [],
    wip: true,
  },
  {
    id: "leetcode-challenge",
    name: "LeetCode Challenge",
    period: "open source",
    summary: "Um problema do LeetCode por dia, resolvido e explicado.",
    description:
      "Repositório colaborativo que mantenho com @matheusaudibert e @enzowxl: um problema por dia, com solução e explicação, e um script em Python que busca e organiza os problemas. Qualquer pessoa pode fazer fork e entrar no desafio.",
    categories: ["open-source"],
    tags: ["Python", "Algoritmos", "Estruturas de dados"],
    links: [{ kind: "codigo", url: "https://github.com/caio-andres/leetcode-challenge" }],
    repo: "caio-andres/leetcode-challenge",
    stars: 309,
  },
  {
    id: "ielts-trainer",
    name: "IELTS Trainer",
    period: "nov/2026",
    summary: "Simulado completo do IELTS Academic, feito para a minha prova.",
    description:
      "Listening, reading, writing e speaking com correção na escala de bandas do IELTS. O listening tem áudio sintetizado com uma voz por personagem, o speaking grava e transcreve a resposta, e o writing tem um linter focado nos erros típicos de quem fala português.",
    categories: ["web", "open-source"],
    tags: ["Go", "SQLite", "Next.js", "TypeScript"],
    links: [{ kind: "codigo", url: "https://github.com/caio-andres/english-proficiency-prep" }],
    repo: "caio-andres/english-proficiency-prep",
    stars: 0,
  },
  {
    id: "youroadmaps",
    name: "YouRoadmaps",
    period: "dez/2024 – atual",
    summary: "Trilhas de estudo em programação, do zero ao avançado.",
    description:
      "Plataforma SaaS de educação digital que passou de 100 alunos no primeiro mês. Arquitetura em microsserviços, pensada para crescer sem reescrever tudo.",
    categories: ["web"],
    tags: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Docker"],
    links: [{ kind: "site", url: "https://www.youroadmaps.com" }],
  },
  {
    id: "spl",
    name: "Simple Programming Language",
    period: "jun – dez/2024",
    summary: "Uma linguagem de programação interpretada, feita na faculdade.",
    description:
      "Análise léxica, parser, interpretador e uma interface web para escrever e rodar código na linguagem.",
    categories: ["web", "open-source"],
    tags: ["TypeScript", "Node.js", "Express", "React", "Compiladores"],
    links: [
      { kind: "demo", url: "https://spl-simple-programming-language.vercel.app" },
      { kind: "codigo", url: "https://github.com/caio-andres/simple-programming-language" },
    ],
    repo: "caio-andres/simple-programming-language",
    stars: 10,
  },
];

export const linkLabels: Record<ProjectLink["kind"], string> = {
  site: "site",
  demo: "demo",
  codigo: "código",
};

/** Estrelas abaixo disso não são exibidas (não ajudam ninguém a decidir nada). */
export const MIN_STARS_TO_SHOW = 5;
