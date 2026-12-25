import { Container } from "@/components/ui/Section";
import { pillars } from "@/content/site";

export function Pillars() {
  return (
    <section className="border-y border-edge/10 bg-ink-800/50">
      <Container>
        <dl className="grid grid-cols-2 divide-edge/10 lg:grid-cols-4 lg:divide-x">
          {pillars.map((p) => (
            <div key={p.label} className="flex flex-col px-6 py-9 text-center">
              <dt className="order-2 mt-2 text-sm text-slate-soft">{p.label}</dt>
              <dd className="text-2xl font-bold tracking-tight text-mist sm:text-3xl">{p.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
