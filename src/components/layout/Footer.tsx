import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Container } from "@/components/ui/Section";
import { nav, services, site, tranz } from "@/content/site";

/**
 * Traditional multi-column footer — adapted from 21st.dev "Footer With Newsletter"
 * (balick/footer-01): brand + description, link columns, bottom bar, oversized wordmark.
 */
const columns = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.title, href: `/services/#${s.slug}` })),
  },
  {
    title: "Product",
    links: [
      { label: tranz.name, href: "/tranz-ai" },
      { label: "Features", href: "/tranz-ai/#features" },
      { label: "Request a demo", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: nav.filter((n) => n.href !== "/tranz-ai").map((n) => ({ label: n.label, href: n.href })),
  },
];

export function Footer() {
  return (
    <footer className="surface-light relative overflow-hidden border-t border-edge/10 bg-paper">
      <Container className="pt-16 sm:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="flex max-w-sm flex-col gap-6">
            <Link href="/" aria-label="AiTion Labs — home" className="w-fit">
              <Logo variant="light" showTagline markClassName="h-10 w-auto" textClassName="text-2xl" />
            </Link>
            <p className="text-sm leading-6 text-slate-soft">{site.description}</p>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex w-fit items-center gap-2 text-sm font-medium text-mist transition-colors hover:text-brand-soft"
            >
              <Mail className="size-4 text-brand-soft" aria-hidden /> {site.email}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="text-sm font-semibold text-mist">{col.title}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={l.href} className="text-sm text-slate-soft transition-colors hover:text-mist">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-edge/10 py-8 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2 text-sm text-slate-soft sm:flex-row sm:items-center sm:gap-6">
            <span>
              © {site.year} {site.name}. All rights reserved.
            </span>
            <span className="font-mono text-xs tracking-[0.3em] uppercase">{site.tagline}</span>
          </div>
          <div className="flex items-center gap-1">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`AiTion Labs on ${s.label}`}
                className="inline-flex size-9 items-center justify-center rounded-lg text-slate-soft transition-colors hover:bg-edge/10 hover:text-mist"
              >
                <SocialIcon name={s.icon} className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>
      </Container>

      <Container aria-hidden className="pointer-events-none select-none">
        <p className="-mb-[0.22em] bg-gradient-to-b from-brand-soft/20 to-transparent bg-clip-text text-center text-[clamp(3rem,13vw,12rem)] leading-none font-bold whitespace-nowrap tracking-tighter text-transparent">
          AiTion Labs
        </p>
      </Container>
    </footer>
  );
}
