import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/Section";
import { CTA } from "@/components/sections/CTA";
import { TranzMock } from "@/components/product/TranzMock";
import { TranzWordmark } from "@/components/product/TranzWordmark";
import { TranzFeatureIcon } from "@/components/product/TranzFeatureIcon";
import { tranz } from "@/content/site";

export const metadata: Metadata = {
  title: "tranZ AI — Operations platform for transport companies",
  description: tranz.summary,
};

export default function TranzPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-edge/5 pt-36 pb-20 sm:pt-44 sm:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Eyebrow>An AiTion Labs product</Eyebrow>
            <h1 className="mt-5 text-6xl sm:text-7xl">
              <TranzWordmark />
            </h1>
            <p className="mt-6 text-2xl font-semibold tracking-tight">{tranz.tagline}</p>
            <p className="mt-5 max-w-xl text-lg text-pretty text-slate-soft">{tranz.summary}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink href="/contact">
                Request a demo <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="#features" variant="secondary">
                See features
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-slate-soft">Formerly known as {tranz.formerly}.</p>
          </div>
          <TranzMock />
        </Container>
      </section>

      <Section id="features" tone="light" className="scroll-mt-20">
        <SectionHeading
          eyebrow="Features"
          title="Everything your operations team runs on."
          intro={tranz.audience}
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tranz.features.map((f) => (
            <div key={f.title} className="rounded-3xl border border-edge/10 bg-ink-800/70 p-6">
              <TranzFeatureIcon name={f.icon} />
              <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-soft">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-start gap-4 rounded-3xl border border-brand-soft/30 bg-gradient-to-r from-brand/20 to-transparent p-6 sm:items-center">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand text-white">
            <Sparkles className="size-5" aria-hidden />
          </span>
          <p className="text-mist">
            <span className="font-semibold">Coming next: </span>
            <span className="text-slate-soft">{tranz.roadmap}</span>
          </p>
        </div>
      </Section>

      <CTA />
    </>
  );
}
