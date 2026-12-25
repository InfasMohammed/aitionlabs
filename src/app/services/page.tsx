import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero, Section } from "@/components/ui/Section";
import { ServiceIcon } from "@/components/sections/ServiceIcon";
import { Process } from "@/components/sections/Process";
import { CTA } from "@/components/sections/CTA";
import { services } from "@/content/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Agentic AI SaaS products, custom AI agents and copilots, SaaS platforms, web apps and websites, and AI integration for existing software.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            AI that <span className="text-gradient">does the work</span>, built end to end.
          </>
        }
        intro="We take products from idea to launch: strategy, design, AI engineering, cloud infrastructure and ongoing improvement."
      />

      <Section tone="white">
        <div className="divide-y divide-edge/10">
          {services.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-28 gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-[auto_1fr_1fr] lg:gap-14"
            >
              <div className="flex items-start gap-5 lg:w-16 lg:flex-col">
                <ServiceIcon name={s.icon} />
                <span className="font-mono text-xs font-bold tracking-[0.3em] text-slate-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h2 className="text-3xl font-bold tracking-tight">{s.title}</h2>
                <p className="mt-4 text-lg text-slate-soft">{s.summary}</p>
              </div>
              <ul className="grid content-start gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3 rounded-2xl border border-edge/10 bg-ink-800/60 px-4 py-3 text-sm">
                    <Check className="size-4 shrink-0 text-brand-soft" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Process />
      <CTA />
    </>
  );
}
