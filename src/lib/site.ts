export const PHONE = "+971 56 755 5342";
export const wa = (t: string) => `https://wa.me/97156755342?text=${encodeURIComponent(t)}`;
export const WA_DEFAULT = wa("Hello Maztech, I am looking for a Mazda engine or gearbox.");

const cats = {
  "Passenger Cars": ["Demio", "2", "3", "5", "6", "Atenza", "Familia", "Premacy", "323", "626"],
  "SUVs & Crossovers": ["CX-3", "CX-30", "CX-4", "CX-5", "CX-7", "CX-8", "CX-9", "CX-60", "CX-80", "CX-90"],
  "Pickups & Commercial": ["BT-50", "Bongo", "B-Series"],
  "Sports Cars": ["MX-5", "RX-7", "RX-8"],
};
const blurbs: Record<string, string> = {
  "Passenger Cars": "Replacement engine and gearbox enquiries for this Mazda car.",
  "SUVs & Crossovers": "Replacement engine and gearbox enquiries for this Mazda SUV.",
  "Pickups & Commercial": "Replacement engine and gearbox enquiries for this Mazda workhorse.",
  "Sports Cars": "Replacement engine and gearbox enquiries for this Mazda sports car.",
};
export const models = Object.entries(cats).flatMap(([cat, ns]) =>
  ns.map((n) => ({ name: `Mazda ${n}`, cat, blurb: blurbs[cat] })),
);

export const landing = ["Mazda Demio", "Mazda 3", "Mazda 6", "Mazda CX-5", "Mazda CX-7", "Mazda CX-9", "Mazda BT-50"];
export const slugOf = (n: string) => `${n.toLowerCase().replace(/\s+/g, "-")}-engines`;

export const gearboxes = [
  { t: "Automatic Transmissions", d: "Replacement automatic gearboxes for a range of Mazda models." },
  { t: "Manual Gearboxes", d: "Manual transmission options, subject to your vehicle specifications." },
  { t: "Complete Transmission Assemblies", d: "Ask about complete assemblies for your Mazda." },
];

export function pageFor(slug: string) {
  if (slug === "mazda-gearboxes")
    return {
      slug, name: "Mazda", gear: true, h1: "Mazda Automatic & Manual Gearboxes",
      title: "Mazda Gearboxes for Sale in Kenya | Automatic Transmission | MAZTECH",
      desc: "Enquire about Mazda automatic and manual gearboxes supplied from Dubai to Kenya. Share your model, year, transmission code and chassis number.",
    };
  const name = landing.find((n) => slugOf(n) === slug);
  return name
    ? {
        slug, name, gear: false, h1: `${name} Engines`,
        title: `${name} Engine in Kenya | Replacement ${name} Engines | MAZTECH`,
        desc: `Enquire about a replacement ${name} engine from Dubai, shipped to Kenya. Share your chassis number and engine code and MAZTECH will help identify a compatible engine.`,
      }
    : null;
}

export const BOTIM_IOS = "https://apps.apple.com/ae/app/id1263036818";
export const BOTIM_ANDROID = "https://play.google.com/store/apps/details?id=im.thebot.messenger";
