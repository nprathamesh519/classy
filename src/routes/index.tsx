import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronRight } from "lucide-react";
import heroImg from "@/assets/hero-interior.jpg";
import heroVideo from "@/assets/hero-video.mp4.asset.json";
import signatureImg from "@/assets/signature-dish.jpg";
import storefront from "@/assets/storefront.asset.json";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";
import { MenuShowcase } from "@/components/MenuShowcase";
import { ServicesShowcase3D } from "@/components/ServicesShowcase3D";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Classy Castle — Every Visit Begins a Beautiful Memory" },
      {
        name: "description",
        content:
          "Step into Classy Castle: a cinematic pure veg restaurant, café and celebration destination. Reserve your table today.",
      },
      { property: "og:title", content: "Classy Castle — Every Visit Begins a Beautiful Memory" },
      {
        property: "og:description",
        content: "A luxury pure-veg dining, café and party destination. Reserve today.",
      },
    ],
  }),
  component: HomePage,
});

const todayHighlights = [
  { emoji: "🎉", text: "Birthday hall available tonight" },
  { emoji: "🍕", text: "Chef's signature wood-fired pizza" },
  { emoji: "☕", text: "Today's brew — Kashmiri saffron latte" },
  { emoji: "🎂", text: "Celebration package · 20% off" },
  { emoji: "🌿", text: "Fresh seasonal thali" },
  { emoji: "🔥", text: "Trending — Cheese burst manchurian" },
];

function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <PageTransition>
      <main className="relative overflow-hidden pb-32">
        {/* HERO */}
        <section ref={heroRef} className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
          <motion.div style={{ scale, y }} className="absolute inset-0">
            <video
              src={"/video/WhatsApp Video 2026-07-18 at 12.08.59 AM.mp4"}
              poster={heroImg}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover filter brightness-[1.08] contrast-[1.12] saturate-[1.2] translate-z-0"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/85" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.6)_100%)]" />
          </motion.div>
          <ParticleField count={50} />

          <motion.div
            style={{ opacity }}
            className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="eyebrow mb-6"
            >
              ✦ Since forever · Pure Veg · Fine Dining ✦
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.2, 0.9, 0.2, 1] }}
              className="font-display text-6xl md:text-8xl lg:text-[9rem] leading-[0.95] max-w-6xl text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
            >
              Every visit begins a
              <span className="block italic text-gold-shine mt-2">beautiful memory</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-8 max-w-xl text-white/80 text-base md:text-lg drop-shadow"
            >
              Classy Castle Restaurant & Café — a cinematic sanctuary for dinner, coffee and
              celebrations.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Link to="/order" className="btn-gold">
                Order Food Online <ChevronRight className="h-4 w-4" />
              </Link>
              <Link to="/reserve" className="btn-ghost-gold">
                Reserve Table
              </Link>
              <Link to="/menu" className="btn-ghost-gold">
                Explore Menu
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="mt-12 md:mt-16 text-xs tracking-[0.4em] text-white/70 uppercase flex flex-col items-center gap-3"
            >
              <span className="h-8 w-[1px] bg-gold/50 animate-pulse" />
              Scroll to enter
            </motion.div>
          </motion.div>
        </section>

        {/* TODAY STRIP */}
        <section className="relative border-y border-gold/20 bg-onyx/60 py-6 overflow-hidden">
          <div
            className="flex gap-12 animate-[spin-slow_60s_linear_infinite] whitespace-nowrap will-change-transform"
            style={{ animation: "none" }}
          >
            <div className="flex gap-16 whitespace-nowrap animate-marquee">
              {[...todayHighlights, ...todayHighlights].map((h, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 text-sm tracking-widest uppercase text-ivory/70"
                >
                  <span className="text-xl">{h.emoji}</span>
                  <span>{h.text}</span>
                  <span className="text-gold ml-8">✦</span>
                </div>
              ))}
            </div>
          </div>
          <style>{`
            @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
            .animate-marquee { animation: marquee 40s linear infinite; }
          `}</style>
        </section>

        {/* THE MENU SHOWCASE STORYTELLING SECTION */}
        <MenuShowcase />

        {/* 3D SERVICES SHOWCASE */}
        <ServicesShowcase3D />

        {/* GALLERY TEASE */}
        <section className="relative mx-auto max-w-7xl px-6 py-24">
          <SectionHeading eyebrow="Inside the Castle" title="Moments from our tables" />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "/video/unnamed (12).webp",
              "/video/unnamed (14).webp",
              "/video/unnamed (19).webp",
              "/video/unnamed (20).webp",
            ].map((url, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl glass-panel"
              >
                <img
                  src={url}
                  alt="Classy Castle moment"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/20 to-transparent opacity-70 group-hover:opacity-30 transition-opacity" />
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/gallery" className="btn-ghost-gold">
              Enter the gallery
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="relative mx-auto max-w-5xl px-6 py-32 text-center">
          <div className="glass-panel rounded-[2.5rem] p-12 md:p-20 relative overflow-hidden">
            <ParticleField count={25} />
            <div className="eyebrow mb-6">Reserve Your Evening</div>
            <h2 className="font-display text-5xl md:text-7xl leading-tight">
              Your table is <span className="italic text-gold-shine">waiting</span>.
            </h2>
            <p className="mt-6 text-ivory/60 max-w-lg mx-auto">
              Choose your seat, tell us the occasion, and let us craft the rest.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link to="/reserve" className="btn-gold">
                Book a Table
              </Link>
              <Link to="/contact" className="btn-ghost-gold">
                Visit us
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
}
