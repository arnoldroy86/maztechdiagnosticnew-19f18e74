import { createFileRoute } from "@tanstack/react-router";
import { BotimCall, EnquiryForm, Footer, H, Header, Sec, WhatsAppFloat } from "@/components/Layout";
import { PHONE, WA_DEFAULT } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact MAZTECH | Mazda Engines & Gearboxes, Dubai to Kenya" },
      { name: "description", content: "Contact MAZTECH in Dubai to enquire about Mazda engines and gearboxes for Kenya. Message us on WhatsApp with your Mazda's details." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Sec>
          <div className="grid lg:grid-cols-[1fr_1.6fr] gap-12">
            <div>
              <H>Let's find the right part for your Mazda</H>
              <p className="font-bold">MAZTECH</p><p>Dubai, Sharjah, United Arab Emirates</p>
              <p className="mt-4">Phone (UAE): <a className="underline" href="tel:+971567555342">{PHONE}</a></p>
              <p className="mt-1">Phone (Kenya): <a className="underline" href="tel:+254740570038">+254 740 570 038</a></p>
              <p className="mt-1">WhatsApp: <a className="underline" href={WA_DEFAULT}>{PHONE}</a></p>
              <p className="mt-1">Email: <a className="underline" href="mailto:info@maztech.co.ke">info@maztech.co.ke</a></p>
            </div>
            <EnquiryForm />
          </div>
        <BotimCall />
        </Sec>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  ),
});
