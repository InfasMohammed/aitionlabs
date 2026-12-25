"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { interests, site } from "@/content/site";

type Fields = { name: string; email: string; company: string; interest: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", company: "", interest: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please tell us your name.";
  if (!f.email.trim()) e.email = "We need an email to reply to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "That email doesn't look right.";
  if (f.message.trim().length < 10) e.message = "A sentence or two about your project helps (10+ characters).";
  return e;
}

/**
 * Contact form. On submit it validates, then opens WhatsApp with the enquiry
 * pre-filled; the visitor taps send there. Nothing is stored or sent by the site.
 */
export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [chatUrl, setChatUrl] = useState("");

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    const text = [
      "New enquiry from aitionlabs.com",
      "",
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      fields.company.trim() && `Company: ${fields.company.trim()}`,
      fields.interest && `Interested in: ${fields.interest}`,
      "",
      fields.message.trim(),
    ]
      .filter((line, i) => line || i === 1 || i === 6)
      .join("\n");
    const url = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
    setChatUrl(url);
    // Open in a new tab; if the browser blocks it, the next screen has a link.
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (chatUrl) {
    return (
      <div role="status" className="flex flex-col items-center rounded-3xl border border-edge/10 bg-ink-800/70 p-10 text-center">
        <CheckCircle2 className="size-12 text-brand-soft" aria-hidden />
        <h2 className="mt-5 text-2xl font-bold">Almost done, {fields.name.trim().split(" ")[0]}!</h2>
        <p className="mt-3 max-w-sm text-slate-soft">
          Your message is ready in WhatsApp. Tap send there to reach us. You can also email{" "}
          <a className="text-brand-soft underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <a
          href={chatUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#128c7e] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f766b]"
        >
          <WhatsAppIcon className="size-5" /> Open WhatsApp
        </a>
        <Button
          variant="secondary"
          className="mt-4"
          onClick={() => {
            setFields(empty);
            setChatUrl("");
          }}
        >
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-3xl border border-edge/10 bg-ink-800/70 p-7 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" id="name" error={errors.name} required>
          <input id="field-name" autoComplete="name" value={fields.name} onChange={set("name")} {...inputProps(errors.name, "name")} />
        </Field>
        <Field label="Work email" id="email" error={errors.email} required>
          <input id="field-email" type="email" autoComplete="email" value={fields.email} onChange={set("email")} {...inputProps(errors.email, "email")} />
        </Field>
        <Field label="Company" id="company">
          <input id="field-company" autoComplete="organization" value={fields.company} onChange={set("company")} {...inputProps()} />
        </Field>
        <Field label="What do you need?" id="interest">
          <select id="field-interest" value={fields.interest} onChange={set("interest")} {...inputProps()}>
            <option value="">Choose one</option>
            {interests.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Tell us about your project" id="message" error={errors.message} required className="sm:col-span-2">
          <textarea id="field-message" rows={5} value={fields.message} onChange={set("message")} {...inputProps(errors.message, "message")} />
        </Field>
      </div>
      <Button type="submit" className="mt-8 w-full sm:w-auto">
        Send on WhatsApp <WhatsAppIcon className="size-5" />
      </Button>
    </form>
  );
}

function inputProps(error?: string, key?: string) {
  return {
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error && key ? `error-${key}` : undefined,
    className: clsx(
      "w-full rounded-2xl border bg-ink-700/40 px-4 py-3 text-mist placeholder:text-slate-soft/60 outline-none transition-colors focus:border-brand-soft",
      error ? "border-red-400/70" : "border-edge/10",
    ),
  };
}

function Field({
  label,
  id,
  error,
  required,
  className,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={`field-${id}`} className="mb-2 block text-sm font-medium">
        {label}
        {required && <span className="text-brand-soft"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`error-${id}`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
