import Link from "next/link";
import Image from "next/image";

type Props = {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
};

export default function Hero({ title, subtitle, ctaText, ctaHref }: Props) {
  return (
    <section className="relative">
      {/* Top bar accent */}
      <div className="absolute inset-x-0 top-0 z-10 h-1 bg-orange-600" />

      {/* HERO IMAGE — full-bleed, half screen height, no right indent */}
      <div className="relative h-[50vh] w-full overflow-hidden">
        <Image
          src="/hero.jpg"      // ensure public/hero.jpg (jpg/png/webp)
          alt="Hotel lobby"
          fill
          priority
          sizes="100vw"
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* TEXT PANEL BELOW IMAGE */}
      <div className="mx-auto max-w-3xl px-4 py-10 text-center">
        <div className="mx-auto mb-4 h-1 w-16 rounded bg-orange-600"></div>
        <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-lg text-zinc-700">{subtitle}</p>
        <div className="mt-6">
          <Link
            href={ctaHref}
            className="inline-flex items-center rounded-full bg-orange-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-orange-700"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
}