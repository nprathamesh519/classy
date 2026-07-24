import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ParticleField } from "./ParticleField";

const STORAGE_KEY = "cc_opening_seen";

export function OpeningSequence() {
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem(STORAGE_KEY);
    if (seen) return;
    setVisible(true);
    const timers = [
      setTimeout(() => setStage(1), 400),
      setTimeout(() => setStage(2), 1600),
      setTimeout(() => setStage(3), 2800),
      setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem(STORAGE_KEY, "1");
      }, 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] overflow-hidden bg-onyx"
        >
          <ParticleField count={60} />
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Doors */}
            <motion.div
              className="absolute top-0 left-0 h-full w-1/2 origin-left bg-gradient-to-r from-onyx via-onyx to-black"
              style={{ transformStyle: "preserve-3d" }}
              animate={stage >= 3 ? { rotateY: -95, opacity: 0 } : {}}
              transition={{ duration: 1.6, ease: [0.7, 0, 0.3, 1] }}
            >
              <div className="absolute right-0 top-1/2 h-24 w-[2px] -translate-y-1/2 bg-gold/40" />
            </motion.div>
            <motion.div
              className="absolute top-0 right-0 h-full w-1/2 origin-right bg-gradient-to-l from-onyx via-onyx to-black"
              style={{ transformStyle: "preserve-3d" }}
              animate={stage >= 3 ? { rotateY: 95, opacity: 0 } : {}}
              transition={{ duration: 1.6, ease: [0.7, 0, 0.3, 1] }}
            >
              <div className="absolute left-0 top-1/2 h-24 w-[2px] -translate-y-1/2 bg-gold/40" />
            </motion.div>

            {/* Logo */}
            <motion.div
              className="relative z-10 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: stage >= 1 && stage < 3 ? 1 : 0,
                scale: stage >= 1 ? 1 : 0.8,
              }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <div className="mx-auto mb-6 h-16 w-16 rounded-full border border-gold/60 animate-pulse-glow flex items-center justify-center">
                <span className="text-gold text-2xl font-display">C</span>
              </div>
              <div className="eyebrow text-gold/70 mb-3">Est. Since Forever</div>
              <div className="font-display text-5xl md:text-7xl text-gold-shine">Classy Castle</div>
              <div className="mt-2 text-xs tracking-[0.5em] text-ivory/50 uppercase">
                Restaurant & Café
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
