import type { Metadata } from "next";
import { Clock, Headphones, ParkingCircle, Wifi } from "lucide-react";
import { ButtonLink, PageIntro, Photo } from "@/components/HotelUI";
import { experiences } from "@/lib/hotel";

export const metadata: Metadata = { title: "Amenities" };
const essentials = [
  { title: "Wi-Fi", detail: "Ask the team about Wi-Fi access when you arrive.", icon: Wifi },
  { title: "Guest assistance", detail: "Get in touch about arrival times or help during your stay.", icon: Headphones },
  { title: "On-site parking", detail: "Spaces are limited. Ask about availability before you arrive.", icon: ParkingCircle },
  { title: "Late checkout", detail: "Ask about a later departure. Availability may vary.", icon: Clock },
];

export default function AmenitiesPage() {
  return (
    <><PageIntro eyebrow="During your stay" title="Hotel amenities" description="Find out what to ask about before you arrive, from breakfast and a swim to parking and late checkout." />
      <div className="wrap section">
        <div className="card-grid">
          {experiences.map(({ title, description, tag, image, imageAlt }) => <article key={title} className="feature-card">
            <Photo src={image} alt={imageAlt} illustration />
            <div className="card-content"><p className="micro">{tag}</p><h2>{title}</h2><p>{description}</p></div>
          </article>)}
        </div>
        <div className="essentials"><h2>Good to know</h2><div className="essential-grid">
          {essentials.map(({ title, detail, icon: Icon }) => <article key={title}><Icon size={23} aria-hidden="true" /><div><h3>{title}</h3><p>{detail}</p></div></article>)}
        </div></div>
        <div className="callout"><p>Have a question about access or what’s included?</p><ButtonLink href="/contact">Ask the hotel</ButtonLink></div>
      </div>
    </>
  );
}
