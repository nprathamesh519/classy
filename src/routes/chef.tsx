import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChefHat, Star } from "lucide-react";
import { useState } from "react";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import signature from "@/assets/signature-dish.jpg";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/chef")({
  head: () => ({
    meta: [
      { title: "Chef's Recommendation — Classy Castle" },
      {
        name: "description",
        content:
          "Handpicked signatures from our executive chef. Rare ingredients, quiet obsession.",
      },
      { property: "og:title", content: "Chef's Recommendation — Classy Castle" },
      { property: "og:description", content: "Handpicked signatures from our executive chef." },
      { property: "og:image", content: signature },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: signature },
    ],
  }),
  component: ChefPage,
});

const picks = [
  {
    img: kebab.url,
    name: "Royal Galouti Trio",
    story: "A 200-year-old recipe, slow-cooked over charcoal, dusted with edible gold.",
    pairing: "Pair with our Rose Kashmiri Kahwa",
  },
  {
    img: manchurian.url,
    name: "Dragon Manchurian Flambé",
    story: "Wok-tossed with 12-spice house sauce, finished tableside with a citrus flame.",
    pairing: "Pair with a lychee mocktail",
  },
  {
    img: cheeseBhel.url,
    name: "Castle Signature Bhel",
    story: "Layered with truffle cheese, pomegranate pearls and a whisper of black salt.",
    pairing: "Pair with jaljeera foam",
  },
];

function ChefPage() {
  const [active, setActive] = useState(0);
  return (
    <PageTransition>
      <section className="container mx-auto px-6 pt-32 pb-16">
        <div className="flex items-center gap-3 justify-center">
          <ChefHat className="h-6 w-6 text-gold" strokeWidth={1.3} />
          <span className="text-gold tracking-[0.4em] uppercase text-xs">Chef's table</span>
        </div>
        <h1 className="font-display text-6xl md:text-8xl text-ivory text-center mt-6 leading-[0.95]">
          Handpicked
          <br /> <span className="text-gold italic">obsessions.</span>
        </h1>
        <p className="text-ivory/60 text-center mt-6 max-w-xl mx-auto">
          Three plates our executive chef would send you if you asked him what to order tonight.
        </p>
      </section>

      <section className="container mx-auto px-6 pb-32">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-center">
          <div className="space-y-4">
            {picks.map((p, i) => (
              <button
                key={p.name}
                onClick={() => setActive(i)}
                className={`w-full text-left rounded-3xl p-6 transition border ${
                  active === i
                    ? "bg-onyx/70 border-gold/60 shadow-gold"
                    : "bg-onyx/30 border-gold/15 hover:border-gold/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-gold font-display text-3xl w-10">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl text-ivory">{p.name}</h3>
                    <p className="text-ivory/50 text-sm mt-1">{p.pairing}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-4xl overflow-hidden shadow-luxe">
              <img
                src={picks[active].img}
                alt={picks[active].name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-1 text-gold mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <h2 className="font-display text-4xl text-ivory">{picks[active].name}</h2>
                <p className="text-ivory/75 mt-3 max-w-md">{picks[active].story}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
