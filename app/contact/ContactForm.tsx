"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export default function ContactForm({ redirectOnSuccess = false, initialService = "" }: { redirectOnSuccess?: boolean; initialService?: string }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!email.trim() && !phone.trim()) {
      setStatus("error");
      setMessage("Please enter an email address or phone number.");
      return;
    }
    setStatus("sending");
    setMessage("");
    const values = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { ok?: boolean; error?: string; saved?: boolean };
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      form.reset();
      setEmail("");
      setPhone("");
      setStatus("success");
      setMessage("Thank you. Your project details were sent successfully.");
      window.gtag?.("event", "generate_lead", { send_to: "G-9YZYJHZGX0", lead_source: "website_enquiry" });
      window.gtag?.("event", "conversion", {
        send_to: "AW-16698948314/u2MjCPP0wpQdENr11po-",
        value: 1.0,
        currency: "CAD",
      });
      if (redirectOnSuccess) router.replace("/thank-you");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your message. Please try again.");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <p className="contact-form-intro">Tell us about your project — we reply within 1 business day, or <a href="tel:+19053748878">call (905) 374-8878</a>.</p>
      <label>YOUR NAME<input type="text" name="name" autoComplete="name" maxLength={160} required /></label>
      <label>EMAIL<input type="email" name="email" autoComplete="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} required={!phone.trim()} /></label>
      <label>COMPANY<input type="text" name="company" autoComplete="organization" maxLength={180} /></label>
      <label>PHONE<input type="tel" name="phone" autoComplete="tel" maxLength={60} value={phone} onChange={(event) => setPhone(event.target.value)} required={!email.trim()} /></label>
      <label>SERVICE NEEDED<select name="service" defaultValue={initialService}>
        <option value="">Select a service</option>
        {["Web Design", "SEO", "Google Ads", "Branding", "Software", "Not sure", "Free Audit"].map((service) => <option key={service}>{service}</option>)}
      </select></label>
      <label>BUDGET RANGE<select name="budget" defaultValue="Not sure / Discuss with us">
        <option>Not sure / Discuss with us</option>
      </select></label>
      <label className="contact-message">HOW CAN WE HELP?<textarea name="message" rows={6} minLength={10} maxLength={5000} required /></label>
      <label className="contact-consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>I agree to the <a href="/privacy-policy">Privacy Policy</a> and consent to receive messages from Assistmyday about my enquiry.</span>
      </label>
      <label aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>WEBSITE<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      <p className={`contact-form-note contact-form-note-${status}`} role="status" aria-live="polite">
        {message || "Your details are sent securely to the Assistmyday team."}
      </p>
      <button type="submit" disabled={status === "sending" || (redirectOnSuccess && status === "success")}>{status === "sending" ? "SENDING…" : status === "success" && redirectOnSuccess ? "MESSAGE SENT" : "Send — Get My Free Quote"}</button>
    </form>
  );
}
