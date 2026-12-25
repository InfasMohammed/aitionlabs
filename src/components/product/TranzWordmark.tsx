import clsx from "clsx";

/** Text wordmark for tranZ AI — swap for the product logo when it's ready. */
export function TranzWordmark({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-baseline font-bold tracking-tight", className)}>
      <span className="text-mist">tran</span>
      <span className="text-brand-soft">Z</span>
      <span className="ml-[0.25em] rounded-md bg-brand px-[0.35em] py-[0.05em] text-[0.7em] text-white">AI</span>
    </span>
  );
}
