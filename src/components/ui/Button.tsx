import Link from "next/link";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-brand text-white shadow-[0_0_0_1px_rgb(123_140_255/0.4),0_8px_30px_-8px_rgb(61_90_254/0.7)] hover:bg-brand-600",
  secondary: "border border-edge/15 bg-edge/5 text-mist hover:border-edge/30 hover:bg-edge/10",
  ghost: "text-mist hover:text-brand-soft",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

type LinkProps = { href: string; variant?: Variant; className?: string; children: ReactNode };

export function ButtonLink({ href, variant = "primary", className, children }: LinkProps) {
  return (
    <Link href={href} className={clsx(base, styles[variant], className)}>
      {children}
    </Link>
  );
}

type BtnProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant = "primary", className, ...props }: BtnProps) {
  return <button className={clsx(base, styles[variant], className)} {...props} />;
}
