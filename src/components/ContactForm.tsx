"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function ContactForm({ initialMessage }: { initialMessage: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState(initialMessage);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setState("sending");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(data)) });
      if (!response.ok) throw new Error("Send failed");
      form.reset();
      setMessage("");
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <form className="hotel-form" onSubmit={handleSubmit}>
      <div className="field-row">
        <label><span>Your name</span><input name="name" autoComplete="name" maxLength={100} required /></label>
        <label><span>Email address</span><input name="email" type="email" autoComplete="email" maxLength={254} required /></label>
      </div>
      <label><span>Message</span><textarea name="message" rows={7} maxLength={4000} required value={message} onChange={(event) => setMessage(event.target.value)} /></label>
      <button className="button" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send inquiry"} <ArrowRight size={18} aria-hidden="true" /></button>
      <p className={`form-status ${state === "error" ? "form-error" : ""}`} role="status">
        {state === "sent" ? "Your inquiry was sent. The hotel will reply by email." : state === "error" ? "Your message wasn’t sent. Try again, or use the direct email or phone listed on this page." : ""}
      </p>
    </form>
  );
}
