"use client";

import { useState, type FormEvent } from "react";
import { PROFILE } from "@/data/portfolio";
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/Icons";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Contato pelo portfólio — ${name || "Novo projeto"}`
  )}&body=${encodeURIComponent(`${message}\n\nDe: ${name} (${email})`)}`;

  function renderSocialIcon(label: string) {
    if (label === "GitHub") return <GitHubIcon className="h-4 w-4" />;
    if (label === "LinkedIn") return <LinkedInIcon className="h-4 w-4" />;
    return <InstagramIcon className="h-4 w-4" />;
  }

  return (
    <section
      id="contato"
      className="border-t border-border-subtle bg-surface py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 font-mono text-xs font-medium text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden="true" />
            Vamos conversar
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tem uma ideia ou vaga em mente?
          </h2>
          <p className="max-w-[48ch] text-base leading-relaxed text-muted">
            Estou aberto a oportunidades, freelas e parcerias para construir produtos web
            bem-feitos. Envie uma mensagem ou me chame diretamente por e-mail.
          </p>

          <div className="rounded-xl border border-border-subtle bg-background p-4">
            <p className="font-mono text-xs text-muted">E-mail direto</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 break-all font-mono text-sm font-medium text-foreground transition hover:text-accent"
              >
                <MailIcon className="h-4 w-4 shrink-0 text-muted" />
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 font-mono text-xs font-medium text-foreground transition hover:border-brand"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-3.5 w-3.5 text-foreground" />
                    Copiado
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-3.5 w-3.5" />
                    Copiar
                  </>
                )}
              </button>
            </div>
            <p aria-live="polite" className="visually-hidden">
              {copied ? "Endereço de e-mail copiado para a área de transferência." : ""}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-border-strong bg-background px-4 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent"
              >
                {renderSocialIcon(social.label)}
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border-subtle bg-background p-6 shadow-xs sm:p-8 lg:col-span-7">
          {submitted ? (
            <div role="status" aria-live="polite" className="space-y-4 py-6">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-foreground">
                <CheckIcon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground">
                Mensagem preparada com sucesso!
              </h3>
              <p className="max-w-[50ch] text-sm leading-relaxed text-muted sm:text-base">
                Obrigado, <strong className="text-foreground">{name}</strong>. Como este
                portfólio está em modo estático, clique abaixo para abrir seu aplicativo de
                e-mail já preenchido ou volte para editar sua mensagem.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-hover"
                >
                  Abrir no e-mail
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-border-strong bg-surface px-5 text-sm font-medium text-foreground transition hover:border-foreground"
                >
                  Editar mensagem
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-foreground"
                  >
                    Nome
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Seu nome"
                    className="min-h-[44px] w-full rounded-lg border border-border-strong bg-surface px-3.5 text-sm text-foreground transition placeholder:text-muted/80 focus:border-brand focus:bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-foreground"
                  >
                    E-mail
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="voce@empresa.com"
                    className="min-h-[44px] w-full rounded-lg border border-border-strong bg-surface px-3.5 text-sm text-foreground transition placeholder:text-muted/80 focus:border-brand focus:bg-background"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-foreground"
                >
                  Mensagem
                </label>
                <p id="message-hint" className="text-xs text-muted">
                  Conte brevemente sobre o projeto, prazo ou oportunidade.
                </p>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  aria-describedby="message-hint"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Olá! Gostaria de conversar sobre..."
                  className="w-full rounded-lg border border-border-strong bg-surface px-3.5 py-3 text-sm text-foreground transition placeholder:text-muted/80 focus:border-brand focus:bg-background"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-white transition hover:bg-accent-hover"
                >
                  Enviar mensagem
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
                <span className="font-mono text-xs text-muted">
                  Resposta em até 24h úteis
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
