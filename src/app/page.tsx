import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { Pillars } from "@/components/sections/Pillars";
import { AgenticSteps } from "@/components/sections/AgenticSteps";
import { ServicesPreview } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { UseCaseGrid } from "@/components/sections/UseCases";
import { CTA } from "@/components/sections/CTA";
import { TranzSpotlight } from "@/components/product/TranzSpotlight";
import { Industries } from "@/components/sections/Industries";
import { Section, SectionHeading } from "@/components/ui/Section";

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <AgenticSteps />
      <ServicesPreview />
      <Industries />
      <TranzSpotlight />
      <Process />
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Use cases"
            title="Hours of manual work, delivered automatically."
            intro="A few examples of the workflows our AI agents can take on."
          />
          <Link href="/use-cases" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-soft hover:text-mist">
            All use cases <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-14">
          <UseCaseGrid limit={3} />
        </div>
      </Section>
      <CTA />
    </>
  );
}
