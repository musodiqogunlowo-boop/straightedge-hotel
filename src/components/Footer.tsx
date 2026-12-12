import Link from "next/link";
import { Brand } from "./HotelUI";
import { hotel } from "@/lib/hotel";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-main">
          <div><Brand /><p>Your stay in Okeigbo, Ondo State.</p></div>
          <nav aria-label="Footer">
            <h2>Explore</h2>
            <Link href="/rooms">Rooms &amp; suites</Link><Link href="/amenities">Amenities</Link>
            <Link href="/events">Events</Link><Link href="/about">About</Link>
          </nav>
          <div>
            <h2>Find us</h2>
            <address>{hotel.address}</address>
            <a href={`tel:${hotel.tel}`}>{hotel.phone}</a><a href={`mailto:${hotel.email}`}>{hotel.email}</a>
          </div>
        </div>
        <p className="footer-end">© {new Date().getFullYear()} {hotel.name} <Link href="/contact">Get in touch ↗</Link></p>
      </div>
    </footer>
  );
}
