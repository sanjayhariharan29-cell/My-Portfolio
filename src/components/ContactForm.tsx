"use client";

import { useState, type FormEvent } from "react";
import { gazetteData } from "@/data/gazette";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; text: string }
  | { kind: "error"; text: string };

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        notice?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus({
          kind: "error",
          text:
            data.error ??
            "Could not send your letter. Please email directly instead.",
        });
        return;
      }

      setStatus({
        kind: "success",
        text:
          data.notice ??
          "Your letter has been recorded. Thank you for writing.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({
        kind: "error",
        text: `Network error. Please email ${gazetteData.profile.email} directly.`,
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
      {/* Honeypot field hidden from human readers and assistive tech */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink-muted mb-1"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ada Lovelace"
            className="w-full border border-rule bg-paper px-3 py-2 text-[0.92rem] text-ink placeholder:text-ink-muted/70"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink-muted mb-1"
          >
            Return Email *
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border border-rule bg-paper px-3 py-2 text-[0.92rem] text-ink placeholder:text-ink-muted/70"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink-muted mb-1"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Internship inquiry / Project collaboration"
          className="w-full border border-rule bg-paper px-3 py-2 text-[0.92rem] text-ink placeholder:text-ink-muted/70"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[0.72rem] font-bold uppercase tracking-[0.1em] text-ink-muted mb-1"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your note to Sanjay..."
          className="w-full border border-rule bg-paper px-3 py-2 text-[0.92rem] text-ink placeholder:text-ink-muted/70 resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={status.kind === "submitting"}
          className="cursor-pointer border border-rule bg-ink px-4 py-2 text-[0.76rem] font-bold uppercase tracking-[0.1em] text-paper transition-colors hover:bg-accent disabled:opacity-60"
        >
          {status.kind === "submitting" ? "Dispatching..." : "Send Letter"}
        </button>

        <a
          href={`mailto:${gazetteData.profile.email}?subject=${encodeURIComponent(
            subject || "Hello from The Hariharan Gazette"
          )}`}
          className="text-[0.8rem] italic"
        >
          or open mail client &rarr;
        </a>
      </div>

      {status.kind === "error" && (
        <p
          role="alert"
          aria-live="assertive"
          className="border border-accent bg-panel px-3 py-2 text-[0.85rem] text-accent m-0"
        >
          {status.text}
        </p>
      )}
      {status.kind === "success" && (
        <p
          role="status"
          aria-live="polite"
          className="border border-rule bg-panel px-3 py-2 text-[0.85rem] text-ink m-0"
        >
          {status.text}
        </p>
      )}
    </form>
  );
}
