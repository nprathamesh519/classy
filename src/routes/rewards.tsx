import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import { useState, useRef } from "react";
import confetti from "canvas-confetti";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { title: "Rewards — Spin, Scratch, Savour" },
      { name: "description", content: "Play, win and unlock delicious perks at Classy Castle." },
      { property: "og:title", content: "Rewards — Classy Castle" },
      { property: "og:description", content: "Play, win and unlock delicious perks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RewardsPage,
});

const prizes = [
  "10% off tonight",
  "Complimentary dessert",
  "Free Kahwa",
  "Chef's amuse-bouche",
  "20% off tonight",
  "Free house mocktail",
  "Priority seating",
  "Complimentary bhel",
];

function RewardsPage() {
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [prize, setPrize] = useState<string | null>(null);
  const [scratched, setScratched] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setPrize(null);
    const idx = Math.floor(Math.random() * prizes.length);
    const target = 360 * 6 + (360 - idx * (360 / prizes.length)) - 360 / prizes.length / 2;
    setAngle((a) => a + target);
    setTimeout(() => {
      setSpinning(false);
      setPrize(prizes[idx]);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#d4af37", "#f5e6c8", "#a8842c"],
      });
    }, 4200);
  };

  const initScratch = (c: HTMLCanvasElement | null) => {
    canvasRef.current = c;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, "#a8842c");
    grad.addColorStop(1, "#d4af37");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.font = "18px Inter";
    ctx.fillStyle = "#0a0a0a";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH TO REVEAL", c.width / 2, c.height / 2);
  };

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const rect = c.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * c.width;
    const y = ((e.clientY - rect.top) / rect.height) * c.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.fill();
    if (!scratched) {
      setScratched(true);
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
    }
  };

  return (
    <PageTransition>
      <section className="container mx-auto px-6 pt-32 pb-16 text-center">
        <Gift className="h-8 w-8 text-gold mx-auto" strokeWidth={1.3} />
        <p className="text-gold tracking-[0.4em] uppercase text-xs mt-4">Castle rewards</p>
        <h1 className="font-display text-6xl md:text-8xl text-ivory mt-6 leading-none">
          Play. <span className="italic text-gold">Win.</span> Savour.
        </h1>
      </section>

      <section className="container mx-auto px-6 pb-32 grid lg:grid-cols-2 gap-10">
        <div className="glass-panel rounded-4xl p-10 flex flex-col items-center">
          <h2 className="font-display text-3xl text-ivory mb-2">The Golden Wheel</h2>
          <p className="text-ivory/60 text-sm mb-6">One spin per visit</p>
          <div className="relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
              <div className="h-0 w-0 border-x-[12px] border-x-transparent border-t-[24px] border-t-gold drop-shadow-[0_0_12px_var(--gold)]" />
            </div>
            <motion.div
              animate={{ rotate: angle }}
              transition={{ duration: 4, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-72 w-72 rounded-full border-4 border-gold shadow-gold overflow-hidden"
              style={{
                background: `conic-gradient(${prizes
                  .map(
                    (_, i) =>
                      `${i % 2 === 0 ? "#1a1a1a" : "#2a2010"} ${(i * 360) / prizes.length}deg ${
                        ((i + 1) * 360) / prizes.length
                      }deg`,
                  )
                  .join(",")})`,
              }}
            >
              {prizes.map((p, i) => (
                <div
                  key={i}
                  className="absolute inset-0 flex items-start justify-center pt-4 text-[10px] text-ivory/90 tracking-widest uppercase"
                  style={{
                    transform: `rotate(${(i * 360) / prizes.length + 360 / prizes.length / 2}deg)`,
                  }}
                >
                  <span style={{ maxWidth: 100 }} className="text-center leading-tight">
                    {p}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
          <button
            onClick={spin}
            disabled={spinning}
            className="mt-8 rounded-full bg-gradient-to-br from-gold-soft via-gold to-gold-deep px-10 py-4 text-onyx font-medium tracking-widest text-sm shadow-gold disabled:opacity-50"
          >
            {spinning ? "SPINNING…" : "SPIN THE WHEEL"}
          </button>
          {prize && !spinning && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 font-display text-2xl text-gold text-center"
            >
              You won: {prize}!
            </motion.p>
          )}
        </div>

        <div className="glass-panel rounded-4xl p-10 flex flex-col items-center">
          <h2 className="font-display text-3xl text-ivory mb-2">Golden Scratch Card</h2>
          <p className="text-ivory/60 text-sm mb-6">Drag to reveal your surprise</p>
          <div className="relative h-72 w-full max-w-sm rounded-3xl overflow-hidden border-2 border-gold/60">
            <div className="absolute inset-0 bg-gradient-to-br from-onyx to-card flex flex-col items-center justify-center text-center p-6">
              <Sparkles className="h-8 w-8 text-gold mb-3" />
              <p className="font-display text-3xl text-gold">Complimentary</p>
              <p className="font-display text-4xl text-ivory">Dessert</p>
              <p className="text-ivory/50 text-xs mt-3 tracking-widest uppercase">
                Show at your table
              </p>
            </div>
            <canvas
              ref={initScratch}
              width={400}
              height={288}
              onPointerMove={(e) => e.buttons === 1 && scratch(e)}
              onPointerDown={scratch}
              className="absolute inset-0 h-full w-full cursor-grab touch-none"
            />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
