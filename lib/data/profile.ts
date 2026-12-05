// Quem é o Caio, em primeira pessoa. Textos curtos, concretos e sem pose.

import type { SocialId } from "@/lib/site";

/** Linha logo abaixo do nome, no hero. */
export const heroRole = "Engenheiro de Software no Itaú Unibanco";

/** Redes de conteúdo exibidas no hero. */
export const creatorSocials: SocialId[] = ["youtube", "instagram", "tiktok"];

export const heroFocus = ["Back-end", "System design", "AWS", "IA aplicada"];

export const heroLead =
  "Tenho mais de 3 anos de experiência e hoje construo serviços de back-end na AWS para dados em larga escala. Meu dia a dia passa por Python, Go, SQL, Kafka e Terraform, e cada vez mais por agentes de IA com RAG. Fora do expediente, crio conteúdo sobre tecnologia e cuido do Servidor dos Programadores, uma comunidade com mais de 14 mil devs.";

export type HeroCard = {
  id: "sdp" | "itau" | "conteudo";
  org: string;
  title: string;
  detail: string;
  href?: string;
  /** Ícones de redes exibidos no lugar da imagem de fundo. */
  icons?: SocialId[];
  /** Classes completas (Tailwind só gera o que encontra escrito no código). */
  bgClass: string;
  accentClass: string;
  borderClass: string;
};

export const heroCards: HeroCard[] = [
  {
    id: "sdp",
    org: "Servidor dos Programadores",
    title: "Fundador",
    detail: "+14.500 devs no Discord",
    href: "/comunidade",
    bgClass: "bg-[url(/img/sdp/community-bg-card.webp)]",
    accentClass: "text-discord-text",
    borderClass: "border-discord/40 hover:border-discord focus-visible:border-discord",
  },
  {
    id: "itau",
    org: "Itaú Unibanco",
    title: "Engenheiro de Software",
    detail: "Back-end na AWS para dados em larga escala",
    bgClass: "bg-[url(/img/itau/itau-bg.webp)]",
    accentClass: "text-itau",
    borderClass: "border-itau/40",
  },
  {
    id: "conteudo",
    org: "YouTube, Instagram e TikTok",
    title: "Criador de Conteúdo",
    detail: "Tecnologia e carreira",
    icons: ["youtube", "instagram", "tiktok"],
    bgClass: "bg-linear-to-br from-youtube/35 via-panel-2 to-panel",
    accentClass: "text-youtube-text",
    borderClass: "border-youtube/40",
  },
];

export const bio: string[] = [
  "Sou o Caio André, mas na internet quase todo mundo me conhece como Caio Andres. Sou engenheiro de software no Itaú Unibanco e estudei Ciência da Computação na São Judas.",
  "Meu foco é back-end, system design, DevOps e infraestrutura, com IA aplicada no meio: Python, Go, SQL, Kafka, AWS e Terraform. Antes do cargo atual, passei pelo Command Center do Itaú construindo fluxos de RAG com LLMs. Antes disso fiz um pouco de tudo: front-end de ERP, site em WordPress para agência e suporte de TI, que ensina muito sobre como sistemas quebram.",
  "Também gosto de ensinar. Crio conteúdo sobre tecnologia no YouTube, no Instagram e no TikTok, fundei o Servidor dos Programadores em 2023 e organizo meetups presenciais em São Paulo. Fora da tela tem jiu-jitsu, musculação e o inglês e o holandês, que eu sigo estudando.",
];

export type StackGroup = { area: string; items: string[] };

export const stack: StackGroup[] = [
  { area: "back-end", items: ["Python", "Go", "FastAPI", "Flask", "Node.js", "NestJS", "Java"] },
  { area: "mensageria", items: ["Kafka"] },
  { area: "nuvem e infra", items: ["AWS Lambda", "API Gateway", "ECS", "RDS", "Athena", "SageMaker", "Terraform", "Docker", "GitHub Actions"] },
  { area: "ia aplicada", items: ["Agentes de IA", "RAG", "LLMs", "Tree of Thoughts"] },
  { area: "dados", items: ["SQL", "PostgreSQL", "MongoDB", "Redis"] },
  { area: "front-end", items: ["TypeScript", "React", "Next.js"] },
  { area: "observabilidade", items: ["Datadog", "Logs e traces da JVM"] },
];

export const education = {
  degree: "Bacharelado em Ciência da Computação",
  school: "Universidade São Judas Tadeu",
  period: "2022 – 2026",
};

export type Language = { name: string; level: string };

export const languages: Language[] = [
  { name: "Português", level: "nativo" },
  { name: "Inglês", level: "avançado (C1)" },
  { name: "Holandês", level: "estudando" },
];

export type Interest = { name: string; detail?: string };

export const interests: Interest[] = [
  { name: "Jiu-jitsu", detail: "três vezes por semana" },
  { name: "Musculação" },
  { name: "Criar conteúdo", detail: "YouTube, Instagram e TikTok" },
  { name: "Ensinar", detail: "comunidade e meetups" },
];
