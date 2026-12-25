import { Bot, Globe, LayoutTemplate, Plug, ScanSearch, Sparkles, type LucideIcon } from "lucide-react";
import type { ServiceIcon as IconName } from "@/content/site";

const icons: Record<IconName, LucideIcon> = {
  bot: Bot,
  sparkles: Sparkles,
  layout: LayoutTemplate,
  plug: Plug,
  globe: Globe,
  audit: ScanSearch,
};

export function ServiceIcon({ name }: { name: IconName }) {
  const Icon = icons[name];
  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-brand-soft/30 bg-brand/15 text-brand-soft">
      <Icon className="size-6" aria-hidden />
    </span>
  );
}
