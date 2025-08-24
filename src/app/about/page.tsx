import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      {/* Page title */}
      <header className="mb-8">
        <div className="h-1 w-14 rounded bg-orange-600" />
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
          About StraightEdge Hotel &amp; Suites
        </h1>
        <p className="mt-3 max-w-3xl text-zinc-600">
          We’re here to make great stays effortless. 
          Located at Plot 101-105 Ondo-Ife Road, Oloruntele, Okeigbo
        </p>
      </header>

      {/* Mission & Vision */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-semibold">Our Mission</h2>
          <p className="mt-3 text-zinc-700">
            Our mission is to welcome the world to the magnificent landscape of Okeigbo with open arms.
            We offer a haven of comfort and tranquility, 
            combining five-star service with the welcoming spirit of our community to make every visitor feel like family.
          </p>
          {/* <ul className="mt-4 space-y-2 text-sm text-zinc-600">
            <li>• Consistent comfort and cleanliness</li>
            <li>• Frictionless check‑in and responsive support</li>
            <li>• Neighborhood‑driven recommendations</li>
          </ul> */}
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-semibold">Our Vision</h2>
          <p className="mt-3 text-zinc-700">
            To be the home away from home for travelers visiting Okeigbo by providing world-class service and hospitality that every guest of 
            Okeigbo will be proud of.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-sm">
            <div className="rounded-lg border p-3">
              <div className="text-2xl">🏙️</div>
              <div className="mt-1 text-zinc-700">Great location</div>
            </div>
            <div className="rounded-lg border p-3">
              <div className="text-2xl">🛏️</div>
              <div className="mt-1 text-zinc-700">Real rest</div>
            </div>
            <div className="rounded-lg border p-3">
              <div className="text-2xl">🤝</div>
              <div className="mt-1 text-zinc-700">Caring service</div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border">
          <div className="relative aspect-[4/3] w-full">
            <Image
              src="/founder.jpg"
              alt="Founder portrait"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              style={{ objectFit: "cover" }}
              priority={false}
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-semibold">Meet the Founder</h2>
          <p className="mt-2 text-zinc-700">
            StraightEdge was founded by <span className="font-semibold">Moshood Funminiyi Ogunlowo</span>, an accountant‑turned‑real estate investor
            who believes great hospitality is built on exceptional services and warm people. After a career that sent him across the world, Moshood set out to craft a stay experience that caters to visitors of his community —
            with details you feel, not notice.
          </p>
          {/* <dl className="mt-4 grid gap-2 text-sm text-zinc-600 sm:grid-cols-2">
            <div>
              <dt className="font-medium text-zinc-700">Background</dt>
              <dd>Operations &amp; Investing, guest‑obsessed.</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-700">Focus</dt>
              <dd>Comfort, cleanliness, and responsive service.</dd>
            </div>
          </dl> */}
          <div className="mt-5 inline-flex items-center gap-3 rounded-full border px-4 py-2">
            <span className="inline-block h-2 w-2 rounded-full bg-orange-600" />
            <span className="text-sm text-zinc-700">“We need more of the world to see & feel the beauty of Okeigbo”</span>
          </div>
        </div>
      </section>
    </main>
  );
}
