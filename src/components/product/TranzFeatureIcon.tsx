import { CalendarCheck, Car, Map, Plane, Route, ShieldCheck, Smartphone, Users, type LucideIcon } from "lucide-react";
import type { TranzIcon } from "@/content/site";

const icons: Record<TranzIcon, LucideIcon> = {
  calendar: CalendarCheck,
  route: Route,
  car: Car,
  plane: Plane,
  map: Map,
  smartphone: Smartphone,
  users: Users,
  shield: ShieldCheck,
};

export function TranzFeatureIcon({ name }: { name: TranzIcon }) {
  const Icon = icons[name];
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand-soft">
      <Icon className="size-5" aria-hidden />
    </span>
  );
}
