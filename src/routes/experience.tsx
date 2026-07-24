import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { X, ChevronRight } from "lucide-react";
import storefront from "@/assets/storefront.asset.json";
import heroImg from "@/assets/hero-interior.jpg";
import coffeeImg from "@/assets/coffee.jpg";
import eventsImg from "@/assets/events.jpg";
import signatureImg from "@/assets/signature-dish.jpg";
import kebab from "@/assets/kebab.asset.json";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Explore Classy Castle" },
      {
        name: "description",
        content:
          "Take a cinematic tour of Classy Castle — dining hall, café, party hall, kitchen and family rooms.",
      },
      { property: "og:title", content: "Experience Classy Castle" },
      { property: "og:description", content: "Enter every room of the castle." },
    ],
  }),
  component: ExperiencePage,
});

const rooms = [
  {
    id: "entrance",
    name: "The Entrance",
    pos: { x: 8, y: 78 },
    img: storefront.url,
    story:
      "Where every memory begins — warm awning, glowing signage, doors that always open on time.",
  },
  {
    id: "dining",
    name: "Grand Dining",
    pos: { x: 42, y: 55 },
    img: heroImg,
    story: "The heart of the castle — chandeliers, hand-woven tapestries, tables set for occasion.",
  },
  {
    id: "cafe",
    name: "Café Lounge",
    pos: { x: 72, y: 40 },
    img: coffeeImg,
    story: "Slow mornings and quiet afternoons — jazz, espresso, and reflections in copper.",
  },
  {
    id: "party",
    name: "Party Hall",
    pos: { x: 58, y: 22 },
    img: eventsImg,
    story: "Birthdays, weddings, promotions — we hold the balloons while you dance.",
  },
  {
    id: "kitchen",
    name: "Live Kitchen",
    pos: { x: 25, y: 28 },
    img: signatureImg,
    story: "Watch tandoors flare and woks sing behind glass — cuisine as choreography.",
  },
  {
    id: "family",
    name: "Family Terrace",
    pos: { x: 85, y: 72 },
    img: kebab.url,
    story: "For long unhurried meals with the people who matter most.",
  },
];

function ExperiencePage() {
  const [selected, setSelected] = useState<(typeof rooms)[number] | null>(null);
  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={35} />
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Interactive Explorer"
            title="Walk through the castle"
            subtitle="Tap a glowing pin. The camera flies inside. Every room has a story."
          />

          {/* Floor plan */}
          <div className="relative mt-16 aspect-[16/10] w-full glass-panel rounded-[2rem] overflow-hidden">
            <img
              src={heroImg}
              alt="Castle floor overview"
              className="absolute inset-0 h-full w-full object-cover opacity-40"
              width={1920}
              height={1200}
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-onyx/40 via-onyx/30 to-onyx/70" />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 100 62"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="path" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0" stopColor="var(--gold)" stopOpacity="0.6" />
                  <stop offset="1" stopColor="var(--gold)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M8 55 Q25 40 42 40 T72 30 T85 55"
                fill="none"
                stroke="url(#path)"
                strokeWidth="0.4"
                strokeDasharray="1 1"
              />
            </svg>

            {rooms.map((r, i) => (
              <motion.button
                key={r.id}
                onClick={() => setSelected(r)}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.12 }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                style={{ left: `${r.pos.x}%`, top: `${r.pos.y}%` }}
              >
                <span className="relative flex h-4 w-4 items-center justify-center">
                  <span className="absolute h-full w-full animate-ping rounded-full bg-gold/60" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_20px_var(--gold)]" />
                </span>
                <span className="mt-2 rounded-full glass-panel px-3 py-1 text-[10px] tracking-[0.25em] uppercase text-ivory/80 opacity-70 group-hover:opacity-100 group-hover:text-gold transition">
                  {r.name}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Grid list */}
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((r, i) => (
              <motion.button
                key={r.id}
                onClick={() => setSelected(r)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-panel card-tilt group text-left overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={r.img}
                    alt={r.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx to-transparent" />
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <div className="eyebrow text-gold/70">Chamber</div>
                    <div className="font-display text-xl mt-1">{r.name}</div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gold transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Room modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] flex items-center justify-center bg-onyx/85 backdrop-blur-lg p-4"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, filter: "blur(20px)" }}
                animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 0.9, 0.24, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="glass-panel w-full max-w-3xl overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-video">
                  <img
                    src={selected.img}
                    alt={selected.name}
                    className="h-full w-full object-cover"
                  />
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute right-4 top-4 rounded-full glass-panel p-2 text-ivory hover:text-gold"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-8">
                  <div className="eyebrow">Now visiting</div>
                  <h3 className="font-display text-4xl mt-2">{selected.name}</h3>
                  <p className="mt-4 text-ivory/70 leading-relaxed">{selected.story}</p>
                  <div className="mt-8 flex gap-3">
                    <Link to="/reserve" className="btn-gold">
                      Book this space
                    </Link>
                    <button onClick={() => setSelected(null)} className="btn-ghost-gold">
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </PageTransition>
  );
}
