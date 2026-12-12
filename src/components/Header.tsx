"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { Brand } from "./HotelUI";

const links = [["Rooms & suites", "/rooms"], ["Amenities", "/amenities"], ["Events", "/events"], ["About", "/about"], ["Contact", "/contact"]] as const;

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); } }}>
      <div className="wrap header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary">
          {links.map(([label, href]) => <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        </nav>
        <Link className="button nav-book" href="/book">Plan a stay<ArrowUpRight aria-hidden="true" size={16} /></Link>
        <button ref={toggle} className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      <nav id="mobile-nav" className="mobile-nav wrap" aria-label="Mobile navigation" hidden={!open}>
        {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={path === href ? "page" : undefined}>{label}</Link>)}
        <Link href="/book" onClick={() => setOpen(false)}>Plan a stay <ArrowUpRight aria-hidden="true" size={17} /></Link>
      </nav>
    </header>
  );
}
