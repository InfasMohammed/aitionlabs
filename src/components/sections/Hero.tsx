import { ArrowRight, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/brand/LogoMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { hero } from "@/content/site";

/** Deterministic network of nodes for the hero backdrop. */
const nodes: [number, number][] = [
  [80, 120], [220, 60], [340, 180], [180, 260], [60, 380], [300, 340],
  [460, 80], [560, 220], [440, 300], [620, 400], [700, 120], [820, 260],
  [760, 380], [900, 140], [960, 320], [1080, 80], [1120, 240], [1040, 420],
];
const edges: [number, number][] = [
  [0, 1], [1, 2], [0, 3], [2, 3], [3, 4], [3, 5], [2, 6], [6, 7], [5, 8], [7, 8],
  [8, 9], [7, 10], [10, 11], [9, 12], [11, 12], [10, 13], [13, 14], [12, 14],
  [13, 15], [15, 16], [14, 16], [16, 17], [14, 17],
];

function NetworkBackdrop() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1160 480"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]"
    >
      <g stroke="#7B8CFF" strokeOpacity={0.35} strokeWidth={1}>
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      <g fill="#7B8CFF">
        {nodes.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 4 === 0 ? 4.5 : 3}
            className="animate-pulse-node"
            style={{ animationDelay: `${(i % 6) * 0.5}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]" />
      <NetworkBackdrop />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-brand/30 blur-[140px]" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-edge/10 bg-edge/5 px-4 py-1.5 text-xs font-medium text-slate-soft">
            <Sparkles className="size-3.5 text-brand-soft" aria-hidden />
            {hero.badge}
          </div>
          <h1 className="mt-7 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {hero.title.before} <span className="text-gradient">{hero.title.highlight}</span>
            {hero.title.after}
          </h1>
          <p className="mt-7 max-w-xl text-lg text-pretty text-slate-soft sm:text-xl">{hero.intro}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/contact">
              Start a project <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/use-cases" variant="secondary">
              See what agents can do
            </ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto hidden aspect-square w-full max-w-md lg:block">
          <div className="absolute inset-8 rounded-[3rem] border border-edge/10 bg-ink-800/60 backdrop-blur-sm" />
          <div className="absolute inset-0 grid place-items-center animate-float">
            <LogoMark variant="dark" animated className="w-3/5 drop-shadow-[0_0_40px_rgba(123,140,255,0.45)]" />
          </div>
          <span className="absolute bottom-14 left-1/2 -translate-x-1/2 font-mono text-[0.65rem] font-bold tracking-[0.45em] text-slate-soft uppercase">
            AI Innovation Labs
          </span>
        </div>
      </Container>

    </section>
  );
}
