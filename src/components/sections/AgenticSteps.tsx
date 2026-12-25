import { MessageSquare, Workflow } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { agenticSteps } from "@/content/site";

/** "Answers vs. gets work done" — what makes agentic AI different. */
export function AgenticSteps({ tone = "white" }: { tone?: "dark" | "light" | "white" }) {
  return (
    <Section tone={tone}>
      <SectionHeading
        eyebrow="Why agentic AI"
        title={
          <>
            Most AI tools answer questions. <span className="text-gradient">Agentic AI gets work done.</span>
          </>
        }
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_2fr]">
        <div className="rounded-3xl border border-edge/10 bg-ink-800/40 p-7">
          <span className="grid size-12 place-items-center rounded-2xl border border-edge/10 text-slate-soft">
            <MessageSquare className="size-6" aria-hidden />
          </span>
          <h3 className="mt-6 text-xl font-semibold text-slate-soft">A typical AI tool</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-soft">
            You ask, it answers — then you still copy the result, switch tools and do the work yourself.
          </p>
        </div>

        <div className="rounded-3xl border border-brand-soft/40 bg-gradient-to-br from-brand/20 to-ink-800/60 p-7">
          <span className="grid size-12 place-items-center rounded-2xl bg-brand text-white">
            <Workflow className="size-6" aria-hidden />
          </span>
          <h3 className="mt-6 text-xl font-semibold">An AiTion Labs agent</h3>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2">
            {agenticSteps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft/20 font-mono text-xs font-bold text-brand-soft">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
