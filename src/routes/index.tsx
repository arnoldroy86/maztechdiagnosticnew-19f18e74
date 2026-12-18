import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Plus, ShieldCheck, Ship, Tag, Wrench } from "lucide-react";
import { Btn, EnquiryForm, Footer, H, Header, Photo, Sec, WhatsAppFloat } from "@/components/Layout";
import { gearboxes, landing, models, slugOf, wa, WA_DEFAULT } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mazda Engines in Kenya | Used & Imported Mazda Engines & Gearboxes | MAZTECH" },
      { name: "description", content: "MAZTECH is a Dubai-based supplier of Mazda replacement engines and gearboxes for Kenya. Enquire on WhatsApp for Mazda engines, automatic transmissions and manual gearboxes." },
      { property: "og:title", content: "MAZTECH | Mazda Engines & Gearboxes, Dubai to Kenya" },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

const HERO_IMG: string | undefined = undefined; // set to a licensed Mazda engine/vehicle photo

const trust = [
  ["Mazda Specialists", "Specialising exclusively in Mazda replacement engines and transmissions."],
  ["Quality-Focused Supply", "Helping customers source suitable replacement components."],
  ["Dubai-Based Supplier", "Access to the UAE automotive parts market."],
  ["Kenya Delivery", "Shipping solutions for customers and garages in Kenya."],
];
const why = [
  [Wrench, "Specialist Knowledge", "We focus on Mazda vehicles, helping customers identify suitable replacement engines and transmissions."],
  [ShieldCheck, "Quality-Focused Sourcing", "We help customers source replacement components with attention to condition, compatibility and suitability."],
  [Tag, "Competitive Pricing", "Explore replacement options sourced through Dubai's automotive parts market."],
  [Ship, "Kenya Shipping", "We assist customers in Kenya with sourcing and shipping arrangements from Dubai."],
] as const;
const checks = ["Engine compatibility verification", "Engine code identification", "Vehicle chassis number verification", "Product condition enquiries", "Pre-purchase inspection information", "Available warranty terms"];
const faqs = [
  ["Where does Maztech supply Mazda engines from?", "Maztech is based in Dubai, United Arab Emirates, and serves customers in Kenya."],
  ["Do you ship Mazda engines to Kenya?", "Yes. Maztech assists customers in Kenya with sourcing Mazda engines and gearboxes from Dubai and arranging shipping."],
  ["Which Mazda models do you supply engines for?", "We handle enquiries for a wide range of Mazda models, including Demio, Mazda 2, Mazda 3, Mazda 6, CX-3, CX-5, CX-7, CX-9 and BT-50. Contact us to confirm availability."],
  ["Do you sell automatic Mazda gearboxes?", "Yes. Contact our team with your vehicle details to enquire about automatic transmission options."],
  ["How do I know which engine fits my Mazda?", "Share your chassis number, engine code, manufacturing year and vehicle model. Our team will assist with compatibility verification."],
  ["Do you sell manual gearboxes?", "Contact us with your vehicle specifications to enquire about available manual transmission options."],
  ["Can I request an engine quote through WhatsApp?", "Absolutely. Click the WhatsApp button and share your vehicle details with our team."],
  ["Do you provide warranties?", "Warranty availability and terms should be confirmed for the specific product before purchase."],
];

function Home() {
  const [all, setAll] = useState(false);
  const slider = useRef<HTMLDivElement>(null);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="relative bg-black text-white overflow-hidden">
          {HERO_IMG && <img src={HERO_IMG} alt="Mazda engine" className="absolute inset-0 h-full w-full object-cover opacity-40" />}
          <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 lg:py-36">
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-8xl leading-[0.95]">THE RIGHT MAZDA ENGINE.<br />THE RIGHT FIT.</h1>
            <p className="mt-8 max-w-2xl text-lg text-white/75">Premium replacement Mazda engines and gearboxes supplied from Dubai to Kenya. Find the right replacement for your Mazda with expert assistance and international shipping.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Btn href={wa("Hello Maztech, I am looking for a Mazda engine.")} v="light">Find Your Mazda Engine</Btn>
              <Btn href="/mazda-gearboxes" v="line">Explore Gearboxes</Btn>
            </div>
            <ul className="mt-14 flex flex-wrap gap-x-10 gap-y-3 text-sm uppercase tracking-widest text-white/70">
              {["Mazda Vehicle Specialists", "Dubai-Based Supply", "Shipping to Kenya"].map((t) => <li key={t}>— {t}</li>)}
            </ul>
          </div>
        </section>

        <section className="bg-white border-b border-border">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trust.map(([t, d], i) => (
              <div key={t}><div className="text-sm opacity-40">0{i + 1}</div><h3 className="mt-2 font-display font-bold text-lg">{t}</h3><p className="mt-2 text-sm opacity-70">{d}</p></div>
            ))}
          </div>
        </section>

        <Sec id="engines">
          <H p="Find replacement engines and transmissions for your Mazda vehicle.">Mazda Engines &amp; Gearboxes</H>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              ["Mazda Engines", "Explore replacement Mazda engines for various models, engine capacities and generations. Our team can help identify the right engine for your vehicle.", "Enquire About Engines", "Hello Maztech, I would like to enquire about a Mazda engine."],
              ["Mazda Gearboxes", "Find replacement automatic and manual Mazda gearboxes. Share your vehicle details and let our team help you identify a compatible transmission.", "Enquire About Gearboxes", "Hello Maztech, I would like to enquire about a Mazda gearbox."],
            ].map(([t, d, b, m]) => (
              <article key={t} className="bg-white border border-border">
                <div className="aspect-[16/10]"><Photo label={t} /></div>
                <div className="p-8"><h3 className="font-display font-bold text-2xl uppercase">{t}</h3><p className="mt-3 opacity-70">{d}</p><div className="mt-6"><Btn href={wa(m)}>{b}</Btn></div></div>
              </article>
            ))}
          </div>
        </Sec>

        <Sec id="models">
          <H p="From compact city cars to family SUVs and pickups, Maztech helps you find replacement engines and gearboxes for a wide range of Mazda vehicles. Models listed are enquiry categories, not confirmation of current stock.">We Specialise in Mazda</H>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {(all ? models : models.slice(0, 12)).map((m) => (
              <article key={m.name} className="group bg-white border border-border">
                <div className="aspect-[4/3] overflow-hidden"><div className="h-full group-hover:scale-105 transition-transform duration-500"><Photo label={m.name} /></div></div>
                <div className="p-4">
                  <div className="text-[11px] uppercase tracking-widest opacity-50">{m.cat}</div>
                  <h3 className="font-display font-bold text-lg">{m.name}</h3>
                  <p className="mt-1 text-sm opacity-70 hidden sm:block">{m.blurb}</p>
                  <div className="mt-4 flex items-center justify-between text-xs font-bold tracking-widest uppercase">
                    <a className="hover:opacity-60" href={wa(`Hello Maztech, I am enquiring about an engine or gearbox for a ${m.name}.`)} target="_blank" rel="noopener noreferrer">Enquire Now</a>
                    {landing.includes(m.name) && <a href={`/${slugOf(m.name)}`} aria-label={`${m.name} engines`}><ArrowRight className="h-4 w-4" /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
          {!all && <div className="mt-10 text-center"><button onClick={() => setAll(true)} className="h-12 px-7 bg-black text-white text-xs font-bold tracking-widest uppercase hover:bg-neutral-600 transition-colors">View All Mazda Models</button></div>}
        </Sec>

        <Sec id="about" dark>
          <H>Your Trusted Mazda Engine &amp; Gearbox Supplier</H>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {why.map(([Icon, t, d], i) => (
              <div key={t} className="border-t border-white/30 pt-6"><Icon className="h-7 w-7" /><div className="mt-4 text-sm opacity-50">0{i + 1}</div><h3 className="font-display font-bold uppercase">{t}</h3><p className="mt-2 text-sm text-white/70">{d}</p></div>
            ))}
          </div>
        </Sec>

        <Sec>
          <H center>Get the Right Mazda Engine in Three Simple Steps</H>
          <ol className="grid md:grid-cols-3 gap-10 md:gap-0 md:border-t border-black">
            {[
              ["Share Your Vehicle Details", "Send us your Mazda model, manufacturing year, engine capacity, chassis number (VIN) and engine code, if available.", "Send Vehicle Details"],
              ["Get Your Match", "Our team reviews your vehicle details and helps identify a suitable replacement engine or gearbox."],
              ["Shipping to Kenya", "Once the product and commercial arrangements are confirmed, we coordinate the shipping process from Dubai to Kenya."],
            ].map(([t, d, b], i) => (
              <li key={t} className="md:pr-10 border-l-2 md:border-l-0 border-black pl-6 md:pl-0">
                <div className="md:-mt-[7px] mb-4 hidden md:block h-3 w-3 bg-black" />
                <div className="text-sm opacity-50">Step 0{i + 1}</div><h3 className="font-display font-bold uppercase text-xl">{t}</h3><p className="mt-2 opacity-70">{d}</p>
                {b && <div className="mt-5"><Btn href={WA_DEFAULT}>{b}</Btn></div>}
              </li>
            ))}
          </ol>
        </Sec>

        <Sec>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/3]"><Photo label="Engine being inspected" /></div>
            <div>
              <H p="Choosing the correct replacement engine requires more than matching the vehicle model. Engine codes, manufacturing year, specifications and chassis numbers all matter.">Buy With Confidence</H>
              <ul className="grid sm:grid-cols-2 gap-3 mb-8">{checks.map((c) => <li key={c} className="border-l-2 border-black pl-3 text-sm font-medium">{c}</li>)}</ul>
              <Btn href={wa("Hello Maztech, please help me check engine compatibility for my Mazda.")}>Check Engine Compatibility</Btn>
            </div>
          </div>
        </Sec>

        <Sec>
          <H p="Looking for a replacement Mazda transmission? Maztech helps customers source automatic and manual gearboxes for different Mazda models. Confirm compatibility using your vehicle model, year, transmission code and chassis number.">Mazda Automatic &amp; Manual Gearboxes</H>
          <div className="grid md:grid-cols-3 gap-6">
            {gearboxes.map((g) => (
              <article key={g.t} className="bg-white border border-border"><div className="aspect-[4/3]"><Photo label={g.t} /></div><div className="p-6"><h3 className="font-display font-bold uppercase">{g.t}</h3><p className="mt-2 text-sm opacity-70">{g.d}</p></div></article>
            ))}
          </div>
          <div className="mt-10"><Btn href={wa("Hello Maztech, I would like a quote for a Mazda gearbox.")}>Get a Gearbox Quote</Btn></div>
        </Sec>

        <Sec dark>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <H p="Source your replacement Mazda engine or gearbox through Maztech in Dubai. We assist Kenyan customers with product enquiries and shipping arrangements.">From Dubai to Kenya. We've got your Mazda covered.</H>
              <Btn href={wa("Hello Maztech, I would like to enquire about shipping a Mazda engine or gearbox to Kenya.")} v="light">Enquire About Shipping</Btn>
            </div>
            <svg viewBox="0 0 400 130" role="img" aria-label="Supply route from Dubai, UAE to Kenya" className="w-full">
              <path d="M60 70 Q200 -10 340 85" fill="none" stroke="#fff" strokeDasharray="4 7" opacity=".6" />
              <circle cx="60" cy="70" r="5" fill="#fff" /><circle cx="340" cy="85" r="5" fill="#fff" />
              <text x="60" y="95" fill="#fff" fontSize="12" textAnchor="middle">Dubai, UAE</text>
              <text x="340" y="110" fill="#fff" fontSize="12" textAnchor="middle">Kenya</text>
            </svg>
          </div>
        </Sec>

        <Sec>
          <div className="flex items-end justify-between"><H>What Our Customers Say</H>
            <div className="flex gap-2 mb-12">{[-1, 1].map((d) => (
              <button key={d} aria-label={d < 0 ? "Previous review" : "Next review"} onClick={() => slider.current?.scrollBy({ left: d * 400, behavior: "smooth" })} className="h-11 w-11 border border-black grid place-items-center hover:bg-black hover:text-white transition-colors">{d < 0 ? <ChevronLeft /> : <ChevronRight />}</button>
            ))}</div>
          </div>
          <div ref={slider} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-2">
            {[1, 2, 3].map((n) => (
              <blockquote key={n} className="snap-start shrink-0 w-[85%] md:w-[380px] bg-white border border-border p-8">
                <p className="opacity-60">Customer review placeholder. Genuine customer reviews will be added here once provided.</p>
              </blockquote>
            ))}
          </div>
        </Sec>

        <Sec>
          <H center>Frequently Asked Questions</H>
          <div className="max-w-3xl mx-auto divide-y divide-border border-y border-border">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5"><summary className="flex justify-between gap-4 cursor-pointer list-none font-semibold"><h3>{q}</h3><Plus className="h-5 w-5 shrink-0 group-open:rotate-45 transition-transform" /></summary><p className="mt-3 opacity-70">{a}</p></details>
            ))}
          </div>
        </Sec>

        <Sec dark>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display font-extrabold uppercase text-4xl lg:text-6xl">Need a replacement Mazda engine?</h2>
            <p className="mt-5 text-lg text-white/70">Don't waste time searching everywhere. Tell us what Mazda you drive, and let Maztech help you find the right replacement.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4"><Btn href={WA_DEFAULT} v="light">Chat With Our Team</Btn><Btn href={wa("Hello Maztech, I would like to request a quote.")} v="line">Request a Quote</Btn></div>
          </div>
        </Sec>

        <Sec id="contact">
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
            <div><H>Let's find the right part for your Mazda</H><p className="font-bold">MAZTECH</p><p>Dubai, United Arab Emirates</p><p className="mt-4">WhatsApp: <a className="underline" href={WA_DEFAULT}>+971 56 755 5342</a></p></div>
            <EnquiryForm />
          </div>
        </Sec>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
