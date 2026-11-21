"use client";

import { useState, type FormEvent } from "react";
import { submitForm } from "@/lib/api";
import { Arrow, Link } from "./ui";

export function Newsletter() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      await submitForm("newsletter", { email: form.get("email"), consent: form.get("consent") === "on", website: form.get("website") });
      setSent(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to save your subscription. Please try again.");
    } finally { setPending(false); }
  }

  return (
    <section className="newsletter">
      <div><span>Letters from the kingdom</span><h2>Stories worth sharing.<br /><em>Straight to your inbox.</em></h2></div>
      {sent ? <p className="thanks" role="status">Thank you. Your subscription has been saved.</p> : (
        <form onSubmit={subscribe} aria-busy={pending}>
          <label htmlFor="newsletter-email">Email address</label>
          <div>
            <input id="newsletter-email" name="email" required type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" />
            <button disabled={pending}>{pending ? "Saving…" : "Subscribe"} <Arrow /></button>
          </div>
          <label className="consent newsletter-consent"><input name="consent" type="checkbox" required />
            <span>I agree to receive occasional stories. <Link href="/privacy/">Privacy policy</Link>.</span>
          </label>
          <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <small>Occasional stories, thoughtfully sent.</small>
        </form>
      )}
    </section>
  );
}
