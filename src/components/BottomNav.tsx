import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  Home,
  UtensilsCrossed,
  Images,
  Sparkles,
  MapPin,
  Calendar,
  MoreHorizontal,
  Coffee,
  PartyPopper,
  ChefHat,
  Star,
  Info,
  Camera,
  Gift,
  History,
  Bot,
  X,
  ShoppingBag,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const primary = [
  { to: "/", label: "Home", icon: Home },
  { to: "/order", label: "Order", icon: ShoppingBag },
  { to: "/menu", label: "Menu", icon: UtensilsCrossed },
  { to: "/experience", label: "Explore", icon: Sparkles },
  { to: "/reserve", label: "Reserve", icon: Calendar },
  { to: "/contact", label: "Visit", icon: MapPin },
] as const;

const more = [
  { to: "/cafe", label: "Café", icon: Coffee, desc: "Slow mornings, house roasts" },
  { to: "/events", label: "Events", icon: PartyPopper, desc: "Private dining & celebrations" },
  { to: "/chef", label: "Chef's Picks", icon: ChefHat, desc: "Signature recommendations" },
  { to: "/reviews", label: "Reviews", icon: Star, desc: "What our guests say" },
  { to: "/about", label: "Our Story", icon: Info, desc: "The Classy Castle legacy" },
  { to: "/moments", label: "Moments", icon: Camera, desc: "Guest memory wall" },
  { to: "/rewards", label: "Rewards", icon: Gift, desc: "Spin, scratch, savour" },
  { to: "/timeline", label: "My Journey", icon: History, desc: "Your visit timeline" },
  { to: "/concierge", label: "AI Concierge", icon: Bot, desc: "Dining assistant" },
] as const;

export function BottomNav() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-onyx/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: "spring", damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[min(92vw,720px)] glass-panel rounded-3xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-2xl text-gold">Explore more</h3>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full p-2 text-ivory/60 hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {more.map((m) => (
                  <Link
                    key={m.to}
                    to={m.to}
                    onClick={() => setOpen(false)}
                    className="group rounded-2xl border border-gold/20 bg-onyx/40 p-4 hover:border-gold/60 hover:bg-onyx/70 transition"
                  >
                    <m.icon className="h-5 w-5 text-gold mb-2" strokeWidth={1.5} />
                    <div className="text-ivory font-medium">{m.label}</div>
                    <div className="text-[11px] text-ivory/50 mt-1">{m.desc}</div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <nav className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 px-3">
        <div className="glass-panel rounded-full px-2 py-2 flex items-center gap-1">
          {primary.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true }}
              activeProps={{
                className:
                  "relative rounded-full px-3 py-2 text-onyx bg-gradient-to-br from-gold-soft via-gold to-gold-deep shadow-[0_10px_30px_-8px_var(--gold)]",
              }}
              inactiveProps={{
                className:
                  "relative rounded-full px-3 py-2 text-ivory/70 transition-colors hover:text-gold",
              }}
            >
              <span className="relative flex items-center gap-2">
                <Icon className="h-4 w-4" strokeWidth={1.5} />
                <span className="hidden sm:inline text-[10px] tracking-[0.28em] uppercase font-medium">
                  {label}
                </span>
              </span>
            </Link>
          ))}
          <button
            suppressHydrationWarning
            onClick={() => setOpen((v) => !v)}
            className="rounded-full px-3 py-2 text-ivory/70 hover:text-gold transition-colors"
            aria-label="More"
          >
            <span className="relative flex items-center gap-2">
              <MoreHorizontal className="h-4 w-4" strokeWidth={1.5} />
              <span className="hidden sm:inline text-[10px] tracking-[0.28em] uppercase font-medium">
                More
              </span>
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
