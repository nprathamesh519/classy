import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import storefront from "@/assets/storefront.asset.json";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story — Classy Castle" },
      {
        name: "description",
        content: "The Classy Castle legacy — a family, a kitchen, a promise kept for two decades.",
      },
      { property: "og:title", content: "Our Story — Classy Castle" },
      {
        property: "og:description",
        content: "A family, a kitchen, a promise kept for two decades.",
      },
      { property: "og:image", content: storefront.url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: storefront.url },
    ],
  }),
  component: AboutPage,
});

const timeline = [
  { y: "2004", t: "The first stove is lit", d: "A twelve-seat kitchen opens above a bookshop." },
  {
    y: "2009",
    t: "The Castle name is born",
    d: "Guests start calling it 'the little castle'. It sticks.",
  },
  { y: "2014", t: "The Royal Hall opens", d: "300-seat grand hall for weddings and galas." },
  { y: "2019", t: "Chef's Table launches", d: "10 seats. 90-day waitlist." },
  { y: "2024", t: "20 years, still hand-rolling", d: "Every paratha, every pastry, by hand." },
];

function AboutPage() {
  return (
    <PageTransition>
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <motion.img
          src={storefront.url}
          alt="Classy Castle storefront"
          className="absolute inset-0 h-full w-full object-cover"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/70 to-onyx/30" />
        <div className="relative z-10 container mx-auto px-6 pb-20">
          <p className="text-gold tracking-[0.4em] uppercase text-xs">Our story</p>
          <h1 className="font-display text-6xl md:text-8xl text-ivory mt-4 leading-none max-w-3xl">
            Two decades of <br /> <span className="italic text-gold">quiet obsession.</span>
          </h1>
        </div>
      </section>

      <section className="container mx-auto px-6 py-24 max-w-3xl">
        <p className="font-display text-3xl text-ivory leading-relaxed">
          Classy Castle began as a twelve-seat kitchen with a single promise —{" "}
          <span className="text-gold italic">
            every plate would leave the kitchen the way we'd serve our own family.
          </span>{" "}
          Twenty years later, the promise is louder than any award we've collected.
        </p>
      </section>

      <section className="container mx-auto px-6 pb-32">
        <SectionHeading eyebrow="The timeline" title="Milestones, tasted" />
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent" />
          {timeline.map((m, i) => (
            <motion.div
              key={m.y}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative pl-16 pb-12 last:pb-0"
            >
              <div className="absolute left-4 top-2 h-4 w-4 rounded-full bg-gold shadow-[0_0_20px_var(--gold)]" />
              <div className="text-gold font-display text-3xl">{m.y}</div>
              <div className="font-display text-2xl text-ivory mt-1">{m.t}</div>
              <p className="text-ivory/60 mt-2">{m.d}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
