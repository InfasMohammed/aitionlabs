import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { PageHero, Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Building something with AI? Talk to AiTion Labs about agentic AI, custom agents and SaaS products.",
};

const details = [
  { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsapp.display, href: site.whatsapp.href },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Location", value: site.location },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Building something with AI? <span className="text-gradient">Let&apos;s talk.</span>
          </>
        }
        intro="Tell us about the work you want automated or the product you want to build, and we will get back to you."
      />
      <Section tone="light">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">What happens next?</h2>
            <ol className="mt-6 space-y-5 text-slate-soft">
              <li><span className="font-mono text-brand-soft">01 ·</span> We review your message and get back to you.</li>
              <li><span className="font-mono text-brand-soft">02 ·</span> A discovery call to understand your goals and workflows.</li>
              <li><span className="font-mono text-brand-soft">03 ·</span> A clear proposal with scope, timeline and cost.</li>
            </ol>
            <ul className="mt-10 space-y-4">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4 rounded-2xl border border-edge/10 bg-ink-800/60 p-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand/15 text-brand-soft">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs text-slate-soft">{label}</p>
                    {href ? (
                      <a href={href} className="font-medium hover:text-brand-soft">{value}</a>
                    ) : (
                      <p className="font-medium">{value}</p>
                    )}
                  </div>
                </li>
              ))}
              {site.socials.map((so) => (
                <li key={so.label} className="flex items-center gap-4 rounded-2xl border border-edge/10 bg-ink-800/60 p-4">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand/15 text-brand-soft">
                    <SocialIcon name={so.icon} />
                  </span>
                  <div>
                    <p className="text-xs text-slate-soft">{so.label}</p>
                    <a href={so.href} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-brand-soft">
                      {so.handle}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
