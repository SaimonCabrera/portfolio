import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewProps {
  variant: ProjectItem["previewVariant"];
}

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-code-border bg-code-bg p-4"
    >
      {/* Top window bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="h-2.5 w-2.5 rounded-full bg-brand" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted" />
        </div>
        <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-code-muted">
          {variant === "analytics" && "dashboard.app"}
          {variant === "design-system" && "ui-kit.docs"}
          {variant === "ecommerce" && "catalogo.shop"}
          {variant === "api-monitor" && "status.api"}
        </span>
      </div>

      {/* Bespoke mini UI */}
      {variant === "analytics" && (
        <div className="mt-3 grid flex-1 grid-cols-12 gap-2.5">
          <div className="col-span-4 flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2.5">
            <span className="font-mono text-[10px] text-code-muted">Conversão</span>
            <span className="font-display text-lg font-bold text-brand">24,8%</span>
            <span className="font-mono text-[10px] text-code-orange">+4,2% ▲</span>
          </div>
          <div className="col-span-8 flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-code-muted">Tráfego semanal</span>
              <span className="h-1.5 w-10 rounded-full bg-brand/40" />
            </div>
            <div className="mt-2 flex h-16 items-end gap-1.5">
              {[38, 62, 48, 76, 65, 92, 80].map((height, idx) => (
                <span
                  key={idx}
                  className={`flex-1 rounded-t-sm ${
                    idx === 5 ? "bg-accent" : idx % 2 === 0 ? "bg-brand/70" : "bg-brand"
                  }`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
          <div className="col-span-12 flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-2">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span className="h-1.5 flex-1 rounded-full bg-white/15" />
            <span className="font-mono text-[10px] text-code-muted">latência 42ms</span>
          </div>
        </div>
      )}

      {variant === "design-system" && (
        <div className="mt-3 grid flex-1 grid-cols-12 gap-2.5">
          <div className="col-span-5 flex flex-col gap-2 rounded-lg border border-white/10 bg-white/5 p-2.5">
            <span className="font-mono text-[10px] text-code-muted">Swatches</span>
            <div className="grid grid-cols-2 gap-1.5">
              <span className="h-7 rounded-md bg-white" />
              <span className="h-7 rounded-md bg-surface" />
              <span className="h-7 rounded-md bg-brand" />
              <span className="h-7 rounded-md bg-accent" />
            </div>
          </div>
          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="space-y-1.5">
              <span className="block font-mono text-[10px] text-code-muted">Space Grotesk · 700</span>
              <span className="block font-display text-base font-bold text-code-text">
                Aa Bb Cc
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <span className="rounded bg-accent px-2.5 py-1 font-mono text-[10px] font-medium text-white">
                CTA
              </span>
              <span className="rounded bg-brand px-2.5 py-1 font-mono text-[10px] font-medium text-foreground">
                Badge
              </span>
              <span className="rounded border border-white/25 px-2.5 py-1 font-mono text-[10px] text-code-text">
                Secundário
              </span>
            </div>
          </div>
        </div>
      )}

      {variant === "ecommerce" && (
        <div className="mt-3 grid flex-1 grid-cols-3 gap-2.5">
          {[
            { accent: "bg-brand", label: "Novo" },
            { accent: "bg-accent", label: "-20%" },
            { accent: "bg-white/20", label: "Top" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2"
            >
              <div className="relative flex h-16 items-center justify-center rounded-md bg-white/8">
                <span className={`h-8 w-8 rounded-full ${item.accent} opacity-90`} />
                <span
                  className={`absolute top-1 left-1 rounded px-1.5 py-0.5 font-mono text-[9px] font-medium ${
                    idx === 0
                      ? "bg-brand text-foreground"
                      : idx === 1
                        ? "bg-accent text-white"
                        : "bg-white/15 text-code-text"
                  }`}
                >
                  {item.label}
                </span>
              </div>
              <div className="mt-2 space-y-1">
                <span className="block h-1.5 w-3/4 rounded-full bg-white/30" />
                <span className="block h-1.5 w-1/2 rounded-full bg-brand/60" />
              </div>
            </div>
          ))}
        </div>
      )}

      {variant === "api-monitor" && (
        <div className="mt-3 flex flex-1 flex-col justify-between gap-2">
          {[
            { name: "api-gateway", ms: "34ms", ok: true },
            { name: "auth-service", ms: "51ms", ok: true },
            { name: "webhooks-worker", ms: "118ms", ok: false },
          ].map((svc) => (
            <div
              key={svc.name}
              className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${svc.ok ? "bg-brand" : "bg-accent"}`}
                />
                <span className="font-mono text-[11px] text-code-text">{svc.name}</span>
              </div>
              <div className="hidden items-center gap-0.5 sm:flex">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-3 w-1 rounded-xs ${
                      !svc.ok && i === 9 ? "bg-accent" : "bg-brand/75"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] text-code-muted">{svc.ms}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
