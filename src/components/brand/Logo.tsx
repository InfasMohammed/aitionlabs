import clsx from "clsx";
import { LogoMark, type LogoVariant } from "./LogoMark";

type Props = {
  variant?: Exclude<LogoVariant, "blue">;
  showTagline?: boolean;
  className?: string;
  /** Tailwind size class for the mark, e.g. "h-9" */
  markClassName?: string;
  /** Tailwind text size for the wordmark */
  textClassName?: string;
};

/** Full lockup: wired "Ai" mark + AiTion Labs wordmark (+ optional tagline). */
export function Logo({
  variant = "dark",
  showTagline = false,
  className,
  markClassName = "h-9 w-auto",
  textClassName = "text-2xl",
}: Props) {
  const dark = variant === "dark";
  return (
    <span className={clsx("inline-flex items-center gap-3", className)}>
      <LogoMark variant={variant} className={markClassName} />
      <span className="flex flex-col leading-none">
        <span className={clsx("font-sans tracking-tight", textClassName)}>
          <span className={clsx("font-bold", dark ? "text-brand-soft" : "text-brand")}>Ai</span>
          <span className={clsx("font-bold", dark ? "text-mist" : "text-ink")}>Tion</span>
          <span className={clsx("ml-[0.22em] font-normal", dark ? "text-slate-soft" : "text-slate-ink")}>Labs</span>
        </span>
        {showTagline && (
          <span
            className={clsx(
              "mt-2 font-mono text-[0.6rem] font-bold uppercase tracking-[0.42em]",
              dark ? "text-slate-soft" : "text-slate-ink",
            )}
          >
            AI Innovation Labs
          </span>
        )}
      </span>
    </span>
  );
}
