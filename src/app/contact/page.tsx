import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/HotelUI";
import ContactForm from "@/components/ContactForm";
import { hotel, rooms } from "@/lib/hotel";

export const metadata: Metadata = { title: "Contact & Inquiries" };
type Params = Record<string, string | string[] | undefined>;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

function inquiryText(params: Params) {
  if (params.inquiry === "event") return "Hello StraightEdge, I’d like to ask about hosting an event.\n\nPreferred date: \nEvent type: \nExpected guest count: ";
  if (params.inquiry !== "stay") return "";
  const arrival = typeof params.arrival === "string" && datePattern.test(params.arrival) ? params.arrival : "";
  const departure = typeof params.departure === "string" && datePattern.test(params.departure) && (!arrival || params.departure > arrival) ? params.departure : "";
  const guests = typeof params.guests === "string" && /^[1-9]\d?$/.test(params.guests) ? params.guests : "";
  const room = rooms.find(({ name }) => name === params.room)?.name ?? "No preference";
  return `Hello StraightEdge, I’d like to check availability.\n\nCheck-in: ${arrival}\nCheck-out: ${departure}\nGuests: ${guests}\nRoom preference: ${room}`;
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const initialMessage = inquiryText(params);

  return (
    <><PageIntro eyebrow="Contact & inquiries" title="Get in touch." description="Ask about a stay, an event, or anything you’d like to know before arriving." />
      <section className="wrap section form-grid">
        <div className="contact-details">
          <h2>Reach the hotel</h2>
          <a href={`mailto:${hotel.email}`}><Mail size={20} aria-hidden="true" /><span><b>Email</b>{hotel.email}</span></a>
          <a href={`tel:${hotel.tel}`}><Phone size={20} aria-hidden="true" /><span><b>Call</b>{hotel.phone}</span></a>
          <address><MapPin size={20} aria-hidden="true" /><span><b>Visit</b>{hotel.address}<br />Ondo State, Nigeria</span></address>
        </div>
        <ContactForm key={initialMessage} initialMessage={initialMessage} />
      </section>
    </>
  );
}
