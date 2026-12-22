"use client";

import { useState, type FormEvent } from "react";
import { submitForm } from "@/lib/api";
import { Button, Link } from "../ui";

export function FormBlock({ trade = false, journey = false, contactPage = false }: { trade?: boolean; journey?: boolean; contactPage?: boolean }) {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      await submitForm("enquiries", {
        ...Object.fromEntries(form),
        consent: form.get("consent") === "on",
        ...(contactPage ? { newsletter: form.get("newsletter") === "on" } : {}),
        type: trade ? "trade" : journey ? "journey" : "general",
        ...(journey ? { travellers: Number(form.get("travellers")), journey: new URL(window.location.href).searchParams.get("journey") || undefined } : {}),
      });
      setSent(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unable to save your enquiry. Please try again.");
    } finally {
      setPending(false);
    }
  }

  if (sent) return (
    <div className="success" role="status">
      <span>Thank you</span>
      <h2>Your enquiry has been saved.</h2>
      <p>Your details have been recorded for the Immerse Bhutan team.</p>
      <Button href="/">Return home</Button>
    </div>
  );

  return (
    <form className="contact-form" onSubmit={submit} aria-busy={pending}>
      <div className="form-row">
        <label>{contactPage ? "Name" : "Full name"}<input name="name" autoComplete="name" required maxLength={120} /></label>
        <label>{contactPage ? "Email" : "Email address"}<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <div className="form-row">
        <label>{contactPage ? "Phone Number" : "Country code & phone"}<input name="phone" type="tel" autoComplete="tel" required minLength={5} maxLength={40} /></label>
        {!contactPage && <label>Country of residence<input name="country" autoComplete="country-name" required maxLength={100} /></label>}
      </div>
      {journey && (
        <div className="form-row">
          <label>Preferred dates<input name="preferredDate" type="date" required /></label>
          <label>Number of travellers<input name="travellers" type="number" min="1" max="100" required /></label>
        </div>
      )}
      <label>{contactPage ? "Message" : trade ? "Tell us about your business" : "What would you love to experience?"}
        <textarea name="message" required rows={5} minLength={10} maxLength={5000} />
      </label>
      {contactPage && <label className="consent contact-newsletter-choice">
        <input name="newsletter" type="checkbox" />
        <span><strong>Sign up for newsletter</strong><span>Keep me updated with occasional Bhutan stories, experiences and travel ideas.</span></span>
      </label>}
      <div className="honeypot" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="consent">
        <input name="consent" type="checkbox" required />
        <span>I agree to the <Link href="/privacy/">privacy policy</Link> and consent to being contacted about this enquiry.</span>
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button" type="submit" disabled={pending}>
        {pending ? "Saving enquiry…" : contactPage ? "Get In Touch" : "Send enquiry"}
      </button>
    </form>
  );
}
