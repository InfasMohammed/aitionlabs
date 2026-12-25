import clsx from "clsx";
import type { ReactNode } from "react";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={clsx("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  className,
  children,
  tone = "dark",
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  /** dark = navy (default), light = soft grey paper, white = pure white */
  tone?: "dark" | "light" | "white";
}) {
  return (
    <section
      id={id}
      className={clsx(
        "py-20 sm:py-28",
        tone === "light" && "surface-light bg-paper",
        tone === "white" && "surface-light bg-snow",
        className,
      )}
    >
      <Container className="reveal">{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={clsx(
        "font-mono text-xs font-bold uppercase tracking-[0.3em] text-brand-soft",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <Eyebrow className={tone === "light" ? "text-brand" : undefined}>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">{title}</h2>
      {intro && (
        <p className={clsx("mt-5 text-lg text-pretty", tone === "light" ? "text-slate-ink" : "text-slate-soft")}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={clsx(
        "rounded-3xl border border-edge/10 bg-ink-800/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-soft/40 hover:shadow-[0_20px_50px_-24px_rgba(61,90,254,0.55)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro: string }) {
  return (
    <section className="relative overflow-hidden border-b border-edge/5 pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]" />
      <Container className="relative">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-pretty text-slate-soft">{intro}</p>
      </Container>
    </section>
  );
}
