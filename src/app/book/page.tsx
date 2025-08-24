export default function BookPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Check availability</h1>
      <p className="mt-3 text-zinc-600">
        Select your dates and room type. If you use an external booking engine,
        embed it here or redirect.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <label className="block">
          <span className="text-sm text-zinc-700">Check-in</span>
          <input type="date" className="mt-1 w-full rounded border px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm text-zinc-700">Check-out</span>
          <input type="date" className="mt-1 w-full rounded border px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm text-zinc-700">Guests</span>
          <input type="number" min={1} defaultValue={2} className="mt-1 w-full rounded border px-3 py-2" />
        </label>
      </div>

      <button className="mt-6 rounded-full bg-orange-600 px-6 py-3 font-semibold text-white hover:bg-orange-700">
        Search rooms
      </button>
    </main>
  );
}
