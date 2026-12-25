import clsx from "clsx";
import { Plane } from "lucide-react";
import { TranzWordmark } from "./TranzWordmark";

/** Illustrative dispatch-board mockup for tranZ AI (sample data, not live). */
const rows = [
  { time: "08:15", passenger: "Arrival · DXB T3", flight: "Landed 07:58", driver: "Own fleet", status: "On trip", tone: "live" },
  { time: "09:30", passenger: "Hotel → Business Bay", flight: "", driver: "Own fleet", status: "Assigned", tone: "ok" },
  { time: "10:45", passenger: "Departure · DXB T1", flight: "Departs 13:10", driver: "Partner", status: "Outsourced", tone: "partner" },
  { time: "12:00", passenger: "Marina → Abu Dhabi", flight: "", driver: "—", status: "Unassigned", tone: "warn" },
] as const;

const toneClass: Record<(typeof rows)[number]["tone"], string> = {
  live: "bg-emerald-400/15 text-emerald-300",
  ok: "bg-brand-soft/15 text-brand-soft",
  partner: "bg-amber-400/15 text-amber-300",
  warn: "bg-rose-400/15 text-rose-300",
};

export function TranzMock({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={clsx(
        "overflow-hidden rounded-3xl border border-edge/10 bg-ink-800 shadow-[0_30px_80px_-20px_rgba(61,90,254,0.45)]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-edge/10 px-5 py-3.5">
        <TranzWordmark className="text-base" />
        <div className="flex gap-1.5">
          {["Dispatch", "Fleet", "Live"].map((t, i) => (
            <span
              key={t}
              className={clsx("rounded-full px-3 py-1 text-[0.7rem] font-medium", i === 0 ? "bg-edge/10 text-mist" : "text-slate-soft")}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 p-5">
        {[
          ["Today", "24 jobs"],
          ["On trip", "6 drivers"],
          ["Service due", "2 vehicles"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-2xl border border-edge/5 bg-ink-700/60 p-3">
            <p className="text-[0.65rem] text-slate-soft">{k}</p>
            <p className="mt-1 text-sm font-semibold">{v}</p>
          </div>
        ))}
      </div>

      <ul className="divide-y divide-edge/5 px-5 pb-5">
        {rows.map((r) => (
          <li key={r.time} className="flex items-center gap-3 py-3 text-xs">
            <span className="w-11 shrink-0 font-mono text-slate-soft">{r.time}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-mist">{r.passenger}</p>
              {r.flight && (
                <p className="mt-0.5 flex items-center gap-1 text-[0.65rem] text-slate-soft">
                  <Plane className="size-3" /> {r.flight}
                </p>
              )}
            </div>
            <span className="hidden w-16 shrink-0 text-slate-soft sm:block">{r.driver}</span>
            <span className={clsx("shrink-0 rounded-full px-2.5 py-1 text-[0.65rem] font-semibold", toneClass[r.tone])}>
              {r.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
