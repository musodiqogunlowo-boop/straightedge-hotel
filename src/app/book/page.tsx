import type { Metadata } from "next";
import { PageIntro, TextLink } from "@/components/HotelUI";
import StayForm from "@/components/StayForm";
import { rooms } from "@/lib/hotel";

export const metadata: Metadata = { title: "Plan a Stay" };

export default async function BookPage({ searchParams }: { searchParams: Promise<{ room?: string | string[] }> }) {
  const { room } = await searchParams;
  const selected = rooms.find(({ name }) => name === room)?.name;

  return (
    <><PageIntro eyebrow="Reservations" title="Plan your stay." description="Share your dates and room preference. The hotel team can confirm availability and rates." />
      <section className="wrap section form-grid">
        <div><h2>When are you coming?</h2><p>Start with the dates you have in mind. If your plans are flexible or you’d rather speak with someone, contact the hotel directly.</p><TextLink href="/contact">Contact the hotel</TextLink></div>
        <StayForm key={selected ?? ""} room={selected} />
      </section>
    </>
  );
}
