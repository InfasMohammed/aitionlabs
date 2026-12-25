import type { Metadata } from "next";
import Image from "next/image";
import { Quote } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { Card, PageHero, Section, SectionHeading } from "@/components/ui/Section";
import { CTA } from "@/components/sections/CTA";
import { founder, mission, values } from "@/content/site";
import { SocialIcon } from "@/components/ui/SocialIcon";

export const metadata: Metadata = {
  title: "About",
  description: "AiTion Labs (AI Innovation Labs) builds agentic AI software as a service. Our mission: make agentic AI practical for every business.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Making agentic AI <span className="text-gradient">practical</span> for every business.
          </>
        }
        intro="AiTion Labs (AI Innovation Labs) builds agentic AI software as a service — AI agents that understand goals, plan the steps, connect to your systems and get work done. We also build websites for new businesses and help established ones audit, fix and rebuild theirs."
      />

      <Section tone="white">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our mission" title="Practical AI for every business." />
            <p className="mt-6 border-l-2 border-brand-soft pl-5 text-xl font-medium text-mist">{mission}</p>
            <div className="mt-6 space-y-5 text-lg text-slate-soft">
              <p>
                Most AI tools answer questions. Our agents get work done — completing tasks on their own while
                keeping people in control of the decisions that matter.
              </p>
              <p>
                Our logo says the same thing: the &ldquo;Ai&rdquo; from our name, wired together like a neural
                network. The dot of the i is the lit output node — the moment intelligence turns into a
                result.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div className="col-span-2 grid aspect-[16/9] place-items-center rounded-[2rem] border border-edge/10 bg-paper">
              <LogoMark variant="light" className="h-1/2 w-auto" title="AiTion Labs mark on light" />
            </div>
            <div className="surface-dark grid aspect-square place-items-center rounded-[2rem] border border-edge/10 bg-ink-800">
              <LogoMark variant="dark" className="h-1/2 w-auto" title="AiTion Labs mark on dark" />
            </div>
            <div className="grid aspect-square place-items-center rounded-[2rem] bg-brand">
              <LogoMark variant="blue" className="h-1/2 w-auto" title="AiTion Labs mark on blue" />
            </div>
          </div>
        </div>
      </Section>

      <Section tone="light">
        <SectionHeading eyebrow="What we value" title="Built to be trusted." align="center" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Card key={v.title}>
              <span className="font-mono text-xs font-bold tracking-[0.3em] text-brand-soft">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-soft">{v.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-t border-edge/10">
        <SectionHeading eyebrow="Leadership" title="Meet the founder." />

        {/* Founder spotlight */}
        <article className="mt-14 grid items-center gap-10 rounded-[2rem] border border-edge/10 bg-ink-800/70 p-6 sm:p-10 md:grid-cols-[auto_1fr] md:gap-14">
          <div className="relative mx-auto w-56 sm:w-64">
            {/* glow + offset accent frame */}
            <div aria-hidden className="absolute -inset-6 rounded-full bg-brand/30 blur-3xl" />
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border-2 border-brand-soft/50" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-brand to-brand-soft p-[3px]">
              <div className="relative h-full w-full overflow-hidden rounded-[calc(1.75rem-3px)] bg-paper">
                <Image
                  src={founder.image}
                  alt={`${founder.name}, ${founder.role} of AiTion Labs`}
                  fill
                  sizes="256px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-brand-soft">{founder.role}</p>
            <h3 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{founder.name}</h3>
            <p className="mt-5 text-lg text-slate-soft">{founder.bio}</p>
            <blockquote className="mt-8 border-l-2 border-brand-soft pl-5">
              <Quote className="size-5 text-brand-soft" aria-hidden />
              <p className="mt-2 text-lg font-medium text-mist italic">&ldquo;{founder.quote}&rdquo;</p>
            </blockquote>
            <ul className="mt-8 flex flex-wrap gap-3">
              {founder.socials.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} on ${l.label}`}
                    className="inline-flex items-center gap-2 rounded-full border border-edge/15 px-4 py-2 text-sm font-semibold text-brand-soft transition-colors hover:border-brand-soft hover:text-mist"
                  >
                    <SocialIcon name={l.icon} className="size-4" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </article>

      </Section>

      <CTA />
    </>
  );
}
