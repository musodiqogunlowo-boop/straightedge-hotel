export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-3 text-zinc-700">
        We’d love to hear from you. Replace the items below with your real details.
      </p>

      <div className="mt-6 space-y-2 text-zinc-700">
        <div><span className="font-semibold">Email:</span> reservations@example.com</div>
        <div><span className="font-semibold">Phone:</span> (555) 123-4567</div>
      </div>

      <form className="mt-8 grid gap-4">
        <input className="rounded border px-3 py-2" placeholder="Your name" />
        <input className="rounded border px-3 py-2" placeholder="Your email" type="email" />
        <textarea className="min-h-32 rounded border px-3 py-2" placeholder="Message" />
        <button className="rounded-full bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700" type="submit">
          Send
        </button>
      </form>
    </main>
  );
}
