import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow, Section } from "@/components/ui/Section";
import { tranz } from "@/content/site";
import { TranzMock } from "./TranzMock";
import { TranzWordmark } from "./TranzWordmark";

/** Home-page product spotlight. */
export function TranzSpotlight() {
  return (
    <Section className="relative overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 right-0 h-[500px] w-[600px] -translate-y-1/2 rounded-full bg-brand/20 blur-[140px]" />
      <div className="relative grid items-center gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow>Our product</Eyebrow>
          <h2 className="mt-5 text-4xl sm:text-5xl">
            <TranzWordmark />
          </h2>
          <p className="mt-5 text-lg text-pretty text-slate-soft">{tranz.summary}</p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {tranz.features.slice(0, 6).map((f) => (
              <li key={f.title} className="flex items-center gap-3 text-sm">
                <Check className="size-4 shrink-0 text-brand-soft" aria-hidden />
                {f.title}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/tranz-ai">
              Explore tranZ AI <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Request a demo
            </ButtonLink>
          </div>
        </div>
        <TranzMock />
      </div>
    </Section>
  );
}
