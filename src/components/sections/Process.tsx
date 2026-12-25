import { Section, SectionHeading } from "@/components/ui/Section";
import { process } from "@/content/site";

/** Light "mist" section — the process drawn as a wired network of steps. */
export function Process() {
  return (
    <Section tone="light">
      <SectionHeading tone="light" eyebrow="How we work" title="From idea to launch — and beyond." intro={process.intro} />

      <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
        {/* the wire connecting every node */}
        <span
          aria-hidden
          className="absolute top-[22px] right-[calc(20%-22px)] left-[22px] hidden h-[3px] rounded-full bg-gradient-to-r from-brand via-brand-soft to-brand md:block"
        />
        {process.steps.map((p) => (
          <li key={p.step} className="relative">
            <div className="flex items-center gap-4 md:flex-col md:items-start">
              <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-brand font-mono text-sm font-bold text-white ring-8 ring-paper">
                {p.step}
              </span>
              <h3 className="text-xl font-bold tracking-tight text-ink">{p.title}</h3>
            </div>
            <p className="mt-4 text-slate-ink">{p.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
