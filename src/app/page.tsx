import {
  EXPERIENCES,
  PILLARS,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroTerminal } from "@/components/HeroTerminal";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  BoltIcon,
  CodeIcon,
  LayersIcon,
  MapPinIcon,
} from "@/components/Icons";

function renderPillarIcon(index: number) {
  if (index === 0) return <BoltIcon className="h-5 w-5" />;
  if (index === 1) return <LayersIcon className="h-5 w-5" />;
  return <CodeIcon className="h-5 w-5" />;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#conteudo-principal"
        className="visually-hidden fixed top-4 left-4 z-50 rounded-lg bg-foreground px-4 py-2.5 text-sm font-semibold text-white shadow-lg"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar />

      <main>
        {/* Hero — Branco Puro (#FFFFFF) */}
        <section id="inicio" className="relative overflow-hidden bg-background">
          <div
            aria-hidden="true"
            className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top_right,black_30%,transparent_75%)]"
          />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pt-16 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-brand px-3.5 py-1.5 font-mono text-xs font-medium text-foreground">
                <span
                  className="h-2 w-2 rounded-full bg-foreground"
                  aria-hidden="true"
                />
                {PROFILE.availability}
              </div>

              <h1
                id="conteudo-principal"
                tabIndex={-1}
                className="font-display text-[clamp(2.25rem,1.35rem+3.4vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-foreground outline-none"
              >
                {PROFILE.headlineStart}{" "}
                <span className="underline decoration-brand decoration-[6px] underline-offset-[6px]">
                  {PROFILE.headlineHighlight}
                </span>
              </h1>

              <p className="max-w-[58ch] text-base leading-relaxed text-muted sm:text-lg">
                {PROFILE.bioShort}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#projetos"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-accent px-6 text-sm font-semibold text-white shadow-xs transition hover:bg-accent-hover"
                >
                  Ver projetos
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <a
                  href="#contato"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-border-strong bg-surface px-6 text-sm font-medium text-foreground transition hover:border-brand hover:bg-background"
                >
                  Entrar em contato
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 font-mono text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="h-3.5 w-3.5 text-foreground" />
                  {PROFILE.location}
                </span>
                <span aria-hidden="true">•</span>
                <span>{PROFILE.role}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroTerminal />
            </div>
          </div>
        </section>

        {/* Sobre — Gelo Suave (#F6F8FA) */}
        <section
          id="sobre"
          className="border-y border-border-subtle bg-surface py-20 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="space-y-5 lg:col-span-5">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                  <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                  Sobre mim
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Código limpo com olhar de produto e design
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-muted">
                  {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="max-w-[56ch]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 lg:col-span-7">
                {PILLARS.map((pillar, index) => (
                  <article
                    key={pillar.title}
                    className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-background p-5 sm:flex-row sm:items-start sm:p-6"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-foreground">
                      {renderPillarIcon(index)}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 max-w-[58ch] text-sm leading-relaxed text-muted sm:text-base">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <dl className="mt-14 grid grid-cols-2 gap-4 border-t border-border-subtle pt-10 md:grid-cols-4">
              {PROFILE.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border-subtle bg-background px-5 py-4"
                >
                  <dt className="font-mono text-xs text-muted">{stat.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Stack / Habilidades — Branco Puro (#FFFFFF) */}
        <section id="stack" className="bg-background py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                Stack &amp; Habilidades
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Ferramentas que uso no dia a dia
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Combino tecnologias modernas de front-end, back-end e fluxo de entrega para
                tirar ideias do papel com segurança.
              </p>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <article
                  key={group.title}
                  className="flex flex-col rounded-2xl border border-border-subtle bg-surface p-6"
                >
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {group.description}
                  </p>

                  <div className="mt-6 space-y-4">
                    {group.skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-foreground">
                            {skill.name}
                          </span>
                          <span className="font-mono text-xs font-medium text-muted">
                            {skill.level}%
                          </span>
                        </div>
                        <div
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`Nível em ${skill.name}`}
                          className="h-2.5 w-full overflow-hidden rounded-full border border-border-subtle bg-background"
                        >
                          <div
                            className="h-full rounded-full bg-brand"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <ul
                    aria-label={`Tags complementares de ${group.title}`}
                    className="mt-6 flex flex-wrap gap-2 border-t border-border-subtle pt-5"
                  >
                    {group.extraTags.map((tag, idx) => (
                      <li
                        key={tag}
                        className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium ${
                          idx === 0 && group.skills.some((s) => s.core)
                            ? "bg-brand text-foreground"
                            : "border border-border-strong bg-background text-muted"
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projetos — Gelo Suave (#F6F8FA) */}
        <ProjectsSection />

        {/* Trajetória — Branco Puro (#FFFFFF) */}
        <section id="trajetoria" className="bg-background py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-muted">
                <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                Trajetória
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Experiência e evolução
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Um resumo direto dos ciclos que moldaram minha forma de projetar e
                desenvolver aplicações web.
              </p>
            </div>

            <ol className="relative mt-10 space-y-6 border-l-2 border-border-strong pl-6 sm:pl-8">
              {EXPERIENCES.map((item) => (
                <li key={item.period} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 border-foreground bg-brand sm:-left-[41px]"
                  />
                  <article className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                      <h3 className="text-xl font-bold tracking-tight text-foreground">
                        {item.role}
                      </h3>
                      <span className="inline-flex w-fit rounded-md border border-border-subtle bg-background px-2.5 py-1 font-mono text-xs font-medium text-muted">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs font-medium text-muted">
                      {item.company}
                    </p>
                    <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted sm:text-base">
                      {item.summary}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-md border border-border-subtle bg-background px-2.5 py-1 font-mono text-xs text-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Contato — Gelo Suave (#F6F8FA) */}
        <ContactSection />
      </main>

      <footer className="border-t border-border-subtle bg-background py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand font-display text-xs font-bold text-foreground"
            >
              {PROFILE.initials}
            </span>
            <p className="text-sm text-muted">
              <span className="font-medium text-foreground">{PROFILE.name}</span> · ©{" "}
              {new Date().getFullYear()} Todos os direitos reservados.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a href="#sobre" className="text-muted transition hover:text-accent">
              Sobre
            </a>
            <a href="#projetos" className="text-muted transition hover:text-accent">
              Projetos
            </a>
            <a href="#contato" className="text-muted transition hover:text-accent">
              Contato
            </a>
            <a
              href="#inicio"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 font-mono text-xs font-medium text-foreground transition hover:border-brand"
            >
              <ArrowUpIcon className="h-3.5 w-3.5" />
              Topo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
