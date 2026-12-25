import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/content/site";

/** Floating WhatsApp button, shown on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with AiTion Labs on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-[#128c7e] text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.5)] transition-colors hover:bg-[#0f766b] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
