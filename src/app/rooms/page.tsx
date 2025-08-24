import Image from "next/image";

function RoomCard({
  title, price, desc, img
}: { title:string; price:string; desc:string; img:string }) {
  return (
    <div className="overflow-hidden rounded-2xl border">
      <div className="relative aspect-[4/3]">
        <Image src={img} alt={title} fill style={{objectFit:"cover"}} sizes="(min-width:768px) 33vw, 100vw" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-zinc-600">{desc}</p>
        <div className="mt-3 font-semibold">{price} / night</div>
      </div>
    </div>
  );
}

export default function RoomsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Rooms & Suites</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <RoomCard title="Standard Room" price="$129" desc="Queen bed, blackout curtains, workspace, 43&quot; TV." img="/rooms/standard.jpg" />
        <RoomCard title="Executive Room" price="$169" desc="King bed, seating area, city view, espresso maker." img="/rooms/executive.jpg" />
        <RoomCard title="Super Executive Room" price="$229" desc="Separate living area, kitchenette, premium amenities." img="/rooms/suite.jpg" />
        <RoomCard title="Royal Suite" price="$229" desc="Separate living area, kitchenette, premium amenities." img="/rooms/deluxe.jpg" />
      </div>
      <p className="mt-6 text-sm text-zinc-600">
        Put images in <code>/public/rooms/</code>: standard.jpg, deluxe.jpg, suite.jpg.
      </p>
    </main>
  );
}
