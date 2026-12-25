"use client";

import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { budgets, interests, site } from "@/content/site";

type Fields = { name: string; email: string; company: string; interest: string; budget: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", company: "", interest: "", budget: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please tell us your name.";
  if (!f.email.trim()) e.email = "We need an email to reply to.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "That email doesn't look right.";
  if (f.message.trim().length < 10) e.message = "A sentence or two about your project helps (10+ characters).";
  return e;
}

/**
 * UI-only contact form. On submit it validates, then opens the visitor's email
 * client with a pre-filled message. Swap `handleSubmit` for an API call later.
 */
export function ContactForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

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
    const subject = `New project enquiry — ${fields.name}${fields.company ? ` (${fields.company})` : ""}`;
    const body = [
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Company: ${fields.company || "—"}`,
      `Interested in: ${fields.interest || "—"}`,
      `Budget: ${fields.budget || "—"}`,
      "",
      fields.message,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center rounded-3xl border border-edge/10 bg-ink-800/70 p-10 text-center">
        <CheckCircle2 className="size-12 text-brand-soft" aria-hidden />
        <h2 className="mt-5 text-2xl font-bold">Thanks, {fields.name.split(" ")[0]}!</h2>
        <p className="mt-3 max-w-sm text-slate-soft">
          Your email app should have opened with your message ready to send. If it didn&apos;t, write to us at{" "}
          <a className="text-brand-soft underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
        <Button
          variant="secondary"
          className="mt-8"
          onClick={() => {
            setFields(empty);
            setSent(false);
          }}
        >
          Send another message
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
        <Field label="Budget" id="budget" className="sm:col-span-2">
          <select id="field-budget" value={fields.budget} onChange={set("budget")} {...inputProps()}>
            <option value="">Select a range</option>
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Tell us about your project" id="message" error={errors.message} required className="sm:col-span-2">
          <textarea id="field-message" rows={5} value={fields.message} onChange={set("message")} {...inputProps(errors.message, "message")} />
        </Field>
      </div>
      <Button type="submit" className="mt-8 w-full sm:w-auto">
        Send message <Send className="size-4" aria-hidden />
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
