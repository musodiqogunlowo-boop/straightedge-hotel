import Link from "next/link";
import { ArrowDown, CalendarDays, MapPin, MessageCircle } from "lucide-react";
import { ButtonLink, Photo, TextLink } from "@/components/HotelUI";
import { experiences } from "@/lib/hotel";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="welcome">
        <div className="wrap hero-grid">
          <div className="hero-content">
            <p className="eyebrow"><span /> Okeigbo, Ondo State</p>
            <h1 id="welcome">A place to <em>feel at home.</em></h1>
            <p>Stay in the hills of Okeigbo, whether you’re coming home, passing through, or bringing everyone together.</p>
            <div className="hero-actions"><ButtonLink href="/book" light>Plan a stay</ButtonLink><TextLink href="/rooms">Explore rooms</TextLink></div>
          </div>
          <Photo src="/redesign/hero.webp" alt="Illustrated green hills at dawn, inspired by southwestern Nigeria" illustration priority className="hero-photo" />
        </div>
        <div className="wrap hero-bottom"><a href="#discover"><ArrowDown size={15} aria-hidden="true" /> Explore StraightEdge</a><span aria-hidden="true">ONDO STATE &nbsp; / &nbsp; NG</span></div>
      </section>

      <div className="info-strip"><div className="wrap info-grid">
        <div><MapPin aria-hidden="true" /><span><b>Find us in Okeigbo</b>Oloruntele, off Ondo-Ife Road</span></div>
        <Link href="/book"><CalendarDays aria-hidden="true" /><span><b>Have dates in mind?</b>Send a stay inquiry</span></Link>
        <Link href="/contact"><MessageCircle aria-hidden="true" /><span><b>Talk to the hotel</b>Get help planning your visit</span></Link>
      </div></div>

      <section className="wrap section editorial" id="discover">
        <Photo src="/hero.jpg" alt="View of the hotel buildings and paved courtyard" className="property-photo" />
        <div>
          <p className="eyebrow"><span /> The hotel</p>
          <h2>Settle in at StraightEdge.</h2>
          <p>Find a room for a quick stop or a longer return home. The hotel team can help you choose a room and check your dates.</p>
          <TextLink href="/rooms">See rooms &amp; suites</TextLink>
        </div>
      </section>

      <section className="experience-band" aria-labelledby="experience-title">
        <div className="wrap section">
          <div className="section-head"><div><p className="eyebrow"><span /> During your stay</p><h2 id="experience-title">Make the most of your stay.</h2></div><TextLink href="/amenities">See all amenities</TextLink></div>
          <div className="card-grid">
            {experiences.map(({ title, tag, description, image, imageAlt }) => <article key={title} className="feature-card">
              <Photo src={image} alt={imageAlt} illustration />
              <div className="card-content"><p className="micro">{tag}</p><h3>{title}</h3><p>{description}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="event-band">
          <div><p className="eyebrow"><span /> StraightEdge Event Hall</p><h2>Bring everyone together.</h2><p>Ask about hosting your wedding, family celebration, or conference in Okeigbo.</p><ButtonLink href="/events" light>Explore events</ButtonLink></div>
          <Photo src="/redesign/events.webp" alt="Illustrated table setting for a gathering" illustration />
        </div>
      </section>
    </>
  );
}
