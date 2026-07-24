import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, type ReactNode, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Sparkles, Utensils, Flame, Heart, ArrowRight } from "lucide-react";
import storefront from "@/assets/storefront.asset.json";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  floatDelay?: number;
}

function TiltCard({ children, className = "", floatDelay = 0 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 15 });
  const glowX = useTransform(mx, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(my, [-0.5, 0.5], ["20%", "80%"]);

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
      style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 7, delay: floatDelay, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.03, y: -10 }}
      className={`group relative ${className}`}
    >
      {/* Ambient glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-70"
        style={{
          background: `radial-gradient(circle at ${glowX.get()} ${glowY.get()}, var(--gold), transparent 60%)`,
        }}
      />
      {children}
      {/* Sweeping reflection */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]"
      >
        <div className="absolute -inset-y-8 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-all duration-1000 group-hover:left-full group-hover:opacity-100" />
      </div>
    </motion.div>
  );
}

const smallFeatures = [
  {
    icon: Utensils,
    emoji: "🌱",
    title: "Farm Fresh Excellence",
    desc: "Every ingredient is carefully selected to deliver authentic vegetarian flavors crafted with freshness, passion, and attention to detail.",
  },
  {
    icon: Flame,
    emoji: "🔥",
    title: "Watch Every Flavor Come Alive",
    desc: "Experience the excitement of our live kitchen as skilled chefs prepare fresh dishes before your eyes with precision and passion.",
  },
  {
    icon: Heart,
    emoji: "❤️",
    title: "Hospitality From the Heart",
    desc: "From the moment you arrive, our team welcomes you with genuine warmth, attentive service, and thoughtful care that feels like home.",
  },
];

function IconBadge({ Icon }: { Icon: typeof Utensils }) {
  return (
    <motion.div
      animate={{ rotate: [-2, 2, -2] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-gradient-to-br from-white/70 to-gold/10 text-gold shadow-[0_4px_20px_-8px_var(--gold)] group-hover:brightness-110"
    >
      <span className="absolute inset-0 rounded-full bg-gold/20 blur-md animate-pulse-glow" />
      <Icon className="relative h-6 w-6" strokeWidth={1.3} />
    </motion.div>
  );
}

export function FeatureGrid() {
  return (
    <div
      className="relative grid gap-6 md:grid-cols-3 md:grid-rows-3"
      style={{ perspective: "1200px" }}
    >
      {/* FEATURED CARD */}
      <TiltCard className="md:col-span-2 md:row-span-3">
        <div className="relative h-full min-h-[420px] overflow-hidden rounded-[2rem] border border-gold/40 bg-cream/60 shadow-[0_30px_60px_-30px_rgba(58,42,28,0.4)]">
          <motion.img
            src={"/video/WhatsApp Image 2026-07-18 at 12.36.49 AM (1).jpeg"}
            alt="Celebrations at Classy Castle"
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 1.2, ease: [0.2, 0.9, 0.2, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-onyx/90 via-onyx/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-onyx/60 via-transparent to-transparent" />

          <div className="relative flex h-full flex-col justify-end p-8 md:p-12">
            <span className="eyebrow mb-4 text-gold">
              <span className="mr-2">⭐</span> Featured Experience
            </span>
            <h3 className="font-display text-4xl md:text-6xl leading-[1.05] text-ivory">
              Celebrate Every <span className="italic text-gold-shine">Moment</span>
            </h3>
            <p className="mt-4 max-w-md text-ivory/80 leading-relaxed">
              From birthdays and anniversaries to family gatherings and corporate events, every
              celebration becomes a cherished memory.
            </p>
            <div className="mt-8">
              <Link to="/reserve" className="btn-gold group/btn inline-flex items-center gap-2">
                Book Your Celebration
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </TiltCard>

      {/* SMALL CARDS */}
      {smallFeatures.map((f, i) => (
        <TiltCard key={f.title} floatDelay={i * 0.6}>
          <div className="relative h-full min-h-[220px] overflow-hidden rounded-[2rem] border border-gold/40 bg-[#FFF9F2]/85 p-7 backdrop-blur-xl shadow-[0_20px_50px_-25px_rgba(58,42,28,0.3)]">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/60 via-transparent to-gold/5 pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-3">
                <IconBadge Icon={f.icon} />
                <span className="text-2xl">{f.emoji}</span>
              </div>
              <h3 className="font-display text-2xl leading-tight text-ivory">{f.title}</h3>
              <div className="mt-2 h-[2px] w-8 bg-gold transition-all duration-500 group-hover:w-24" />
              <p className="mt-3 text-sm text-ivory/70 leading-relaxed transition-colors group-hover:text-ivory/90">
                {f.desc}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-gold opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                Discover More <ArrowRight className="h-3 w-3" />
              </div>
            </div>
          </div>
        </TiltCard>
      ))}
    </div>
  );
}

export function FeatureBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-terracotta/10 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-olive/10 blur-3xl" />
      {/* Light rays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--gold)/8,transparent_60%)] opacity-40" />
      <Sparkles className="absolute top-20 right-20 h-8 w-8 text-gold/30 animate-pulse" />
    </div>
  );
}
