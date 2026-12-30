"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { CloseIcon, MenuIcon } from "@/components/Icons";

const NAV_LINKS = [
  { href: "#sobre", label: "Sobre" },
  { href: "#stack", label: "Stack" },
  { href: "#projetos", label: "Projetos" },
  { href: "#trajetoria", label: "Trajetória" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a
          href="#inicio"
          className="group inline-flex min-h-[40px] items-center gap-3 rounded-lg"
        >
          <span
            className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-sm font-bold text-foreground transition group-hover:scale-105"
            aria-hidden="true"
          >
            {PROFILE.initials}
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full border-2 border-background bg-accent" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-foreground sm:text-lg">
            {PROFILE.name}
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[40px] items-center rounded-lg px-3.5 text-sm font-medium text-muted transition hover:bg-surface hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contato"
            className="ml-3 inline-flex min-h-[40px] items-center rounded-lg border border-border-strong bg-surface px-4 text-sm font-medium text-foreground transition hover:border-foreground hover:bg-background"
          >
            Contato
          </a>
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-strong bg-surface text-foreground transition hover:border-foreground md:hidden"
        >
          {menuOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          className="border-t border-border-subtle bg-background px-5 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-foreground transition hover:bg-surface hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contato"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                Entrar em contato
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
