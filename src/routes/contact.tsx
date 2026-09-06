import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import logoAsset from "@/assets/maztech-logo.png.asset.json";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Maztech — Mazda Diagnostics Nairobi" },
      { name: "description", content: "Get in touch with Maztech. Call, email or visit our Nairobi workshop for expert Mazda diagnostics and repairs." },
      { property: "og:title", content: "Contact Maztech — Mazda Diagnostics Nairobi" },
      { property: "og:description", content: "Reach Maztech by phone, WhatsApp, email or visit our Membley workshop on Thika Road, Nairobi, Kenya." },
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoAsset.url} alt="Maztech logo" className="h-24 w-24 object-contain" width={96} height={96} />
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
        <div className="text-sm font-semibold tracking-widest uppercase text-brand-orange">Get In Touch</div>
        <h1 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl">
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
    { icon: Mail, title: "Email us", value: "support@mazdaautocenter.co.ke", sub: "Reply within 24 hours", href: "mailto:support@mazdaautocenter.co.ke" },
    { icon: MapPin, title: "Visit us", value: "Membley", sub: "Thika Road, Nairobi, Kenya", href: "https://maps.google.com/?q=Membley+Thika+Road+Nairobi" },
  ];
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((c) => {
          const Icon = c.icon;
          return (
            <a key={c.title} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="group bg-card border border-border rounded-2xl p-7 hover:shadow-elegant hover:-translate-y-1 transition-all">
              <div className="h-12 w-12 rounded-xl bg-brand-orange flex items-center justify-center mb-4 group-hover:scale-110 transition">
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
          <div className="text-sm font-semibold tracking-widest uppercase text-brand-orange">Send a Message</div>
          <h2 className="mt-3 font-display font-bold text-3xl">We'd love to hear from you</h2>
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
              <div className="h-12 w-12 rounded-xl bg-brand-orange/10 flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6 text-brand-orange" />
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
              src="https://www.google.com/maps?q=Membley+Thika+Road+Nairobi&output=embed"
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
          <img src={logoAsset.url} alt="Maztech" className="h-16 w-16 object-contain" width={64} height={64} />
          <span className="text-sm text-muted-foreground">© {new Date().getFullYear()} Maztech. All rights reserved.</span>
        </div>
        <Link to="/" className="text-sm font-medium hover:text-brand-orange">← Back to home</Link>
      </div>
    </footer>
  );
}
