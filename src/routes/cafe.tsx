import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Coffee, Croissant, Leaf } from "lucide-react";
import coffeeImg from "@/assets/coffee.jpg";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";
import { ParticleField } from "@/components/ParticleField";

export const Route = createFileRoute("/cafe")({
  head: () => ({
    meta: [
      { title: "The Castle Café — Slow Mornings, House Roasts" },
      {
        name: "description",
        content:
          "Artisan coffee, house-baked pastries and lazy afternoons at Classy Castle's boutique café.",
      },
      { property: "og:title", content: "The Castle Café — Classy Castle" },
      {
        property: "og:description",
        content: "Artisan coffee, house-baked pastries and lazy afternoons.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CafePage,
});

const brews = [
  { name: "Golden Saffron Latte", note: "Kashmiri saffron, house-steamed", price: "₹320" },
  { name: "Cold Brew Noir", note: "18h slow steeped Arabica", price: "₹280" },
  { name: "Rose Cardamom Mocha", note: "Belgian dark, Persian rose", price: "₹340" },
  { name: "Matcha Ceremonial", note: "Uji-grade, whisked to velvet", price: "₹360" },
  { name: "Chestnut Praline Cappuccino", note: "Roasted chestnut, caramel lace", price: "₹300" },
  { name: "Turmeric Honey Bloom", note: "Cold-pressed, adaptogenic", price: "₹260" },
];

const bakes = [
  { name: "Almond Croissant", icon: Croissant },
  { name: "Pistachio Cardamom Cake", icon: Leaf },
  { name: "Dark Chocolate Babka", icon: Coffee },
];

function CafePage() {
  return (
    <PageTransition>
      <ParticleField />
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <motion.img
          src={coffeeImg}
          alt="Latte art"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/60 to-transparent" />
        <div className="relative z-10 container mx-auto px-6 pb-20">
          <p className="text-gold tracking-[0.4em] uppercase text-xs">The Castle Café</p>
          <h1 className="font-display text-6xl md:text-8xl text-ivory mt-4 leading-none">
            Slow mornings,
            <br /> golden hours.
          </h1>
          <p className="text-ivory/70 mt-6 max-w-xl">
            A boutique retreat within the Castle — small-batch roasts, hand-laminated pastries, and
            a sunlit corner that always seems to be waiting for you.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-6 py-24">
        <SectionHeading eyebrow="Signature brews" title="Poured with intent" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brews.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="glass-panel rounded-3xl p-6 group relative overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-gold/10 blur-3xl group-hover:bg-gold/25 transition" />
              <div className="flex items-start justify-between gap-4 relative">
                <div>
                  <h3 className="font-display text-2xl text-ivory">{b.name}</h3>
                  <p className="text-ivory/60 text-sm mt-2">{b.note}</p>
                </div>
                <span className="text-gold font-medium">{b.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 pb-32">
        <SectionHeading eyebrow="From our oven" title="Warm, buttery, unforgettable" />
        <div className="grid md:grid-cols-3 gap-6">
          {bakes.map((b, i) => (
            <motion.div
              key={b.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl border border-gold/20 bg-gradient-to-br from-onyx to-card p-10 text-center"
            >
              <b.icon className="h-10 w-10 text-gold mx-auto mb-4" strokeWidth={1.2} />
              <h3 className="font-display text-3xl text-ivory">{b.name}</h3>
              <p className="text-ivory/50 mt-3 text-sm tracking-widest uppercase">Baked at dawn</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
