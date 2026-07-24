import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import storefront from "@/assets/storefront.asset.json";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import heroImg from "@/assets/hero-interior.jpg";
import coffeeImg from "@/assets/coffee.jpg";
import signatureImg from "@/assets/signature-dish.jpg";
import eventsImg from "@/assets/events.jpg";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Moments at Classy Castle" },
      {
        name: "description",
        content: "A rotating cube of the castle's finest moments — food, ambience, celebrations.",
      },
      { property: "og:title", content: "Gallery — Classy Castle" },
      { property: "og:description", content: "Enter our cinematic photo cube." },
    ],
  }),
  component: GalleryPage,
});

const faces = [
  { img: heroImg, label: "The Dining Hall" },
  { img: signatureImg, label: "Signature Pizza" },
  { img: coffeeImg, label: "Saffron Latte" },
  { img: eventsImg, label: "Celebrations" },
  { img: kebab.url, label: "Hara Bhara" },
  { img: manchurian.url, label: "Cheese Manchurian" },
];

const grid = [
  storefront.url,
  heroImg,
  kebab.url,
  manchurian.url,
  cheeseBhel.url,
  signatureImg,
  coffeeImg,
  eventsImg,
];

function GalleryPage() {
  const [rotY, setRotY] = useState(0);
  const [rotX, setRotX] = useState(-15);
  const [dragging, setDragging] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    if (dragging) return;
    const id = setInterval(() => setRotY((r) => r + 0.35), 40);
    return () => clearInterval(id);
  }, [dragging]);

  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    const startX = e.clientX;
    const startY = e.clientY;
    const startRotY = rotY;
    const startRotX = rotX;
    const onMove = (ev: PointerEvent) => {
      setRotY(startRotY + (ev.clientX - startX) * 0.4);
      setRotX(Math.max(-60, Math.min(30, startRotX - (ev.clientY - startY) * 0.3)));
    };
    const onUp = () => {
      setDragging(false);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const size = 260;
  const half = size / 2;
  const transforms = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];

  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={30} />
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Interactive Cube"
            title="The Classy Castle Gallery"
            subtitle="Drag to rotate. Tap a face to zoom into the memory."
          />

          <div
            className="mt-16 flex justify-center touch-none select-none"
            style={{ perspective: "1400px" }}
            onPointerDown={onPointerDown}
          >
            <div
              className="relative"
              style={{
                width: size,
                height: size,
                transformStyle: "preserve-3d",
                transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                transition: dragging ? "none" : "transform 0.4s ease-out",
              }}
            >
              {faces.map((f, i) => (
                <button
                  key={i}
                  onClick={() => !dragging && setLightbox(f.img)}
                  className="absolute inset-0 overflow-hidden rounded-2xl border border-gold/30 shadow-[0_0_60px_-10px_var(--gold)]"
                  style={{ transform: transforms[i], backfaceVisibility: "hidden" }}
                >
                  <img
                    src={f.img}
                    alt={f.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-left">
                    <div className="text-[9px] tracking-[0.3em] uppercase text-gold/80">
                      Face 0{i + 1}
                    </div>
                    <div className="font-display text-lg text-ivory">{f.label}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center text-[10px] tracking-[0.4em] uppercase text-ivory/40">
            Drag the cube · Tap to zoom
          </div>

          {/* Masonry */}
          <div className="mt-24">
            <SectionHeading eyebrow="Full Album" title="Every corner, every plate" />
            <div className="mt-14 columns-2 md:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
              {grid.map((src, i) => (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setLightbox(src)}
                  className="group mb-4 block w-full overflow-hidden rounded-2xl glass-panel break-inside-avoid"
                >
                  <img
                    src={src}
                    alt={`Classy Castle ${i + 1}`}
                    className="w-full transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {lightbox && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] flex items-center justify-center bg-onyx/95 p-4 backdrop-blur-xl"
              onClick={() => setLightbox(null)}
            >
              <motion.img
                initial={{ scale: 0.85, filter: "blur(20px)" }}
                animate={{ scale: 1, filter: "blur(0px)" }}
                exit={{ scale: 0.9, opacity: 0 }}
                src={lightbox}
                alt="Fullscreen"
                className="max-h-[85vh] max-w-[92vw] rounded-2xl shadow-[0_40px_100px_-20px_var(--gold)]"
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute right-6 top-6 rounded-full glass-panel p-3 text-ivory hover:text-gold"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </PageTransition>
  );
}
