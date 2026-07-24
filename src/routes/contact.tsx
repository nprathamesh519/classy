import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, MapPin, Instagram, Facebook, MessageCircle, Clock } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Visit Us — Classy Castle Restaurant & Café" },
      {
        name: "description",
        content: "Find Classy Castle. Call us, message us, and plan your visit.",
      },
      { property: "og:title", content: "Visit Classy Castle" },
      { property: "og:description", content: "Directions, hours, and how to reach us." },
    ],
  }),
  component: ContactPage,
});

const channels = [
  { icon: Phone, label: "Call", value: "+91 73778 77873", href: "tel:+917377877873" },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us",
    href: "https://wa.me/917377877873",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@classycastle_resto",
    href: "https://www.instagram.com/classycastle_resto?igsh=dm9kMjA3MXRueG12",
  },
  {
    icon: Facebook,
    label: "Facebook",
    value: "Classy Castle",
    href: "https://www.facebook.com/61573145806597/",
  },
  {
    icon: MapPin,
    label: "Google Maps",
    value: "Get directions",
    href: "https://maps.app.goo.gl/ziREU4pP7fGwd3A37?g_st=aw",
  },
];

function ContactPage() {
  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={25} />
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Come Home to the Castle"
            title="Visit us"
            subtitle="We're open every day. The kettle is on."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
            {/* Map card */}
            <div className="glass-panel rounded-[2rem] p-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl">
                <iframe
                  title="Classy Castle location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.2050%2C28.6100%2C77.2450%2C28.6350&layer=mapnik"
                  className="h-full w-full grayscale-[.6] contrast-125 opacity-90"
                  loading="lazy"
                />
                {/* Golden pin */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                    className="flex flex-col items-center"
                  >
                    <div className="glass-panel rounded-full px-4 py-2 text-xs tracking-[0.3em] uppercase text-gold whitespace-nowrap">
                      Classy Castle
                    </div>
                    <div className="mt-2 h-6 w-6 rounded-full bg-gradient-to-br from-gold-soft to-gold-deep shadow-[0_0_30px_var(--gold)] animate-pulse-glow" />
                  </motion.div>
                </div>
              </div>
              <div className="mt-6 flex items-start gap-4">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-1" />
                <div>
                  <div className="eyebrow mb-1">Address</div>
                  <div className="font-display text-2xl">Riverfront Rd, Thite Nagar</div>
                  <div className="text-sm text-ivory/60 mt-1">
                    Kharadi, Pune. Valet parking available.
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-start gap-4">
                <Clock className="h-5 w-5 text-gold shrink-0 mt-1" />
                <div>
                  <div className="eyebrow mb-1">Hours</div>
                  <div className="text-sm text-ivory/70">
                    Breakfast 8am — 11am · Lunch 12pm — 4pm · Dinner 6pm — 11:30pm
                  </div>
                  <div className="text-xs text-ivory/50 mt-1">
                    Café open all day · 7 days a week
                  </div>
                </div>
              </div>
            </div>

            {/* Channels */}
            <div className="space-y-4">
              {channels.map((c, i) => (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-panel card-tilt group flex items-center gap-5 rounded-2xl p-6"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/40 bg-gold/5 text-gold group-hover:animate-pulse-glow">
                    <c.icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <div className="eyebrow text-gold/70">{c.label}</div>
                    <div className="font-display text-xl mt-1">{c.value}</div>
                  </div>
                  <div className="text-gold text-2xl opacity-0 group-hover:opacity-100 transition">
                    →
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
