import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui/Section";
import { UseCaseGrid } from "@/components/sections/UseCases";
import { AgenticSteps } from "@/components/sections/AgenticSteps";
import { CTA } from "@/components/sections/CTA";

export const metadata: Metadata = {
  title: "Use cases",
  description: "Examples of business workflows AiTion Labs' AI agents can automate end to end.",
};

export default function UseCasesPage() {
  return (
    <>
      <PageHero
        eyebrow="Use cases"
        title={
          <>
            Agents for the work that <span className="text-gradient">slows you down</span>.
          </>
        }
        intro="Our AI agents automate real business workflows end to end — connected to your systems, with people approving the decisions that matter. Here are some of the ways they can help."
      />
      <Section tone="light">
        <UseCaseGrid />
      </Section>
      <AgenticSteps tone="dark" />
      <CTA />
    </>
  );
}
