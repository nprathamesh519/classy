import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Guest Reviews — Classy Castle" },
      {
        name: "description",
        content: "Real voices from our guests. Five-star moments, remembered.",
      },
      { property: "og:title", content: "Guest Reviews — Classy Castle" },
      {
        property: "og:description",
        content: "Real voices from our guests. Five-star moments, remembered.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReviewsPage,
});

const reviews = [
  {
    name: "Ananya & Rohan",
    occasion: "Anniversary",
    text: "The staff hid rose petals under my dish. My wife cried. We'll come back every year.",
    rating: 5,
  },
  {
    name: "Kabir Malhotra",
    occasion: "Business dinner",
    text: "Impossible to impress my client — until the galouti arrived on a smoking dome. Instant deal.",
    rating: 5,
  },
  {
    name: "The Shah Family",
    occasion: "Birthday",
    text: "The Cheese Bhel is a religion. My 8-year-old ordered three. Service was warm as home.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    occasion: "First date",
    text: "I don't know how a restaurant can feel this romantic without trying. He proposed a month later.",
    rating: 5,
  },
  {
    name: "Vikram Sethi",
    occasion: "Friends' reunion",
    text: "Twelve of us, twelve dietary preferences, one perfect evening. Bravo.",
    rating: 5,
  },
];

const stats = [
  { v: "4.9", l: "Google rating" },
  { v: "12,400+", l: "Happy guests" },
  { v: "98%", l: "Would return" },
];

function ReviewsPage() {
  const [i, setI] = useState(0);
  const cur = reviews[i];
  return (
    <PageTransition>
      <section className="container mx-auto px-6 pt-32 pb-16 text-center">
        <p className="text-gold tracking-[0.4em] uppercase text-xs">Guest voices</p>
        <h1 className="font-display text-6xl md:text-8xl text-ivory mt-6 leading-none">
          Loved by the people <br /> we <span className="text-gold italic">love back.</span>
        </h1>
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-2xl mx-auto">
          {stats.map((s) => (
            <div key={s.l} className="glass-panel rounded-2xl p-4">
              <div className="font-display text-3xl text-gold">{s.v}</div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-ivory/60 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 pb-24">
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.5 }}
              className="glass-panel rounded-4xl p-12 relative overflow-hidden"
            >
              <Quote className="absolute -top-4 -left-4 h-40 w-40 text-gold/10" />
              <div className="flex items-center gap-1 text-gold mb-6">
                {Array.from({ length: cur.rating }).map((_, k) => (
                  <Star key={k} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="font-display text-3xl md:text-4xl text-ivory leading-snug">
                “{cur.text}”
              </p>
              <div className="mt-8 pt-6 border-t border-gold/20">
                <div className="text-gold font-medium">{cur.name}</div>
                <div className="text-ivory/50 text-xs tracking-[0.3em] uppercase">
                  {cur.occasion}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={() => setI((v) => (v - 1 + reviews.length) % reviews.length)}
              className="rounded-full glass-panel p-3 text-gold hover:bg-onyx/70"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              {reviews.map((_, k) => (
                <button
                  key={k}
                  onClick={() => setI(k)}
                  className={`h-1.5 rounded-full transition-all ${
                    k === i ? "w-8 bg-gold" : "w-2 bg-ivory/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setI((v) => (v + 1) % reviews.length)}
              className="rounded-full glass-panel p-3 text-gold hover:bg-onyx/70"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
