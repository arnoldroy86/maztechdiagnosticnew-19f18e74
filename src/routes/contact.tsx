import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Maztech — Mazda Diagnostics Nairobi" },
      { name: "description", content: "Get in touch with Maztech. Call, email or visit our Nairobi workshop for expert Mazda diagnostics and repairs." },
      { property: "og:title", content: "Contact Maztech — Mazda Diagnostics Nairobi" },
      { property: "og:description", content: "Reach Maztech by phone, WhatsApp, email or visit our Industrial Area workshop on Dakar Road, Nairobi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster richColors position="top-center" />
      <Header />
      <Hero />
      <ContactCards />
      <FormAndMap />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/85 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-32 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={"/maztech-logo.png"} alt="Maztech logo" className="h-48 w-48 object-contain" width={192} height={192} />
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          <Link to="/" className="hover:text-brand-orange transition">Home</Link>
          <Link to="/" hash="services" className="hover:text-brand-orange transition">Services</Link>
          <Link to="/" hash="about" className="hover:text-brand-orange transition">About</Link>
          <Link to="/" hash="gallery" className="hover:text-brand-orange transition">Work</Link>
          <Link to="/contact" className="text-brand-orange font-semibold">Contact</Link>
        </nav>
        <a href="tel:+254740570038">
          <Button className="bg-foreground text-background hover:bg-foreground/85 rounded-full px-5">
            <Phone className="mr-1 h-4 w-4" /> Call Now
          </Button>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-hero-glow py-16 lg:py-20 border-b border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl">
          Contact <span className="text-foreground">Maztech</span>
        </h1>
        <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
          We're here to help with any question about your Mazda. Call, message, email or drop by our workshop.
        </p>
      </div>
    </section>
  );
}

function ContactCards() {
  const items = [
    { icon: Phone, title: "Call us", value: "+254 740 570 038", sub: "Mon – Sat, 8am – 6pm", href: "tel:+254740570038" },
    { icon: MessageCircle, title: "WhatsApp", value: "+254 740 570 038", sub: "Fastest response", href: "https://wa.me/254740570038" },
    { icon: Mail, title: "Email us", value: "info@maztech.co.ke", sub: "Reply within 24 hours", href: "mailto:info@maztech.co.ke" },
    { icon: MapPin, title: "Visit us", value: "Dakar Road", sub: "Industrial Area, Nairobi", href: "https://maps.google.com/?q=Dakar+Road+Industrial+Area+Nairobi" },
  ];
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((c) => {
          const Icon = c.icon;
          return (
            <a key={c.title} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group bg-card border border-border rounded-2xl p-7 hover:shadow-elegant hover:-translate-y-1 transition-all">
              <div className="h-12 w-12 rounded-xl bg-foreground flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div className="text-xs font-semibold tracking-widest uppercase text-brand-orange">{c.title}</div>
              <div className="mt-2 font-display font-semibold text-lg">{c.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{c.sub}</div>
            </a>
          );
        })}
      </div>
    </section>
  );
}

function FormAndMap() {
  const [submitting, setSubmitting] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Message sent we'll get back to you shortly!");
    }, 800);
  };
  return (
    <section className="py-16 lg:py-20 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div className="bg-card rounded-3xl shadow-elegant p-8 sm:p-10 border border-border">
          <h2 className="font-display font-bold text-3xl">We'd love to hear from you</h2>
          <p className="mt-3 text-muted-foreground">
            Fill in the form and our team will respond within working hours.
          </p>
          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input required name="name" placeholder="Full name" maxLength={100} />
              <Input required name="phone" type="tel" placeholder="Phone number" maxLength={20} />
            </div>
            <Input name="email" type="email" placeholder="Email address" maxLength={120} />
            <Input name="subject" placeholder="Subject" maxLength={120} />
            <Textarea required name="message" placeholder="Your message" rows={5} maxLength={1000} />
            <Button type="submit" disabled={submitting} className="w-full bg-foreground text-background rounded-full h-12 hover:bg-foreground/85">
              {submitting ? "Sending..." : (<>Send Message <Send className="ml-2 h-4 w-4" /></>)}
            </Button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-3xl shadow-elegant p-8 border border-border">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-foreground/10 flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6 text-foreground" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-xl">Working Hours</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  <li className="flex justify-between gap-6"><span>Monday – Friday</span><span className="text-foreground font-medium">8:00 am – 6:00 pm</span></li>
                  <li className="flex justify-between gap-6"><span>Saturday</span><span className="text-foreground font-medium">8:00 am – 4:00 pm</span></li>
                  <li className="flex justify-between gap-6"><span>Sunday</span><span className="text-foreground font-medium">Closed</span></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-elegant border border-border bg-card">
            <iframe
              title="Maztech location"
              src="https://www.google.com/maps?q=Dakar+Road+Industrial+Area+Nairobi&output=embed"
              width="100%"
              height="320"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full block"
            />
          </div>

          <a href="https://wa.me/254740570038" target="_blank" rel="noopener noreferrer">
            <Button className="w-full bg-foreground text-background rounded-full h-12 hover:bg-foreground/85">
              Chat on WhatsApp <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={"/maztech-logo.png"} alt="Maztech" className="h-32 w-32 object-contain" width={128} height={128} />
          <span className="text-sm text-muted-foreground">© {new Date().getFullYear()} Maztech. All rights reserved.</span>
        </div>
        <div className="flex items-center gap-3">
          <a href="https://www.facebook.com/maztechsolutions/" target="_blank" rel="noopener noreferrer" aria-label="Maztech on Facebook" className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.405 26.405 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.064C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>
          </a>
          <a href="https://www.instagram.com/maztechsolutions" target="_blank" rel="noopener noreferrer" aria-label="Maztech on Instagram" className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
          </a>
          <a href="https://www.tiktok.com/@maztechsolutions" target="_blank" rel="noopener noreferrer" aria-label="Maztech on TikTok" className="h-10 w-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.01 20.1a6.34 6.34 0 0 0 10.86-4.43V8.86a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.05-.29z"/></svg>
          </a>
        </div>
        <Link to="/" className="text-sm font-medium hover:text-brand-orange">← Back to home</Link>
      </div>
    </footer>
  );
}
