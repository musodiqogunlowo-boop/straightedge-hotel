import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { PageIntro, Photo, TextLink } from "@/components/HotelUI";
import { rooms } from "@/lib/hotel";

export const metadata: Metadata = { title: "Rooms & Suites" };

export default function RoomsPage() {
  return (
    <><PageIntro eyebrow="Stay with us" title="Rooms & suites" description="Explore room options at StraightEdge. Get in touch for current rates, room details, and availability." />
      <section className="wrap section room-grid" aria-label="Room types">
        {rooms.map((room, index) => <article className="feature-card room-card" key={room.name}>
          {"image" in room ? <Photo src={room.image} alt={`${room.name} image from the hotel website`} /> : <div className="room-placeholder"><KeyRound size={36} strokeWidth={1.1} aria-hidden="true" /><span>Photo not available</span></div>}
          <div className="card-content"><p className="micro">0{index + 1} / Stay</p><h2>{room.name}</h2><p>{room.description}</p><TextLink href={`/book?room=${encodeURIComponent(room.name)}`}>Ask about this room</TextLink></div>
        </article>)}
      </section>
    </>
  );
}
