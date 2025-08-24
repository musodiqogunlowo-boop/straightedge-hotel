"use client";
import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("Sending...");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    if (res.ok) {
      setStatus("Message sent successfully!");
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setStatus("Failed to send message.");
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-3 text-zinc-700">We’d love to hear from you.</p>

      <div className="mt-6 space-y-2 text-zinc-700">
        <div>
          <span className="font-semibold">Email:</span> hotels@straightedgehotel.com
        </div>
        <div>
          <span className="font-semibold">Phone:</span> +234 (811) 209-3017
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
        <input
          className="rounded border px-3 py-2"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="rounded border px-3 py-2"
          placeholder="Your email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          className="min-h-32 rounded border px-3 py-2"
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button
          className="rounded-full bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700"
          type="submit"
        >
          Send
        </button>
      </form>

      {status && <p className="mt-4 text-sm text-zinc-600">{status}</p>}
    </main>
  );
}
