import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Leaf, Gift, Flame, Heart, ArrowRight } from "lucide-react";
import signatureImg from "@/assets/signature-dish.jpg";

interface HoverCardProps {
  children: ReactNode;
  delay?: number;
}

function ExperienceCard({ children, delay = 0 }: HoverCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // Spring physics for smooth 3D tilt
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  // Spotlight effect coordinates
  const spotlightX = useTransform(mx, [-0.5, 0.5], ["0%", "100%"]);
  const spotlightY = useTransform(my, [-0.5, 0.5], ["0%", "100%"]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      className="group relative h-full w-full will-change-transform"
      whileHover={{ scale: 1.04, y: -10 }}
    >
      {/* Outer shadow deepens on hover */}
      <div className="absolute -inset-4 rounded-[36px] bg-gold/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[32px] border border-gold/20 bg-ivory/5 backdrop-blur-md p-8 shadow-[0_10px_40px_-20px_rgba(58,42,28,0.15)] transition-all duration-700 group-hover:border-gold/40 group-hover:shadow-[0_20px_60px_-15px_rgba(58,42,28,0.25)] group-hover:bg-ivory/10 z-10">
        {/* Dynamic sweeping reflection */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(600px circle at ${spotlightX} ${spotlightY}, rgba(255,255,255,0.15), transparent 40%)`,
            mixBlendMode: "overlay",
          }}
        />

        {children}
      </div>
    </motion.div>
  );
}

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax background
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden bg-onyx py-32 md:py-48">
      {/* DYNAMIC BACKGROUND */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 h-[80vh] w-[80vw] max-w-[800px] rounded-full bg-gold/5 blur-[120px] opacity-60" />
        <div className="absolute bottom-0 left-0 h-[60vh] w-[60vw] max-w-[600px] rounded-full bg-ivory/10 blur-[100px] opacity-40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,155,60,0.05)_0%,transparent_60%)]" />

        {/* Particles overlay using grain class */}
        <div className="absolute inset-0 grain opacity-40" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* SECTION HEADER */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-6 flex items-center justify-center gap-3 text-xs tracking-[0.4em] uppercase text-gold"
          >
            <span>✦</span>
            <span>The Classy Castle Experience</span>
            <span>✦</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="font-display text-5xl md:text-7xl leading-[1.1] text-ivory"
          >
            Every Visit Creates a{" "}
            <span className="inline-block italic text-gold-shine">Memory</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 text-lg text-ivory/70 leading-relaxed max-w-2xl mx-auto"
          >
            From joyful family dinners to unforgettable celebrations, every moment at Classy Castle
            is crafted with authentic flavors, heartfelt hospitality, and memories you'll treasure
            long after your meal.
          </motion.p>
        </div>

        {/* CONNECTING LINE ANIMATION */}
        <motion.div
          initial={{ scaleY: 0, opacity: 0 }}
          whileInView={{ scaleY: 1, opacity: 0.3 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="mx-auto my-16 h-24 w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent origin-top"
        />

        {/* EXPERIENCE CARDS GRID */}
        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {/* 1. Authentic Pure Veg */}
          <ExperienceCard delay={0.2}>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10 h-full text-center md:text-left">
              <div className="relative shrink-0 overflow-hidden rounded-full h-24 w-24 border border-gold/30 shadow-[0_0_20px_rgba(200,155,60,0.1)] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-6">
                <img
                  src={signatureImg}
                  alt="Authentic Pure Veg"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-green-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
              </div>
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="font-display text-2xl text-ivory transition-colors duration-500 group-hover:text-gold flex items-center justify-center md:justify-start gap-2">
                    Authentic Pure Veg{" "}
                    <Leaf className="h-5 w-5 text-green-500/70 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-0" />
                  </h3>
                  <p className="mt-3 text-ivory/70 leading-relaxed text-sm">
                    Fresh ingredients, traditional recipes, and handcrafted flavors prepared with
                    passion every single day.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-center md:justify-start gap-2 text-xs font-semibold tracking-widest uppercase text-gold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  Discover More <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </ExperienceCard>

          {/* 2. Celebrate Every Moment */}
          <ExperienceCard delay={0.4}>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10 h-full text-center md:text-left">
              <div className="relative shrink-0 overflow-hidden rounded-full h-24 w-24 border border-gold/30 shadow-[0_0_20px_rgba(200,155,60,0.1)] transition-transform duration-700 group-hover:scale-110 -rotate-3 group-hover:rotate-0">
                <img
                  src="/video/WhatsApp Image 2026-07-18 at 12.36.49 AM (1).jpeg"
                  alt="Celebrations"
                  className="h-full w-full object-cover"
                />

                {/* Floating balloons/confetti effect on hover */}
                <div className="absolute top-[110%] left-1/2 -translate-x-1/2 text-2xl opacity-0 group-hover:opacity-100 group-hover:-translate-y-20 transition-all duration-1000">
                  🎉
                </div>
              </div>
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="font-display text-2xl text-ivory transition-colors duration-500 group-hover:text-gold flex items-center justify-center md:justify-start gap-2">
                    Celebrate Every Moment{" "}
                    <Gift className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-0" />
                  </h3>
                  <p className="mt-3 text-ivory/70 leading-relaxed text-sm">
                    Birthdays, anniversaries, family gatherings, and corporate events become
                    unforgettable celebrations in elegant surroundings.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    to="/reserve"
                    className="inline-flex items-center gap-2 text-[10px] md:text-xs font-semibold tracking-widest uppercase text-ivory bg-gold/10 hover:bg-gold hover:text-onyx border border-gold/30 rounded-full px-4 py-2 transition-all duration-500 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0"
                  >
                    Book Your Celebration <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </ExperienceCard>

          {/* 3. Live Kitchen Experience */}
          <ExperienceCard delay={0.6}>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10 h-full text-center md:text-left">
              <div className="relative shrink-0 overflow-hidden rounded-full h-24 w-24 border border-gold/30 shadow-[0_0_20px_rgba(200,155,60,0.1)] transition-transform duration-700 group-hover:scale-110">
                <video
                  src="/video/WhatsApp Video 2026-07-18 at 12.36.47 AM.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
                {/* Steam effect */}
                <span
                  className="pointer-events-none absolute left-1/2 bottom-0 h-16 w-16 -translate-x-1/2 rounded-full bg-white/40 blur-xl opacity-0 group-hover:opacity-100"
                  style={{ animation: "steam 3s ease-in-out infinite" }}
                />
              </div>
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="font-display text-2xl text-ivory transition-colors duration-500 group-hover:text-gold flex items-center justify-center md:justify-start gap-2">
                    Live Kitchen Experience{" "}
                    <Flame className="h-5 w-5 text-orange-400 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-0 group-hover:animate-pulse" />
                  </h3>
                  <p className="mt-3 text-ivory/70 leading-relaxed text-sm">
                    Watch our chefs prepare every dish with precision, passion, and authentic
                    flavors right before your eyes.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-center md:justify-start gap-2 text-xs font-semibold tracking-widest uppercase text-gold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  Discover More <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </ExperienceCard>

          {/* 4. Hospitality From the Heart */}
          <ExperienceCard delay={0.8}>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10 h-full text-center md:text-left">
              <div className="relative shrink-0 overflow-hidden rounded-full h-24 w-24 border border-gold/30 shadow-[0_0_20px_rgba(200,155,60,0.1)] transition-transform duration-700 group-hover:scale-110">
                <video
                  src="/video/WhatsApp Video 2026-07-18 at 12.36.48 AM.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col h-full justify-between">
                <div>
                  <h3 className="font-display text-2xl text-ivory transition-colors duration-500 group-hover:text-gold flex items-center justify-center md:justify-start gap-2">
                    Hospitality From the Heart{" "}
                    <Heart className="h-5 w-5 text-red-400 opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-0 group-hover:scale-110" />
                  </h3>
                  <p className="mt-3 text-ivory/70 leading-relaxed text-sm">
                    Every guest is welcomed with warmth, attentive service, and genuine hospitality
                    that feels like home.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-center md:justify-start gap-2 text-xs font-semibold tracking-widest uppercase text-gold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  Discover More <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          </ExperienceCard>
        </div>

        {/* FINAL CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-32 relative overflow-hidden rounded-[40px] border border-gold/20 bg-ivory/5 p-12 md:p-20 text-center glass-panel shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-gold/10 to-transparent pointer-events-none" />

          <h2 className="font-display text-4xl md:text-6xl text-ivory relative z-10">
            Ready to Create Your Own{" "}
            <span className="inline-block italic text-gold-shine">Memory?</span>
          </h2>

          <p className="mt-6 text-lg text-ivory/70 max-w-2xl mx-auto relative z-10">
            Reserve your table today and experience authentic flavors, elegant celebrations, and
            hospitality that keeps guests coming back.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 relative z-10">
            <Link
              to="/reserve"
              className="btn-gold group relative overflow-hidden animate-[pulse-glow_4s_ease-in-out_infinite]"
            >
              <span className="relative z-10">Reserve Your Table</span>
            </Link>
            <Link to="/menu" className="btn-ghost-gold">
              Explore Our Menu
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
