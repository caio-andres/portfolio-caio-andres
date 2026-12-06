import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { TabLink } from "@/components/home/TabLink";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { creatorSocials, heroCards, heroFocus, heroLead, heroRole, type HeroCard } from "@/lib/data/profile";
import { person, social } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * O nome é "digitado" letra a letra só com CSS (.type-in). O texto completo
 * está no HTML desde o servidor, então buscador, leitor de tela e quem desliga
 * animação veem "Caio André" na hora.
 */
function TypedName({ name }: { name: string }) {
  return (
    <span className="type-in">
      {Array.from(name).map((ch, i) => (
        <span key={i}>{ch}</span>
      ))}
    </span>
  );
}

function CardBody({ card }: { card: HeroCard }) {
  return (
    <>
      {/* Imagem e texto separados: as imagens já têm texto próprio (logos), e
          texto em cima de texto fica ilegível. */}
      <span aria-hidden="true" className={cn("relative block h-24 bg-cover bg-center", card.bgClass)}>
        <span className="absolute inset-0 bg-gradient-to-t from-panel to-transparent to-70%" />
        {card.icons ? (
          <span className="absolute inset-0 flex items-center justify-center gap-6 text-white/85">
            {card.icons.map((id) => (
              <SocialIcon key={id} id={id} size={30} />
            ))}
          </span>
        ) : null}
      </span>
      <span className="flex flex-1 flex-col gap-1 px-5 pt-3 pb-5">
        <span className={cn("font-mono text-meta", card.accentClass)}>{card.org}</span>
        <span className="flex items-center justify-between gap-3 text-h3 font-semibold text-white">
          {card.title}
          {card.href ? (
            <ArrowUpRight size={20} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          ) : null}
        </span>
        <span className="text-small text-muted">{card.detail}</span>
      </span>
    </>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-name" className="pt-6 md:pt-12">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_300px] md:gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <h1 id="hero-name" aria-label={person.name} className="text-display font-bold tracking-tight text-white">
            <TypedName name={person.name} />
            <span aria-hidden="true" className="caret ml-1 inline-block w-[0.08em] translate-y-[0.08em] bg-blue-text align-baseline">
              &nbsp;
            </span>
          </h1>

          <div className="reveal-lines mt-4">
            <p className="text-h3 font-medium text-fg md:text-h2">{heroRole}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Áreas de foco">
              {heroFocus.map((area) => (
                <li key={area} className="tag text-fg">
                  {area}
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 max-w-[60ch] text-lead text-muted">{heroLead}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <TabLink tab="projects" className="btn-primary">
              Ver projetos
              <ArrowRight size={16} aria-hidden="true" />
            </TabLink>
            <CopyEmailButton email={person.email} />
          </div>

          <div className="mt-8">
            <p className="meta">crio conteúdo sobre tecnologia em</p>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2" aria-label="Redes de conteúdo">
              {creatorSocials.map((id) => {
                const s = social(id);
                return (
                  <li key={id}>
                    <ExternalLink
                      href={s.url}
                      className="group inline-flex min-h-10 items-center gap-2 text-fg transition-colors hover:text-white"
                      srHint={`(${s.label}, abre em nova aba)`}
                    >
                      <SocialIcon id={id} size={18} className="text-muted transition-colors group-hover:text-youtube-text" />
                      <span className="text-small">{s.label}</span>
                      <span className="font-mono text-meta text-faint">{s.handle}</span>
                    </ExternalLink>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div>
          <div className="relative border border-line">
            <img
              src="/img/caio/caio.webp"
              alt="Caio André sorrindo na frente do setup, com um monitor na horizontal e outro na vertical cheio de código"
              width={720}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="h-72 w-full object-cover object-[50%_30%] md:aspect-[4/5] md:h-auto"
            />
            <span className="absolute top-3 left-3 inline-flex items-center gap-2 border border-line bg-ink/85 px-2.5 py-1 font-mono text-meta text-fg">
              <span aria-hidden="true" className="size-2 rounded-full bg-online" />
              disponível para conversas
            </span>
          </div>
        </div>
      </div>

      <ul className="mt-14 grid gap-3 sm:grid-cols-3" aria-label="Onde estou">
        {heroCards.map((card) => (
          <li key={card.id}>
            {card.href ? (
              <Link
                href={card.href}
                className={cn("group flex h-full flex-col overflow-hidden border bg-panel transition-colors", card.borderClass)}
              >
                <CardBody card={card} />
              </Link>
            ) : (
              <div className={cn("flex h-full flex-col overflow-hidden border bg-panel", card.borderClass)}>
                <CardBody card={card} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
