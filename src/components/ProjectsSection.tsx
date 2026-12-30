"use client";

import { useEffect, useRef, useState } from "react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectPreview";
import { ArrowUpRightIcon, CheckIcon, CloseIcon, CodeIcon } from "@/components/Icons";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("Todos");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredProjects =
    activeCategory === "Todos"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback for browsers without native closedby support (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);

      return () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }
  }, []);

  function openProject(project: ProjectItem) {
    setSelectedProject(project);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <section
      id="projetos"
      className="border-y border-border-subtle bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 font-mono text-xs font-medium text-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden="true" />
              Portfólio Selecionado
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Projetos em destaque
            </h2>
            <p className="max-w-[60ch] text-base text-muted">
              Trabalhos que unem arquitetura limpa, design consistente e atenção aos detalhes
              em cada interação.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar projetos por categoria"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 font-mono text-xs font-medium transition ${
                    isActive
                      ? "border-foreground bg-foreground text-white"
                      : "border-border-strong bg-background text-foreground hover:border-brand"
                  }`}
                >
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-background p-5 transition duration-200 hover:-translate-y-0.5 hover:border-brand sm:p-6"
            >
              <ProjectPreview variant={project.previewVariant} />

              <div className="mt-5 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium ${
                        project.featured
                          ? "bg-brand text-foreground"
                          : "border border-border-subtle bg-surface text-muted"
                      }`}
                    >
                      {project.category}
                    </span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                        Destaque
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-xs text-muted">{project.year}</span>
                </div>

                <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted sm:text-base">
                  {project.summary}
                </p>

                <ul
                  aria-label={`Tecnologias de ${project.title}`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  aria-label={`Ver detalhes do projeto ${project.title}`}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 text-sm font-medium text-foreground transition hover:border-accent hover:bg-accent hover:text-white"
                >
                  Ver projeto
                  <ArrowUpRightIcon className="h-4 w-4" />
                </button>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ver código de ${project.title} no GitHub (abre em nova aba)`}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-muted transition hover:text-accent"
                >
                  <CodeIcon className="h-4 w-4" />
                  Código
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Native accessible modal dialog for case study */}
      <dialog
        ref={dialogRef}
        aria-labelledby="modal-project-title"
        onClose={() => setSelectedProject(null)}
        {...({ closedby: "any" } as React.DialogHTMLAttributes<HTMLDialogElement>)}
        className="m-auto w-[min(92vw,46rem)] rounded-2xl border border-border-strong bg-background p-0 text-foreground shadow-2xl"
      >
        {selectedProject && (
          <div className="flex max-h-[88vh] flex-col overflow-y-auto">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-border-subtle bg-background/95 px-6 py-4 backdrop-blur-sm">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-brand px-2.5 py-0.5 font-mono text-xs font-medium text-foreground">
                    {selectedProject.category}
                  </span>
                  <span className="font-mono text-xs text-muted">{selectedProject.year}</span>
                </div>
                <h1
                  id="modal-project-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground"
                >
                  {selectedProject.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={closeDialog}
                aria-label="Fechar detalhes do projeto"
                autoFocus
                className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-lg border border-border-strong bg-surface text-foreground transition hover:border-foreground"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <p className="text-base leading-relaxed text-muted">
                {selectedProject.subtitle}. {selectedProject.summary}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <h2 className="font-display text-base font-semibold text-foreground">
                    Desafio
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-surface p-4">
                  <h2 className="font-display text-base font-semibold text-foreground">
                    Solução
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-display text-base font-semibold text-foreground">
                  Destaques
                </h2>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-foreground">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-foreground">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dark Grafite code highlight block */}
              <div className="overflow-hidden rounded-xl border border-code-border bg-code-bg">
                <div className="flex items-center justify-between border-b border-code-border px-4 py-2.5 font-mono text-xs text-code-muted">
                  <span>{selectedProject.codeSnippet.filename}</span>
                  <span className="text-brand">{selectedProject.codeSnippet.language}</span>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
                  <code>
                    {selectedProject.codeSnippet.lines.map((line, index) => (
                      <span
                        key={index}
                        className={`block ${
                          line.tone === "aqua"
                            ? "text-brand"
                            : line.tone === "orange"
                              ? "text-code-orange"
                              : line.tone === "muted"
                                ? "text-code-muted"
                                : "text-code-text"
                        }`}
                      >
                        {line.text}
                      </span>
                    ))}
                  </code>
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
                <a
                  href={selectedProject.demoUrl}
                  onClick={closeDialog}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-hover"
                >
                  Solicitar demo
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 text-sm font-medium text-foreground transition hover:border-foreground"
                >
                  <CodeIcon className="h-4 w-4" />
                  Ver código no GitHub
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
