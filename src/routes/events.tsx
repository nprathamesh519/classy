import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Heart, Crown, Users, Music } from "lucide-react";
import { useState } from "react";
import eventsImg from "@/assets/events.jpg";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Private Events — Classy Castle" },
      {
        name: "description",
        content:
          "Weddings, anniversaries, corporate galas and intimate celebrations, curated inside the Castle.",
      },
      { property: "og:title", content: "Private Events — Classy Castle" },
      {
        property: "og:description",
        content: "Weddings, anniversaries and galas, curated with cinematic care.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});

const packages = [
  {
    icon: Heart,
    name: "Intimate Proposal",
    capacity: "2 guests",
    from: "₹18,000",
    tag: "Private terrace, string quartet, custom menu",
  },
  {
    icon: Crown,
    name: "Royal Wedding",
    capacity: "150–400",
    from: "₹4,50,000",
    tag: "Grand hall, live sculpting kitchen, floral drape",
  },
  {
    icon: Users,
    name: "Corporate Gala",
    capacity: "40–200",
    from: "₹1,20,000",
    tag: "AV suite, chef's table, bespoke branding",
  },
  {
    icon: Music,
    name: "Live Music Soirée",
    capacity: "60–120",
    from: "₹85,000",
    tag: "Ghazal or jazz ensemble, curated menu",
  },
];

function EventsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <PageTransition>
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <motion.img
          src={eventsImg}
          alt="Event setup"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2 }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-onyx via-onyx/70 to-transparent" />
        <div className="relative z-10 container mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold tracking-[0.4em] uppercase text-xs"
          >
            Private events
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-display text-6xl md:text-8xl text-ivory mt-4 max-w-3xl leading-none"
          >
            Celebrations, staged like a fairytale.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-ivory/70 mt-6 max-w-xl"
          >
            From a whispered proposal on the terrace to a grand wedding in the Royal Hall — we
            choreograph every candle, every note, every course.
          </motion.p>
        </div>
      </section>

      <section className="container mx-auto px-6 py-24">
        <SectionHeading eyebrow="Curated packages" title="Choose your evening" />
        <div className="grid md:grid-cols-2 gap-6">
          {packages.map((p, i) => (
            <motion.button
              key={p.name}
              onClick={() => setSelected(selected === i ? null : i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className={`glass-panel rounded-3xl p-8 text-left relative overflow-hidden transition ${
                selected === i ? "ring-2 ring-gold shadow-gold" : ""
              }`}
            >
              <div className="flex items-start gap-5">
                <div className="rounded-2xl bg-gold/15 p-4">
                  <p.icon className="h-6 w-6 text-gold" strokeWidth={1.4} />
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-3xl text-ivory">{p.name}</h3>
                    <span className="text-gold text-sm tracking-widest">from {p.from}</span>
                  </div>
                  <p className="text-ivory/50 text-xs uppercase tracking-[0.3em] mt-1">
                    {p.capacity}
                  </p>
                  <p className="text-ivory/70 mt-4">{p.tag}</p>
                </div>
              </div>
              {selected === i && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-6 pt-6 border-t border-gold/20 text-ivory/70 text-sm space-y-2"
                >
                  <p>• Personal event coordinator from day one</p>
                  <p>• Custom tasting menu with head chef</p>
                  <p>• Floral, lighting & AV concierge</p>
                  <p>• Complimentary anniversary cake yearly</p>
                </motion.div>
              )}
            </motion.button>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 pb-32">
        <div className="glass-panel rounded-4xl p-12 text-center relative overflow-hidden">
          <div className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-gold/15 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-gold-deep/15 blur-3xl" />
          <p className="text-gold tracking-[0.4em] uppercase text-xs relative">Bespoke</p>
          <h2 className="font-display text-5xl text-ivory mt-4 relative">
            Dreaming of something else?
          </h2>
          <p className="text-ivory/70 mt-4 max-w-xl mx-auto relative">
            Speak with our event director for a one-of-a-kind evening tailored to your story.
          </p>
          <a
            href="tel:+919999999999"
            className="inline-block mt-8 rounded-full bg-gradient-to-br from-gold-soft via-gold to-gold-deep px-10 py-4 text-onyx font-medium tracking-widest text-sm shadow-gold hover:shadow-luxe transition"
          >
            REQUEST A CALL
          </a>
        </div>
      </section>
    </PageTransition>
  );
}
