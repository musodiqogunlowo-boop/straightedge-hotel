export const hotel = {
  name: "StraightEdge Hotel & Suites",
  locality: "Okeigbo, Ondo State",
  address: "Plot 101–105 Ondo-Ife Road, Oloruntele, Okeigbo",
  email: "hotels@straightedgehotel.com",
  phone: "+234 (811) 209-3017",
  tel: "+2348112093017",
};

export const rooms = [
  { name: "Standard Room", description: "A straightforward option for a quiet stop in Okeigbo.", image: "/rooms/standard.jpg" },
  { name: "Executive Room", description: "A comfortable base for a work trip or a weekend away.", image: "/rooms/executive.jpg" },
  { name: "Super Executive Room", description: "Ask the team about the layout and whether it suits your stay." },
  { name: "Royal Suite", description: "Ask the team what’s included and which dates are available." },
] as const;

export const experiences = [
  { title: "Pool time", description: "Make time for a swim. Ask the team about current pool access and hours.", image: "/redesign/pool.webp", imageAlt: "Illustrated close-up of rippling pool water", tag: "Unwind" },
  { title: "Keep moving", description: "Ask about fitness facilities if you like to keep your routine while you travel.", image: "/redesign/fitness.webp", imageAlt: "Illustrated fitness equipment in warm natural light", tag: "Move" },
  { title: "Breakfast", description: "Ask what’s on the menu and when breakfast is served during your stay.", image: "/redesign/dining.webp", imageAlt: "Illustrated breakfast table setting", tag: "Start slow" },
] as const;
