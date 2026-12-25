import { ArrowRight } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import Link from "next/link";
import { Container } from "@/components/ui/Section";
import { cta, site } from "@/content/site";

export function CTA() {
  return (
    <section className="surface-light bg-snow py-20 sm:py-28">
      <Container className="reveal">
        <div className="surface-dark relative overflow-hidden rounded-[2.5rem] border border-brand-soft/30 bg-ink bg-gradient-to-br from-brand/35 via-ink-800 to-ink px-8 py-16 sm:px-16 sm:py-20">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
          <LogoMark
            variant="dark"
            className="pointer-events-none absolute -right-10 -bottom-10 w-72 opacity-15 sm:w-96"
          />
          <div className="relative max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl">
              {cta.title} {cta.highlight}
            </h2>
            <p className="mt-5 text-lg text-slate-soft">{cta.body}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
              >
                Start a project <ArrowRight className="size-4" aria-hidden />
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center rounded-full px-6 py-3 text-sm font-semibold text-brand-soft hover:underline"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
