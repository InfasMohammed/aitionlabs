import { useCases } from "@/content/site";

type UseCase = (typeof useCases)[number];

export function UseCaseCard({ item }: { item: UseCase }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-edge/10 bg-gradient-to-b from-ink-700/80 to-ink-800/60 p-7 transition-colors duration-300 hover:border-brand-soft/40">
      <span className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.25em] text-brand-soft">{item.area}</span>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-balance">{item.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-soft">{item.summary}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {item.tags.map((t) => (
          <li key={t} className="rounded-full border border-edge/10 px-3 py-1 text-xs text-slate-soft">
            {t}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function UseCaseGrid({ limit }: { limit?: number }) {
  const items = limit ? useCases.slice(0, limit) : useCases;
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((u) => (
        <UseCaseCard key={u.slug} item={u} />
      ))}
    </div>
  );
}
