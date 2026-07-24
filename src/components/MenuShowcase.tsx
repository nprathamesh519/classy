import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import signatureImg from "@/assets/signature-dish.jpg";

const menuItems = [
  {
    id: "act-01",
    title: "Cheese Volcano Pizza",
    category: "Signature Dish",
    desc: "San Marzano tomatoes, three-cheese lava, cold-pressed basil oil.",
    img: signatureImg,
  },
  {
    id: "act-02",
    title: "Awadhi Paneer Tikka",
    category: "Clay Oven",
    desc: "Overnight marinated paneer smoked with clove and cardamom.",
    img: "/video/unnamed (12).webp",
  },
  {
    id: "act-03",
    title: "Royal Kebab Platter",
    category: "Appetizers",
    desc: "An assortment of our finest vegetarian kebabs with mint chutney.",
    img: "/video/unnamed (19).webp",
  },
  {
    id: "act-04",
    title: "Kashmiri Saffron Latte",
    category: "Artisan Brew",
    desc: "Single-origin beans infused with pure Kashmiri saffron.",
    img: "/video/unnamed (20).webp",
  },
  {
    id: "act-05",
    title: "Gourmet Cheese Bhel",
    category: "Modern Chaat",
    desc: "A contemporary twist on classic street food with molten cheese.",
    img: "/video/unnamed (33).webp",
  },
];

export function MenuShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto rotate
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % menuItems.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % menuItems.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + menuItems.length) % menuItems.length);
  }, []);

  const handleDragEnd = (e: any, { offset, velocity }: any) => {
    const swipe = offset.x;
    if (swipe < -50) {
      handleNext();
    } else if (swipe > 50) {
      handlePrev();
    }
  };

  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const isMobile = windowWidth < 768;

  return (
    <section className="relative w-full overflow-hidden bg-[#0d0b0a] py-20 md:py-32">
      {/* CINEMATIC BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 h-[80vh] w-[80vw] max-w-[1000px] rounded-full bg-gold/10 blur-[140px] opacity-40 mix-blend-screen transition-all duration-1000" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[70vh] w-[70vw] rounded-full bg-orange-500/5 blur-[120px] opacity-30 mix-blend-screen transition-all duration-1000" />

        {/* Floating dust particles */}
        <div className="absolute inset-0 grain opacity-20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.8)_100%)]" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12 px-4"
        >
          <div className="eyebrow mb-4 text-gold/80">✦ The Collection ✦</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            Taste the <span className="italic text-gold-shine">Signature</span> Collection
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-white/70 text-sm md:text-base leading-relaxed">
            Explore our most loved creations, handcrafted with premium ingredients and served with
            exceptional hospitality.
          </p>
        </motion.div>

        {/* CAROUSEL */}
        <div
          className="relative h-[450px] md:h-[550px] w-full flex items-center justify-center shrink-0"
          style={{ perspective: "1200px" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {menuItems.map((item, index) => {
            const offset = (index - activeIndex + menuItems.length) % menuItems.length;
            // Map offset to position: 0 is center, 1 is right, length-1 is left
            let position = offset;
            if (offset > menuItems.length / 2) {
              position = offset - menuItems.length;
            }

            const isActive = position === 0;
            const isLeft = position < 0;
            const isRight = position > 0;

            // Calculate styles based on position
            const x = position * (isMobile ? 120 : 180); // Distance between cards
            const z = Math.abs(position) * -150; // Depth
            const rotateY = position * (isMobile ? -15 : -20); // Angle
            const scale = isActive ? 1.1 : 0.85;
            const opacity =
              Math.abs(position) > 2 ? 0 : 1 - Math.abs(position) * (isMobile ? 0.4 : 0.3);
            const zIndex = menuItems.length - Math.abs(position);

            return (
              <motion.div
                key={item.id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                onClick={() => {
                  if (!isActive) setActiveIndex(index);
                }}
                animate={{
                  x,
                  z,
                  rotateY,
                  scale,
                  opacity,
                  zIndex,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 25,
                  mass: 1.2,
                }}
                className={`absolute w-[240px] sm:w-[280px] md:w-[360px] h-[360px] md:h-[480px] origin-center cursor-grab active:cursor-grabbing rounded-[32px] overflow-hidden ${isActive ? "shadow-[0_20px_50px_-15px_rgba(200,155,60,0.3)]" : "shadow-2xl"}`}
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Image */}
                <div className="absolute inset-0 bg-onyx">
                  <motion.img
                    src={item.img}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-[2s] ease-out"
                    animate={{ scale: isActive && isHovered ? 1.05 : 1 }}
                  />
                </div>

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/95 transition-opacity duration-700" />
                {!isActive && (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-all duration-700" />
                )}

                {/* Border Glow for Active Card */}
                {isActive && (
                  <div className="absolute inset-0 rounded-[32px] border border-gold/40 shadow-[inset_0_0_20px_rgba(200,155,60,0.2)] pointer-events-none" />
                )}

                {/* Content */}
                <motion.div
                  className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end"
                  animate={{ opacity: isActive ? 1 : 0.4, y: isActive ? 0 : 10 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="mb-2 md:mb-3 text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-gold">
                    {item.id.replace("-", " ")}
                  </div>
                  <h3 className="font-display text-xl md:text-3xl text-white mb-2 drop-shadow-md">
                    {item.title}
                  </h3>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-out ${isActive ? "max-h-24 opacity-100" : "max-h-0 opacity-0"}`}
                  >
                    <p className="text-xs md:text-sm text-white/90 leading-relaxed mb-4 md:mb-6 drop-shadow">
                      {item.desc}
                    </p>
                  </div>

                  {/* Glass Action Strip */}
                  <div
                    className={`w-full h-[1px] bg-gold/30 mb-4 transition-all duration-500 ${isActive ? "opacity-100" : "opacity-0"}`}
                  />

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] md:text-xs uppercase tracking-widest text-white/80 font-medium">
                      {item.category}
                    </span>

                    {isActive && (
                      <motion.button
                        whileHover={{ scale: 1.05, x: 5 }}
                        className="flex items-center gap-1 md:gap-2 text-[10px] md:text-xs uppercase tracking-widest text-gold font-semibold"
                      >
                        Explore <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
                      </motion.button>
                    )}
                  </div>
                </motion.div>

                {/* Glass reflection sweep */}
                {isActive && isHovered && (
                  <motion.div
                    initial={{ x: "-150%", skewX: -20 }}
                    animate={{ x: "150%" }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* NAVIGATION CONTROLS */}
        <div className="flex items-center justify-center gap-4 md:gap-6 mt-8 relative z-20">
          <button
            onClick={handlePrev}
            className="h-12 w-12 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {menuItems.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-1.5 rounded-full transition-all duration-500 ${activeIndex === idx ? "w-8 bg-gold" : "w-2 bg-gold/20 hover:bg-gold/50"}`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="h-12 w-12 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
