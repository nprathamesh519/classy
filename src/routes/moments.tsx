import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Camera, Heart } from "lucide-react";
import { useState } from "react";
import storefront from "@/assets/storefront.asset.json";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import events from "@/assets/events.jpg";
import coffee from "@/assets/coffee.jpg";
import signature from "@/assets/signature-dish.jpg";
import hero from "@/assets/hero-interior.jpg";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/moments")({
  head: () => ({
    meta: [
      { title: "Guest Moments — Classy Castle" },
      {
        name: "description",
        content: "The memory wall — snapshots and stories from evenings at Classy Castle.",
      },
      { property: "og:title", content: "Guest Moments — Classy Castle" },
      {
        property: "og:description",
        content: "Snapshots and stories from evenings at Classy Castle.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MomentsPage,
});

const wall = [
  { src: storefront.url, caption: "A first date, thirteen years ago." },
  { src: kebab.url, caption: "Grandma's 80th. She asked for seconds." },
  { src: events, caption: "Wedding lights — 2023." },
  { src: manchurian.url, caption: "Team night, promotion night." },
  { src: coffee, caption: "Sunday, coffee, silence." },
  { src: cheeseBhel.url, caption: "Kids' menu? They wanted this." },
  { src: signature, caption: "Anniversary #7." },
  { src: hero, caption: "The first evening we ever visited." },
];

function MomentsPage() {
  const [likes, setLikes] = useState<Record<number, boolean>>({});
  return (
    <PageTransition>
      <section className="container mx-auto px-6 pt-32 pb-12 text-center">
        <Camera className="h-8 w-8 text-gold mx-auto" strokeWidth={1.3} />
        <p className="text-gold tracking-[0.4em] uppercase text-xs mt-4">Memory wall</p>
        <h1 className="font-display text-6xl md:text-8xl text-ivory mt-6 leading-none">
          Your moments, <br /> <span className="italic text-gold">our story.</span>
        </h1>
        <p className="text-ivory/60 mt-6 max-w-xl mx-auto">
          Tap a photo to send it a little love. The most-loved memories light up the Castle entrance
          each night.
        </p>
      </section>

      <section className="container mx-auto px-6 pb-32">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
          {wall.map((w, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.06 }}
              className="mb-4 break-inside-avoid relative group cursor-pointer rounded-3xl overflow-hidden border border-gold/15"
              onClick={() => setLikes((p) => ({ ...p, [i]: !p[i] }))}
            >
              <img src={w.src} alt={w.caption} className="w-full h-auto block" />
              <figcaption className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/20 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-5">
                <p className="text-ivory font-display text-lg">{w.caption}</p>
              </figcaption>
              <motion.div
                animate={likes[i] ? { scale: [1, 1.4, 1] } : { scale: 1 }}
                className="absolute top-3 right-3 rounded-full glass-panel p-2"
              >
                <Heart
                  className={`h-4 w-4 transition ${
                    likes[i] ? "fill-gold text-gold" : "text-ivory/60"
                  }`}
                />
              </motion.div>
            </motion.figure>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
