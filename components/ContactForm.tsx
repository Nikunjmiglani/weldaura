"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ENQUIRER_ROLES, ENQUIRY_TYPES, SITE } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border-0 border-b-2 border-ink/25 bg-transparent px-0 py-3 text-ink placeholder:text-ink/45 transition-colors focus:border-temper";
const label = "block text-sm font-medium text-ink/80";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // Links such as /contact-us?topic=brochure or ?product=Designer%20Mild%20Steel%20Staircase pre-fill the message.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    if (product) setMessage(`I'd like to know more about ${product}.`);
    else if (params.get("topic") === "brochure") setMessage("Please send me your brochure.");
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setName(String(data.name ?? ""));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="border-l-4 border-temper bg-paper-2 p-8">
        <p className="display-md">Thanks{name ? `, ${name.split(" ")[0]}` : ""}. We have your enquiry.</p>
        <p className="mt-3 max-w-[48ch] text-ink/75">
          A Weldaura expert will get back to you with design options and a project quote. For anything urgent, call{" "}
          <a className="link-line font-medium" href={`tel:${SITE.phones[0].tel}`}>
            {SITE.phones[0].label}
          </a>
          .
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-dark mt-8">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-7" noValidate={false}>
      {/* Honeypot: real visitors never see or fill this */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            Full name
          </label>
          <input id="cf-name" name="name" type="text" required autoComplete="name" maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>
            Phone number
          </label>
          <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" maxLength={20} pattern="[0-9+()\-\s]{8,20}" title="Enter a valid phone number" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="cf-email" className={label}>
          Email (optional)
        </label>
        <input id="cf-email" name="email" type="email" autoComplete="email" maxLength={160} className={field} />
      </div>

      <div className="grid gap-7 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-role" className={label}>
            I’m a
          </label>
          <select id="cf-role" name="role" defaultValue="" className={field}>
            <option value="">Select one</option>
            {ENQUIRER_ROLES.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="cf-type" className={label}>
            What do you need?
          </label>
          <select id="cf-type" name="type" defaultValue="" className={field}>
            <option value="">Select type</option>
            {ENQUIRY_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="cf-message" className={label}>
          Tell us about your project
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={4}
          maxLength={2000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${field} resize-y`}
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-ink/80">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-ink" />
        <span>I agree to Weldaura storing the details I submit so they can respond to my enquiry.</span>
      </label>

      <div>
        <button type="submit" disabled={status === "sending"} className="btn btn-dark min-w-48 disabled:opacity-60">
          {status === "sending" ? "Sending..." : "Send enquiry"}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-4 max-w-[52ch] border-l-4 border-bronze pl-4 text-ink/85">
            Your enquiry didn’t go through. Check your connection and try again, or reach us directly on{" "}
            <a className="link-line font-medium" href={SITE.whatsapp}>
              WhatsApp
            </a>{" "}
            or {SITE.phones[0].label}.
          </p>
        )}
      </div>
    </form>
  );
}
