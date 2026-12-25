import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { Card, Section, SectionHeading } from "@/components/ui/Section";
import { services } from "@/content/site";
import { ServiceIcon } from "./ServiceIcon";

/** Bento grid: the lead service gets a large feature tile, the rest fill around it. */
export function ServicesPreview() {
  const [lead, ...rest] = services;

  return (
    <Section id="services">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Services"
          title="What we build."
          intro="Agentic AI products and custom agents, websites for new and growing businesses, website audits and fixes, SaaS platforms, and AI for the software you already have."
        />
        <Link
          href="/services"
          className="inline-flex items-center gap-1 text-sm font-semibold text-brand-soft hover:text-mist"
        >
          All services <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Feature tile */}
        <Link href={`/services/#${lead.slug}`} className="group sm:col-span-2 lg:row-span-2">
          <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-soft/30 bg-gradient-to-br from-brand/30 via-ink-800 to-ink-800 p-8 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand-soft/60 group-hover:shadow-[0_24px_60px_-24px_rgba(61,90,254,0.7)] sm:p-10">
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
            <LogoMark
              variant="dark"
              animated
              className="pointer-events-none absolute -top-6 -right-6 w-56 opacity-25 transition-opacity duration-500 group-hover:opacity-50 sm:w-72"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
                Flagship
              </span>
              <div className="mt-8">
                <ServiceIcon name={lead.icon} />
              </div>
              <h3 className="mt-6 max-w-md text-3xl font-bold tracking-tight text-balance sm:text-4xl">{lead.title}</h3>
              <p className="mt-4 max-w-lg text-lg text-slate-soft">{lead.summary}</p>
            </div>
            <ul className="relative mt-auto grid gap-3 pt-10 sm:grid-cols-2">
              {lead.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2.5 text-sm">
                  <Check className="size-4 shrink-0 text-brand-soft" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Link>

        {rest.map((s) => (
          <Link key={s.slug} href={`/services/#${s.slug}`} className="group">
            <Card className="h-full">
              <div className="flex items-start justify-between">
                <ServiceIcon name={s.icon} />
                <ArrowUpRight
                  className="size-5 text-slate-soft transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-soft"
                  aria-hidden
                />
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-soft">{s.summary}</p>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
