import Image from "next/image";

type Amenity = {
  title: string;
  desc: string;
  img: string; // path under /public
};

const AMENITIES: Amenity[] = [
  {
    title: "24/7 concierge & security",
    desc: "Personal assistance day and night with on‑site security.",
    img: "/amenities/concierge.jpg",
  },
  {
    title: "Fitness center & indoor pool",
    desc: "Cardio, free weights, and a heated pool to unwind.",
    img: "/amenities/pool.jpg",
  },
  {
    title: "High‑speed Wi‑Fi",
    desc: "Reliable, fast internet throughout the property.",
    img: "/amenities/wifi.jpg",
  },
  {
    title: "Breakfast available",
    desc: "Fresh coffee, pastries, and hot options every morning.",
    img: "/amenities/breakfast.jpg",
  },
  {
    title: "On‑site parking (limited)",
    desc: "Convenient parking with limited spaces on a first‑come basis.",
    img: "/amenities/parking.jpg",
  },
  {
    title: "Late checkout options",
    desc: "Stay a little longer when you need a slower morning.",
    img: "/amenities/late-checkout.jpg",
  },
];

function AmenityCard({ title, desc, img }: Amenity) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white">
      <div className="relative aspect-[4/3] w-full">
        <Image
          src={img}
          alt={title}
          fill
          sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
          style={{ objectFit: "cover" }}
          priority={false}
        />
      </div>
      <div className="p-4">
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-zinc-600">{desc}</p>
      </div>
    </div>
  );
}

export default function AmenitiesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Amenities</h1>

      <p className="mt-3 text-zinc-600">
        Explore our amenities designed for your comfort and convenience.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {AMENITIES.map((a) => (
          <AmenityCard key={a.title} {...a} />
        ))}
      </div>
    </main>
  );
}
