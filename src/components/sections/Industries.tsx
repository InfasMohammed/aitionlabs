"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Check, CircleCheck, Palmtree, ShoppingBag, Truck, type LucideIcon } from "lucide-react";
import { Container, Eyebrow } from "@/components/ui/Section";
import { industries, type IndustryIcon } from "@/content/site";

const icons: Record<IndustryIcon, LucideIcon> = { truck: Truck, palm: Palmtree, bag: ShoppingBag };

/** Tabbed "Industries we serve" section for the home page. */
export function Industries() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = industries[active];
  const Icon = icons[item.icon];

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const n = industries.length;
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <section className="surface-light bg-snow py-20 sm:py-28">
      <Container className="reveal">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Industries</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-5xl">
            Built for the industries we know.
          </h2>
          <p className="mt-5 text-lg text-pretty text-slate-soft">
            We focus on transportation, tourism and e-commerce — where agentic AI and great websites remove hours of
            manual work every day.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Industries"
          onKeyDown={onKey}
          className="mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-edge/10 bg-ink-800/70 p-1.5"
        >
          {industries.map((ind, i) => {
            const TabIcon = icons[ind.icon];
            const selected = i === active;
            return (
              <button
                key={ind.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`tab-${ind.id}`}
                aria-selected={selected}
                aria-controls={`panel-${ind.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={clsx(
                  "inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                  selected ? "bg-brand text-white" : "text-slate-soft hover:text-mist",
                )}
              >
                <TabIcon className="size-4" aria-hidden />
                {ind.label}
              </button>
            );
          })}
        </div>

        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          className="animate-[fade-in_0.4s_ease-out] mt-8 grid items-center gap-10 rounded-[2rem] border border-edge/10 bg-ink-800/60 p-7 sm:p-12 lg:grid-cols-2"
        >
          <div>
            <span className="inline-flex rounded-full border border-brand-soft/40 px-3 py-1 text-xs font-semibold text-brand-soft">
              {item.tag}
            </span>
            <h3 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{item.title}</h3>
            <p className="mt-5 text-lg text-pretty text-slate-soft">{item.body}</p>
            <ul className="mt-7 space-y-3">
              {item.points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0 text-brand-soft" aria-hidden />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Link
              href={item.link.href}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-soft hover:text-mist"
            >
              {item.link.label} <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          {/* Illustrative visual: the kind of work an agent completes in this industry */}
          <div
            aria-hidden
            className="relative overflow-hidden rounded-3xl border border-edge/10 bg-gradient-to-br from-brand/40 via-ink-700 to-ink-800 p-6 sm:p-8"
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
            <Icon className="pointer-events-none absolute -right-6 -bottom-6 size-48 text-edge/5" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-brand text-white">
                  <Icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">AI agent · {item.label}</p>
                  <p className="text-xs text-slate-soft">Working in the background</p>
                </div>
                <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-300">
                  <span className="size-2 animate-pulse-node rounded-full bg-emerald-400" /> Active
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {item.tasks.map((t, i) => (
                  <li
                    key={t}
                    className="flex items-center gap-3 rounded-2xl border border-edge/10 bg-ink-800/80 px-4 py-3.5 text-sm backdrop-blur"
                    style={{ animation: `fade-in 0.5s ease-out ${0.15 * (i + 1)}s both` }}
                  >
                    <CircleCheck className="size-4 shrink-0 text-brand-soft" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-slate-soft">Example tasks · people approve the decisions that matter</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
