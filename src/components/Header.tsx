"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          {/* Logo placeholder */}
          <span className="inline-block h-6 w-6 rounded bg-orange-600" />
          <span className="text-lg tracking-tight">StraightEdge Hotel & Suites </span>
        </Link>

        <nav className="hidden gap-6 md:flex">
          <Link href="/rooms">Rooms</Link>
          <Link href="/amenities">Amenities</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        <Link
          href="/contact"
          className="inline-flex items-center rounded-full bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
        >
          Book your stay
        </Link>
      </div>
    </header>
  );
}