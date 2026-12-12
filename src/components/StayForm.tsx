"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { rooms } from "@/lib/hotel";

function nextDay(date: string) {
  if (!date) return undefined;
  const day = new Date(date + "T00:00:00Z");
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
}

export default function StayForm({ room }: { room?: string }) {
  const [arrival, setArrival] = useState("");
  return (
    <form className="hotel-form" action="/contact">
      <input name="inquiry" type="hidden" value="stay" />
      <div className="field-row">
        <label><span>Check-in</span><input name="arrival" type="date" required value={arrival} onChange={(event) => setArrival(event.target.value)} /></label>
        <label><span>Check-out</span><input name="departure" type="date" required min={nextDay(arrival)} /></label>
      </div>
      <div className="field-row">
        <label><span>Guests</span><input name="guests" type="number" min="1" max="99" defaultValue="2" required /></label>
        <label><span>Room preference</span><select name="room" defaultValue={room ?? ""}>
          <option value="">No preference</option>
          {rooms.map(({ name }) => <option key={name}>{name}</option>)}
        </select></label>
      </div>
      <p className="form-note">You’ll review your request before sending it. A stay isn’t confirmed until the hotel replies.</p>
      <button type="submit" className="button">Continue to inquiry <ArrowRight size={18} aria-hidden="true" /></button>
    </form>
  );
}
