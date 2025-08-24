import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="inline-block h-6 w-6 rounded bg-orange-600" />
            <span className="font-semibold">StraightEdge Hotel & Suites </span>
          </div>
          <div className="flex gap-6 text-sm text-zinc-600">
            <Link href="/features" className="hover:text-black">Rooms</Link>
            <Link href="/features#amenities" className="hover:text-black">Amenities</Link>
            <Link href="/pricing" className="hover:text-black">Pricing</Link>
            <Link href="/contact" className="hover:text-black">Contact</Link>
            <Link href="/legal/privacy" className="hover:text-black">Privacy</Link>
          </div>
        </div>
        <div className="mt-6 text-xs text-zinc-500">
          © {new Date().getFullYear()} StraightEdge Hotel & Suites . All rights reserved.
        </div>
      </div>
    </footer>
  );
}