import { createFileRoute, notFound } from "@tanstack/react-router";
import { Btn, EnquiryForm, Footer, Header, Photo, Sec, WhatsAppFloat } from "@/components/Layout";
import { gearboxes, landing, pageFor, slugOf, wa } from "@/lib/site";

export const Route = createFileRoute("/$slug")({
  loader: ({ params }) => {
    const p = pageFor(params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData?.title }, { name: "description", content: loaderData?.desc }, { property: "og:title", content: loaderData?.title }],
  }),
  component: Page,
});

function Page() {
  const p = Route.useLoaderData();
  const what = p.gear ? "gearbox" : "engine";
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <section className="bg-black text-white">
          <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-display font-extrabold uppercase text-4xl sm:text-5xl lg:text-6xl leading-tight">{p.h1}</h1>
              <p className="mt-6 text-lg text-white/75">{p.desc}</p>
              <div className="mt-8"><Btn v="light" href={wa(`Hello Maztech, I am enquiring about a ${what} for a ${p.name}.`)}>Enquire Now</Btn></div>
            </div>
            <div className="aspect-[4/3]"><Photo label={p.gear ? "Mazda gearbox" : p.name} /></div>
          </div>
        </section>

        <Sec>
          <h2 className="font-display font-bold uppercase text-2xl lg:text-3xl">Confirm compatibility first</h2>
          <p className="mt-4 max-w-3xl opacity-70">
            {p.gear
              ? "Gearbox compatibility should be confirmed using the vehicle model, year, transmission code and chassis number. Availability is confirmed by our team."
              : `Matching a ${p.name} engine takes more than the model name. Engine code, manufacturing year, capacity and chassis number all matter. Availability is confirmed by our team.`}
          </p>
          {p.gear && (
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {gearboxes.map((g) => (
                <article key={g.t} className="bg-white border border-border"><div className="aspect-[4/3]"><Photo label={g.t} /></div><div className="p-6"><h3 className="font-display font-bold uppercase">{g.t}</h3><p className="mt-2 text-sm opacity-70">{g.d}</p></div></article>
              ))}
            </div>
          )}
        </Sec>

        <Sec>
          <h2 className="font-display font-bold uppercase text-2xl lg:text-3xl mb-8">Compatibility enquiry</h2>
          <div className="max-w-3xl"><EnquiryForm model={p.name === "Mazda" ? "" : p.name} /></div>
        </Sec>

        <Sec>
          <h2 className="font-display font-bold uppercase text-2xl mb-6">Other Mazda enquiries</h2>
          <nav aria-label="Related pages" className="flex flex-wrap gap-3">
            {landing.filter((n) => slugOf(n) !== p.slug).map((n) => <a key={n} href={`/${slugOf(n)}`} className="border border-black px-4 py-2 text-sm hover:bg-black hover:text-white transition-colors">{n} engines</a>)}
            {!p.gear && <a href="/mazda-gearboxes" className="border border-black px-4 py-2 text-sm hover:bg-black hover:text-white transition-colors">Mazda gearboxes</a>}
          </nav>
        </Sec>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
