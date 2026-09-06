import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, MapPin, Mail, ArrowRight, CheckCircle2, ShieldCheck, Wrench,
  Gauge, Cpu, BatteryCharging, Activity, AlertTriangle, ScanLine, Car,
  Truck, Clock, Award, HeartHandshake, Plus, Minus, Star, Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

import logoAsset from "@/assets/maztech-logo.png.asset.json";
import heroImg from "@/assets/hero-diagnostics.jpg";
import aboutImg from "@/assets/about-trust.jpg";
import advantageImg from "@/assets/advantage-owners.jpg";
import mobileImg from "@/assets/mobile.jpg";
import supportImg from "@/assets/support.jpg";
import svcFullscan from "@/assets/svc-fullscan.jpg";
import svcCheckEngine from "@/assets/svc-checkengine.jpg";
import svcDpf from "@/assets/svc-dpf.jpg";
import svcPrepurchase from "@/assets/svc-prepurchase.jpg";
import svcCoding from "@/assets/svc-coding.jpg";
import svcBattery from "@/assets/svc-battery.jpg";
import svcLivedata from "@/assets/svc-livedata.jpg";
import svcFault from "@/assets/svc-faultcodes.jpg";
import gal1 from "@/assets/gal1.jpg";
import gal2 from "@/assets/gal2.jpg";
import gal3 from "@/assets/gal3.jpg";
import gal4 from "@/assets/gal4.jpg";
import gal5 from "@/assets/gal5.jpg";
import gal6 from "@/assets/gal6.jpg";
import mazdaModels from "@/assets/mazda-models.png";
import svcRepair from "@/assets/svc-repair.jpg";
import svcBodyworks from "@/assets/svc-bodyworks.jpg";
import svcGeneral from "@/assets/svc-service.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maztech — Mazda Diagnostics, Service & Repair" },
      { name: "description", content: "Maztech provides specialist Mazda diagnostics, servicing, repairs and mobile support in Nairobi, Kenya." },
      { property: "og:title", content: "Maztech — Mazda Diagnostics, Service & Repair" },
      { property: "og:description", content: "Maztech provides specialist Mazda diagnostics, servicing, repairs and mobile support in Nairobi, Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Landing,
});

const services = [
  { icon: ScanLine, title: "Full Advanced System Scan", desc: "Complete vehicle scan across every Mazda control module.", img: svcFullscan },
  { icon: AlertTriangle, title: "Check Engine Diagnosis", desc: "Pinpoint the root cause of every dashboard warning.", img: svcCheckEngine },
  { icon: Wrench, title: "DPF Diagnostics & Regeneration", desc: "Forced regen and DPF health restoration for SkyActiv-D.", img: svcDpf },
  { icon: ShieldCheck, title: "Pre-Purchase Inspection", desc: "Buy with confidence full electronic & mechanical report.", img: svcPrepurchase },
  { icon: Cpu, title: "Basic Coding & Configuration", desc: "Module coding, key programming and feature activation.", img: svcCoding },
  { icon: BatteryCharging, title: "Battery & i-Stop Analysis", desc: "Deep battery testing and i-Stop system reset & registration.", img: svcBattery },
  { icon: Activity, title: "Live Data Diagnostics", desc: "Real-time sensor monitoring to catch intermittent faults.", img: svcLivedata },
  { icon: Gauge, title: "Fault Interpretation & Clearing", desc: "Accurate DTC reading, interpretation and safe clearing.", img: svcFault },
  { icon: Wrench, title: "Mechanical Repair", desc: "Engine, suspension, brakes and transmission repairs done right.", img: svcRepair },
  { icon: Car, title: "Bodyworks", desc: "Panel beating, dent removal and professional spray painting.", img: svcBodyworks },
  { icon: Clock, title: "Routine Service", desc: "Oil, filters and full scheduled servicing with genuine parts.", img: svcGeneral },
];

const advantages = [
  { icon: Car, title: "Mazda Specialists", desc: "100% focused on Mazda every model, every system." },
  { icon: Cpu, title: "Dealer-Level Tools", desc: "Genuine OE software and protocols, not generic scanners." },
  { icon: Clock, title: "Fast Turnaround", desc: "Most diagnoses completed within the same visit." },
  { icon: Award, title: "Transparent Pricing", desc: "Clear quotes upfront no surprises after the work." },
  { icon: HeartHandshake, title: "Honest Advice", desc: "We tell you what's truly needed, nothing more." },
  { icon: ShieldCheck, title: "Workmanship Warranty", desc: "Backed by a guarantee on every job we perform." },
];

const models = ["Mazda 2", "Mazda 3", "Mazda 6", "CX-3", "CX-5", "CX-9"];

const gallery = [gal1, gal2, gal3, gal4, gal5, gal6];

const testimonials = [
  { name: "J. Mwangi", text: "Maztech diagnosed an i-Stop issue three other garages had missed on my CX-5. Quick, professional and fair pricing.", rating: 5 },
  { name: "A. Wanjiku", text: "DPF regeneration on my Mazda 6 diesel was handled flawlessly. The car feels brand new again.", rating: 5 },
  { name: "B. Otieno", text: "They came to my office in Westlands for a mobile scan. Saved me half a day. Highly recommend.", rating: 5 },
  { name: "S. Kimani", text: "Pre-purchase inspection saved me from buying a problematic Demio. Worth every shilling.", rating: 5 },
  { name: "P. Achieng", text: "Cleared a stubborn check engine light and explained everything in plain language. Top tier service.", rating: 5 },
  { name: "D. Njoroge", text: "Coded a replacement key for my CX-3 in under an hour. The team really knows Mazda inside out.", rating: 5 },
];

const faqs = [
  { q: "Do you work on all Mazda models?", a: "Yes, we service every Mazda model from Mazda 2 and Demio to CX-9, including SkyActiv petrol and diesel variants." },
  { q: "How long does a full diagnostic scan take?", a: "A complete advanced system scan typically takes 45 to 90 minutes depending on the issue." },
  { q: "Do you offer mobile diagnostic services?", a: "Yes within Nairobi we can come to your home or office. Bookings can be made via the form or WhatsApp." },
  { q: "Can you regenerate a clogged DPF?", a: "Absolutely. We perform forced regeneration and assess whether the DPF can be restored or needs replacement." },
  { q: "Will clearing fault codes fix my car?", a: "Not always. Codes return if the underlying issue isn't fixed. We diagnose and resolve the cause first." },
  { q: "Do you provide a warranty on your work?", a: "Yes, all diagnostic work and repairs are covered by a workmanship warranty." },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster richColors position="top-center" />
      <Header />
      <Hero />
      <About />
      <Services />
      <Advantage />
      <MobileServices />
      <Models />
      <Gallery />
      <Testimonials />
      <RequestForm />
      <Faq />
      <Support />
      <Contacts />
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/85 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Maztech logo" className="h-24 w-24 object-contain" width={96} height={96} />
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <a href="#services" className="hover:text-brand-orange transition">Services</a>
          <a href="#about" className="hover:text-brand-orange transition">About</a>
          <a href="#gallery" className="hover:text-brand-orange transition">Work</a>
          <a href="#faq" className="hover:text-brand-orange transition">FAQ</a>
          <Link to="/contact" className="hover:text-brand-orange transition">Contact</Link>
        </nav>
        <a href="#request">
          <Button className="bg-foreground text-background hover:bg-foreground/85 rounded-full px-5">
            Book a Service <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="mt-2 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-foreground">
            Precision Mazda Diagnostics, Service & Repair.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl">
            From check engine lights to DPF regeneration, we restore your Mazda with dealer-level tools and honest advice.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#request">
              <Button size="lg" className="bg-foreground text-background rounded-full px-8 hover:bg-foreground/85">
                Request Service <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="tel:+254740570038">
              <Button size="lg" variant="outline" className="rounded-full px-8 border-2">
                <Phone className="mr-2 h-4 w-4" /> +254 740 570 038
              </Button>
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 bg-brand-orange opacity-20 blur-3xl rounded-full" />
          <img
            src={heroImg}
            alt="Mazda diagnostic scan in workshop"
            width={1200}
            height={1200}
            className="relative rounded-3xl shadow-elegant w-full h-auto object-cover"
          />
          <div className="absolute -bottom-6 -left-6 bg-card rounded-2xl shadow-elegant p-4 border border-border hidden sm:flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-brand-orange/15 flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5 text-brand-orange" />
            </div>
            <div>
              <div className="text-sm font-semibold">Genuine Mazda IDS</div>
              <div className="text-xs text-muted-foreground">Dealer-level tooling</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, desc }: { eyebrow: string; title: React.ReactNode; desc?: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center mb-14">
      <div className="text-sm font-semibold tracking-widest uppercase text-brand-orange">{eyebrow}</div>
      <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl">{title}</h2>
      {desc && <p className="mt-4 text-muted-foreground text-lg">{desc}</p>}
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative order-2 lg:order-1">
          <img src={aboutImg} alt="Maztech specialists working on a Mazda" loading="lazy" width={1024} height={1024} className="rounded-3xl shadow-elegant w-full h-auto object-cover" />
        </div>
        <div className="order-1 lg:order-2">
          <div className="text-sm font-semibold tracking-widest uppercase text-brand-orange">About Us</div>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Solutions you can trust.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Maztech is Nairobi's dedicated Mazda diagnostics workshop. We combine genuine OE-level tooling with a deep specialist focus on SkyActiv engines, i-Stop systems, ECU coding and DPF restoration.
          </p>
          <p className="mt-4 text-muted-foreground">
            Our mission is simple give Mazda owners in Kenya straight answers, accurate diagnoses, and lasting fixes, all backed by a workmanship guarantee.
          </p>
          <ul className="mt-8 space-y-3">
            {["Dealer-level diagnostic equipment", "Mazda-trained specialists", "Workshop & mobile coverage in Nairobi", "Transparent pricing on every job"].map((b) => (
              <li key={b} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-brand-orange mt-0.5 shrink-0" />
                <span className="text-foreground">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title={<>Diagnostics, Repair, Bodyworks & Service</>}
          desc="Specialist care covering every electronic, mechanical and body system in your Mazda."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-elegant transition-all hover:-translate-y-1">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={s.img} alt={s.title} loading="lazy" width={800} height={640} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 h-10 w-10 rounded-xl bg-brand-orange flex items-center justify-center">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Advantage() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative order-2 lg:order-1">
          <img src={advantageImg} alt="Maztech technician with serviced Mazda" loading="lazy" width={1024} height={1024} className="rounded-3xl shadow-elegant w-full h-auto object-cover" />
        </div>
        <div className="order-1 lg:order-2">
          <div className="text-sm font-semibold tracking-widest uppercase text-brand-orange">Our Advantage</div>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Why Mazda owners choose us
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            We're not a general garage that happens to work on Mazdas we're Mazda specialists from the ground up.
          </p>
          <div className="mt-8 grid sm:grid-cols-2 gap-5">
            {advantages.map((a) => {
              const Icon = a.icon;
              return (
                <div key={a.title} className="flex gap-4 p-4 rounded-xl border border-border bg-card hover:border-brand-orange/40 transition">
                  <div className="h-11 w-11 rounded-lg bg-brand-orange/10 flex items-center justify-center shrink-0">
                    <Icon className="h-5 w-5 text-brand-orange" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{a.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{a.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileServices() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-blue/10 text-brand-blue-deep px-3 py-1 text-xs font-semibold uppercase tracking-wide">
            <Truck className="h-4 w-4" /> On-site service
          </div>
          <h2 className="mt-4 font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Mobile diagnostics.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Stuck at home or the office? Our mobile team brings full diagnostic capability directly to your driveway and surrounding areas.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "Same-day appointments available",
              "Full advanced scans on-site",
              "Battery testing & i-Stop registration",
              "Transparent quote before any work",
            ].map((b) => (
              <li key={b} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-brand-orange mt-0.5 shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <a href="#request" className="inline-block mt-8">
            <Button className="bg-foreground text-background rounded-full px-7 hover:bg-foreground/85">
              Book Mobile Visit <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
        <div className="relative">
          <img src={mobileImg} alt="Maztech mobile diagnostic session inside customer's Mazda" loading="lazy" width={1200} height={1200} className="rounded-3xl shadow-elegant w-full h-auto object-cover" />
        </div>
      </div>
    </section>
  );
}

function Models() {
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Coverage"
          title={<>All Mazda models covered</>}
          desc="From compact city runners to full-size SUVs petrol, diesel and SkyActiv variants."
        />
        <div className="mt-8 flex justify-center">
          <img src={mazdaModels} alt="Mazda models covered including CX-3, CX-5, Mazda 6, Demio and Atenza" className="max-w-full h-auto" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title={<>Discover our work</>}
          desc="A glimpse inside Maztech Mazdas serviced, diagnosed and back on the road."
        />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {gallery.map((src, i) => (
            <div key={i} className="relative overflow-hidden rounded-2xl group aspect-[4/3]">
              <img src={src} alt={`Maztech work sample ${i + 1}`} loading="lazy" width={800} height={600} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-deep/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title={<>Trusted by owners across Kenya</>}
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-card border border-border rounded-2xl p-6 hover:shadow-elegant transition">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-brand-orange text-brand-orange" />
                ))}
              </div>
              <p className="text-foreground/90 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-5 pt-5 border-t border-border flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-brand-orange text-white flex items-center justify-center font-bold">
                  {t.name.split(" ")[0]}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">Verified customer · Nairobi</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function RequestForm() {
  const [submitting, setSubmitting] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Request received we'll call you back shortly!");
    }, 800);
  };
  return (
    <section id="request" className="py-20 lg:py-28 bg-foreground">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card rounded-3xl shadow-elegant p-8 sm:p-12 grid lg:grid-cols-2 gap-10">
          <div>
            <div className="text-sm font-semibold tracking-widest uppercase text-brand-orange">Request Service</div>
            <h2 className="mt-3 font-display font-bold text-3xl lg:text-4xl">Tell us what your Mazda needs.</h2>
            <p className="mt-4 text-muted-foreground">
              Fill in the form and our team will call you back within working hours to confirm an appointment or mobile visit.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand-orange" /> +254 740 570 038</div>
              <div className="flex items-center gap-3"><Mail className="h-4 w-4 text-brand-orange" /> support@mazdaautocenter.co.ke</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4 text-brand-orange" /> Membley, Thika Road, Nairobi</div>
            </div>
          </div>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input required name="name" placeholder="Full name" maxLength={100} />
              <Input required name="phone" type="tel" placeholder="Phone number" maxLength={20} />
            </div>
            <Input required name="model" placeholder="Mazda model & year (e.g. CX-5 2017)" maxLength={80} />
            <Input name="email" type="email" placeholder="Email (optional)" maxLength={120} />
            <Textarea required name="message" placeholder="Briefly describe the issue" rows={4} maxLength={500} />
            <Button type="submit" disabled={submitting} className="w-full bg-foreground text-background rounded-full h-12 hover:bg-foreground/85">
              {submitting ? "Sending..." : (<>Send Request <Send className="ml-2 h-4 w-4" /></>)}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Frequently asked questions</>}
        />
        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border border-border rounded-2xl bg-card overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left p-5 hover:bg-secondary/50 transition"
                >
                  <span className="font-semibold">{f.q}</span>
                  <span className="h-8 w-8 rounded-full bg-brand-orange text-white flex items-center justify-center shrink-0">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && <div className="px-5 pb-5 text-muted-foreground">{f.a}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Support() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="relative max-w-sm mx-auto lg:max-w-md">
          <img src={supportImg} alt="Maztech support agent" loading="lazy" width={1024} height={1024} className="rounded-3xl shadow-elegant w-full h-auto object-cover" />
        </div>
        <div>
          <div className="text-sm font-semibold tracking-widest uppercase text-brand-orange">Talk to Support</div>
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Let us help you.
          </h2>
          <p className="mt-5 text-muted-foreground text-lg">
            Have a question about your Mazda? Our friendly support team is ready to help by phone, WhatsApp or email during working hours.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="tel:+254740570038">
              <Button className="bg-foreground text-background rounded-full px-7 hover:bg-foreground/85">
                <Phone className="mr-2 h-4 w-4" /> Call Support
              </Button>
            </a>
            <a href="mailto:support@mazdaautocenter.co.ke">
              <Button variant="outline" className="rounded-full px-7 border-2">
                <Mail className="mr-2 h-4 w-4" /> Email Us
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contacts() {
  return (
    <section id="contact" className="py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
        {[
          { icon: Phone, title: "Call us", v: "+254 740 570 038", href: "tel:+254740570038" },
          { icon: MapPin, title: "Visit us", v: "Membley, Thika Road, Nairobi, Kenya", href: "https://maps.google.com/?q=Membley+Thika+Road+Nairobi" },
          { icon: Mail, title: "Email us", v: "support@mazdaautocenter.co.ke", href: "mailto:support@mazdaautocenter.co.ke" },
        ].map((c) => {
          const Icon = c.icon;
          return (
            <a key={c.title} href={c.href} className="group bg-card border border-border rounded-2xl p-7 hover:shadow-elegant hover:-translate-y-1 transition-all">
              <div className="h-12 w-12 rounded-xl bg-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Icon className="h-6 w-6 text-background" />
              </div>
              <div className="text-sm font-semibold tracking-widest uppercase text-brand-orange">{c.title}</div>
              <div className="mt-2 font-display font-semibold text-lg">{c.v}</div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Maztech" className="h-28 w-28 object-contain" width={112} height={112} />
          </div>
          <p className="mt-5 text-muted-foreground max-w-md">
            Dedicated Mazda diagnostics workshop dealer-level tools, specialist expertise and honest service.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-4">Explore</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#services" className="hover:text-brand-orange">Services</a></li>
            <li><a href="#about" className="hover:text-brand-orange">About</a></li>
            <li><a href="#gallery" className="hover:text-brand-orange">Our Work</a></li>
            <li><a href="#faq" className="hover:text-brand-orange">FAQ</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-4">Contact</div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>+254 740 570 038</li>
            <li>support@mazdaautocenter.co.ke</li>
            <li>Membley,<br />Thika Road</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Maztech. All rights reserved.
      </div>
    </footer>
  );
}

function WhatsAppWidget() {
  return (
    <a
      href="https://wa.me/+254740570038"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-foreground text-background rounded-full p-4 shadow-lg hover:bg-foreground/85 transition"
      aria-label="Chat on WhatsApp"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.134 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}
