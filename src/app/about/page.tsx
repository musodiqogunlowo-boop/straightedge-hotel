import type { Metadata } from "next";
import { ButtonLink, PageIntro, Photo } from "@/components/HotelUI";
import { hotel } from "@/lib/hotel";

export const metadata: Metadata = { title: "About & Location" };
export default function AboutPage() {
  return (
    <><PageIntro eyebrow="Our story" title="Rooted in Okeigbo." description="StraightEdge was founded by an Okeigbo native who wanted visitors to feel at home in the town they grew up in." />
      <section className="wrap section editorial">
        <Photo src="/hero.jpg" alt="Hotel buildings around the StraightEdge courtyard" className="property-photo" />
        <div><p className="eyebrow"><span /> Find us</p><h2>Come visit Okeigbo.</h2><p>Visiting family, attending an event, or exploring Ondo State? Ask the hotel team for help planning your arrival.</p><address>{hotel.address}, Ondo State, Nigeria</address><ButtonLink href="/contact">Get in touch</ButtonLink></div>
      </section>
    </>
  );
}
