import type { Metadata } from "next";
import { ButtonLink, PageIntro, Photo } from "@/components/HotelUI";

export const metadata: Metadata = { title: "Events" };
export default function EventsPage() {
  return (
    <><PageIntro eyebrow="StraightEdge Event Hall" title="Gather in Okeigbo." description="Planning a wedding reception, family celebration, or conference? Tell us what you have in mind and we’ll check what’s available." />
      <section className="wrap section editorial">
        <Photo src="/redesign/events.webp" alt="Illustrated detail of a celebration table" illustration className="property-photo" />
        <div><p className="eyebrow"><span /> Inquiries</p><h2>Start with your date.</h2><p>Share your preferred date, event type, and expected guest count. Ask the hotel about layouts, rates, and rooms for guests travelling in.</p><ButtonLink href="/contact?inquiry=event">Ask about your date</ButtonLink></div>
      </section>
    </>
  );
}
