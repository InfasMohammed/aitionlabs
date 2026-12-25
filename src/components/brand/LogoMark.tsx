import clsx from "clsx";

export type LogoVariant = "dark" | "light" | "blue";

const palette: Record<LogoVariant, { letter: string; wire: string }> = {
  // on navy background
  dark: { letter: "#F4F6FA", wire: "#7B8CFF" },
  // on light / mist background
  light: { letter: "#0B1120", wire: "#3D5AFE" },
  // on brand-blue tile
  blue: { letter: "#FFFFFF", wire: "#0B1120" },
};

type Props = {
  variant?: LogoVariant;
  /** Simplified mark for very small sizes: no wires, just Λi with a lit dot. */
  simple?: boolean;
  /** Draw-in wires + pulsing output node. Respects prefers-reduced-motion. */
  animated?: boolean;
  className?: string;
  title?: string;
};

/**
 * The "Wired Ai" mark — the letters A and i connected like a neural network.
 * The dot of the i is the lit output node.
 */
export function LogoMark({ variant = "dark", simple = false, animated = false, className, title }: Props) {
  const { letter, wire } = palette[variant];
  const a11y = title ? { role: "img", "aria-label": title } : { "aria-hidden": true };

  if (simple) {
    return (
      <svg viewBox="0 0 160 150" className={className} {...a11y}>
        <polyline
          points="15,135 58,22 100,135"
          fill="none"
          stroke={letter}
          strokeWidth={18}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1={138} y1={72} x2={138} y2={130} stroke={letter} strokeWidth={18} strokeLinecap="round" />
        <circle cx={138} cy={30} r={14} fill={variant === "blue" ? "#FFFFFF" : wire} />
      </svg>
    );
  }

  const wireProps = animated ? { pathLength: 1, className: "wire-draw" } : {};

  return (
    <svg viewBox="0 0 160 150" className={clsx("overflow-visible", className)} {...a11y}>
      {/* Letterforms */}
      <g stroke={letter} strokeWidth={17} strokeLinecap="round" fill="none">
        <line x1={15} y1={135} x2={56} y2={24} />
        <line x1={60} y1={24} x2={100} y2={135} />
        <line x1={138} y1={72} x2={138} y2={130} />
      </g>
      {/* Wires */}
      <g stroke={wire} strokeWidth={5.5} strokeLinecap="round" fill="none">
        <path d="M58 16 L138 25" {...wireProps} />
        <path d="M138 25 L86 94" {...wireProps} style={animated ? { animationDelay: "0.35s" } : undefined} />
        <path d="M30 94 L86 94" {...wireProps} style={animated ? { animationDelay: "0.7s" } : undefined} />
      </g>
      {/* Nodes */}
      <g fill={wire}>
        <circle cx={58} cy={16} r={11} />
        <circle cx={30} cy={94} r={10} />
        <circle cx={86} cy={94} r={10} />
        <circle cx={138} cy={25} r={15} className={animated ? "animate-pulse-node" : undefined} />
      </g>
    </svg>
  );
}
