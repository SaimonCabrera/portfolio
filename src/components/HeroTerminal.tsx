"use client";

import { useState } from "react";

type TabId = "config" | "terminal";

export function HeroTerminal() {
  const [activeTab, setActiveTab] = useState<TabId>("config");

  return (
    <div className="relative">
      {/* Subtle geometric accent frame */}
      <div
        className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-2xl border-2 border-brand bg-brand-soft/60"
        aria-hidden="true"
      />

      <div className="relative overflow-hidden rounded-2xl border border-code-border bg-code-bg shadow-xl">
        {/* Window chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-code-border px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-accent" />
            <span className="h-3 w-3 rounded-full bg-brand" />
            <span className="h-3 w-3 rounded-full bg-muted" />
          </div>

          <div
            role="tablist"
            aria-label="Visualização do código"
            className="flex items-center gap-1 font-mono text-xs"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "config"}
              onClick={() => setActiveTab("config")}
              className={`min-h-[30px] rounded-md px-2.5 py-1 transition ${
                activeTab === "config"
                  ? "bg-white/12 text-brand"
                  : "text-code-muted hover:text-code-text"
              }`}
            >
              perfil.ts
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "terminal"}
              onClick={() => setActiveTab("terminal")}
              className={`min-h-[30px] rounded-md px-2.5 py-1 transition ${
                activeTab === "terminal"
                  ? "bg-white/12 text-brand"
                  : "text-code-muted hover:text-code-text"
              }`}
            >
              terminal
            </button>
          </div>
        </div>

        {/* Code / Terminal body */}
        <div className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed text-code-text sm:p-6">
          {activeTab === "config" ? (
            <pre>
              <code>
                <span className="text-code-muted">{"// arquitetura & foco"}</span>
                {"\n"}
                <span className="text-brand">export const</span>{" "}
                <span className="text-code-text">developer</span> = {"{"}
                {"\n"}
                {"  "}nome: <span className="text-code-orange">&quot;Saimon Cabrera&quot;</span>,
                {"\n"}
                {"  "}foco: <span className="text-code-orange">&quot;Web &amp; UI Engineering&quot;</span>,
                {"\n"}
                {"  "}stack: [
                {"\n"}
                {"    "}
                <span className="text-brand">&quot;Next.js&quot;</span>,{" "}
                <span className="text-brand">&quot;TypeScript&quot;</span>,
                {"\n"}
                {"    "}
                <span className="text-brand">&quot;React&quot;</span>,{" "}
                <span className="text-brand">&quot;Tailwind CSS&quot;</span>,
                {"\n"}
                {"  "}],
                {"\n"}
                {"  "}principios: [
                <span className="text-code-orange">&quot;clareza&quot;</span>,{" "}
                <span className="text-code-orange">&quot;a11y&quot;</span>,{" "}
                <span className="text-code-orange">&quot;velocidade&quot;</span>],
                {"\n"}
                {"  "}disponivel: <span className="text-brand">true</span>,
                {"\n"}
                {"};"}
              </code>
            </pre>
          ) : (
            <div className="space-y-3">
              <div>
                <p>
                  <span className="text-brand">$</span>{" "}
                  <span>npm run portfolio:status</span>
                </p>
                <p className="mt-1.5 text-code-muted">
                  Verificando design tokens e contraste...
                </p>
              </div>
              <div className="space-y-1">
                <p>
                  <span className="text-brand">✓</span> Tipografia: Space Grotesk · Inter · JetBrains Mono
                </p>
                <p>
                  <span className="text-brand">✓</span> Paleta: #FFFFFF · #F6F8FA · #4CC5C7 · #F26419
                </p>
                <p>
                  <span className="text-brand">✓</span> Contraste Aqua + Grafite: 7.6:1 (AAA)
                </p>
                <p>
                  <span className="text-code-orange">→</span> Pronto para novos projetos!
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer strip */}
        <div className="flex items-center justify-between border-t border-code-border bg-black/20 px-4 py-2.5 font-mono text-xs text-code-muted">
          <span>UTF-8 · pt-BR</span>
          <span className="inline-flex items-center gap-1.5 text-brand">
            <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
            online
          </span>
        </div>
      </div>
    </div>
  );
}
