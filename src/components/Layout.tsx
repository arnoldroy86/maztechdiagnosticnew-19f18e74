import { useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { BOTIM_ANDROID, BOTIM_IOS, PHONE, wa, WA_DEFAULT } from "@/lib/site";

const nav = [
  ["Home", "/"], ["Mazda Engines", "/#engines"], ["Mazda Gearboxes", "/mazda-gearboxes"],
 ["About Us", "/#about"], ["Contact", "/contact"],
];

type V = "dark" | "light" | "line";
const style: Record<V, string> = {
  dark: "bg-black text-white hover:bg-neutral-600",
  light: "bg-white text-black hover:bg-neutral-300",
  line: "border border-white text-white hover:bg-white/10",
};
export const Btn = ({ href, v = "dark", children }: { href: string; v?: V; children: ReactNode }) => (
  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 px-7 h-12 text-xs font-bold tracking-widest uppercase transition-colors ${style[v]}`}>
    {children}
  </a>
);

export const Sec = ({ id, dark, children }: { id?: string; dark?: boolean; children: ReactNode }) => (
  <section id={id} className={`py-20 lg:py-28 ${dark ? "bg-black text-white" : ""}`}>
    <div className="max-w-7xl mx-auto px-5 lg:px-8">{children}</div>
  </section>
);

export const H = ({ children, p, center }: { children: ReactNode; p?: string; center?: boolean }) => (
  <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
    <h2 className="font-display font-extrabold uppercase text-3xl sm:text-4xl lg:text-5xl leading-tight">{children}</h2>
    {p && <p className="mt-4 text-lg opacity-70">{p}</p>}
  </div>
);

export const Photo = ({ src, label, className = "" }: { src?: string; label: string; className?: string }) =>
  src ? (
    <img src={src} alt={label} loading="lazy" className={`w-full h-full object-cover ${className}`} />
  ) : (
    <div role="img" aria-label={label}
      className={`w-full h-full grid place-items-center bg-neutral-200 text-[11px] uppercase tracking-widest text-neutral-500 text-center p-4 ${className}`}>
      {label} · photo
    </div>
  );

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between gap-6">
        <a href="/" aria-label="MAZTECH home"><img src="/maztech-logo-dark.png" alt="MAZTECH" width={445} height={90} className="h-9 sm:h-10 w-auto" /></a>
        <nav aria-label="Main" className="hidden lg:flex gap-7 text-sm font-medium">
          {nav.map(([l, h]) => <a key={l} href={h} className="hover:opacity-60 transition">{l}</a>)}
        </nav>
        <div className="hidden lg:block"><Btn href={wa("Hello Maztech, I would like a quote for a Mazda engine or gearbox.")}>Get a Quote</Btn></div>
        <button className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="lg:hidden border-t border-border bg-white px-5 py-4 grid gap-4 font-medium">
          {nav.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <Btn href={wa("Hello Maztech, I would like a quote for a Mazda engine or gearbox.")}>Get a Quote</Btn>
        </nav>
      )}
    </header>
  );
}

const fields: [string, string, boolean?][] = [
  ["name", "Full Name", true], ["whatsapp", "Phone Number (WhatsApp)", true], ["email", "Email Address"],
  ["model", "Mazda Model", true], ["year", "Manufacturing Year"], ["capacity", "Engine Capacity"], ["chassis", "Chassis Number"],
];
const cls = "w-full h-12 px-4 bg-white border border-border focus:outline-none focus:border-black";

export function EnquiryForm({ model = "" }: { model?: string }) {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const lines = [...fields.map(([k, l]) => (f[k] ? `${l}: ${f[k]}` : "")), f.part && `Required part: ${f.part}`, f.info && `Notes: ${f.info}`];
    window.open(wa(["Hello Maztech, I would like to enquire:", ...lines].filter(Boolean).join("\n")), "_blank");
    setSent(true);
  };
  if (sent)
    return (
      <div role="status" className="border border-black p-8">
        <h3 className="font-display font-bold text-xl">Thank you. Your enquiry is ready.</h3>
        <p className="mt-2 opacity-70">We opened WhatsApp with your vehicle details. Press send there and the MAZTECH team will reply about availability.</p>
      </div>
    );
  return (
    <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
      {fields.map(([k, l, r]) => (
        <label key={k} className="text-sm font-medium">{l}{r && " *"}
          <input name={k} required={r} defaultValue={k === "model" ? model : ""} type={k === "email" ? "email" : "text"} className={`${cls} mt-1 font-normal`} />
        </label>
      ))}
      <label className="text-sm font-medium">Required Part
        <select name="part" className={`${cls} mt-1 font-normal`}>
          <option>Engine</option><option>Automatic Gearbox</option><option>Manual Gearbox</option>
        </select>
      </label>
      <label className="sm:col-span-2 text-sm font-medium">Additional Information
        <textarea name="info" rows={4} className={`${cls} h-auto py-3 mt-1 font-normal`} />
      </label>
      <button className="sm:col-span-2 h-12 bg-black text-white text-xs font-bold tracking-widest uppercase hover:bg-neutral-600 transition-colors">Send Enquiry</button>
    </form>
  );
}

export function Footer() {
  const col = "grid gap-2 text-sm text-white/70";
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <img src="/maztech-logo-white.png" alt="MAZTECH" width={445} height={90} className="h-10 w-auto" />
          <p className="mt-3 text-sm text-white/70">Specialist Mazda Engines &amp; Gearboxes Supplier.</p>
        </div>
        <div><h3 className="font-semibold mb-3">Quick Links</h3><div className={col}>
          {nav.map(([l, h]) => <a key={l} href={h}>{l === "Contact" ? "Contact Us" : l}</a>)}</div></div>
        <div><h3 className="font-semibold mb-3">Products</h3><div className={col}>
          <a href="/#engines">Mazda Replacement Engines</a><a href="/mazda-gearboxes">Mazda Automatic Gearboxes</a><a href="/mazda-gearboxes">Mazda Manual Gearboxes</a></div></div>
        <div><h3 className="font-semibold mb-3">Service Area</h3><div className={col}>
          <span>Dubai, Sharjah, UAE</span><span>Kenya</span><a href="tel:+971567555342">{PHONE} (UAE)</a><a href="tel:+254740570038">+254 740 570 038 (Kenya)</a><a href="mailto:info@maztech.co.ke">info@maztech.co.ke</a></div></div>
      </div>
      <div className="border-t border-white/15 py-5 text-center text-xs text-white/60">© 2026 MAZTECH. All Rights Reserved.</div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer" aria-label="Chat with Maztech on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 grid place-items-center h-14 w-14 rounded-full bg-black text-white shadow-lg hover:bg-neutral-700 transition-colors">
      <span className="hidden md:block absolute right-16 whitespace-nowrap bg-black text-white text-xs px-3 py-2 opacity-0 group-hover:opacity-100 transition-opacity">Chat with Maztech</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.134 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
    </a>
  );
}

export function BotimCall() {
  return (
    <div className="mt-12 bg-black text-white p-8 lg:p-10 grid lg:grid-cols-[1fr_auto] gap-6 items-center">
      <div>
        <h3 className="font-display font-extrabold uppercase text-2xl lg:text-3xl">Call for free (UAE) with Botim App</h3>
        <p className="mt-2 text-white/70">Calling from Kenya? Download the Botim app and call MAZTECH in the UAE on {PHONE}.</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Btn href={BOTIM_IOS} v="light">Download for iPhone</Btn>
        <Btn href={BOTIM_ANDROID} v="line">Download for Android</Btn>
      </div>
    </div>
  );
}
