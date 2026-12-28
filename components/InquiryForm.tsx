"use client";

import { useState } from "react";
import Link from "next/link";
import { inquiryStrings } from "@/lib/inquiryStrings";
import type { Locale } from "@/lib/i18n";

export default function InquiryForm({ locale }: { locale: Locale }) {
  const s = inquiryStrings[locale];
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error" | "invalid">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (res.status === 400) return setStatus("invalid");
      if (!res.ok) return setStatus("error");
      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit} id="upit">
      <h3>{s.title}</h3>
      <div className="inquiry-grid">
        <label>
          <span>{s.name} *</span>
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label>
          <span>{s.email} *</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
        <label>
          <span>
            {s.phone} <em>({s.optional})</em>
          </span>
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" />
        </label>
        <label>
          <span>{s.service}</span>
          <select name="service" defaultValue="ostalo">
            {s.services.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>{s.message} *</span>
        <textarea name="message" required rows={5} maxLength={4000} />
      </label>
      {/* honeypot: ljudi ga ne vide, botovi ga popune */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="inquiry-hp" />
      <label className="inquiry-consent">
        <input type="checkbox" name="consent" required />
        <span>
          {s.consent} <Link href={`/${locale}/privatnost`}>{s.privacy}</Link>
        </span>
      </label>
      <button className="btn btn-solid" type="submit" disabled={status === "sending"}>
        {status === "sending" ? s.sending : s.submit}
      </button>
      <p className="inquiry-status" role="status" aria-live="polite">
        {status === "ok" && s.success}
        {status === "error" && s.error}
        {status === "invalid" && s.invalid}
      </p>
    </form>
  );
}
