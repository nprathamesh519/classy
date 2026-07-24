import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import { Flame, Search, Utensils, Sparkles, Clock, Check } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";
import { FULL_MENU, MenuItem } from "@/data/fullMenu";
import signatureImg from "@/assets/signature-dish.jpg";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import coffeeImg from "@/assets/coffee.jpg";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Full Pure-Veg Menu — Classy Castle Restaurant & Café" },
      {
        name: "description",
        content:
          "Explore the complete Classy Castle menu — South Indian, Pav Bhaji, Punjabi Curries, Chinese, Thalis, Chaat, Pizzas, Mocktails, and Desserts. 100% Pure Veg.",
      },
      { property: "og:title", content: "Full Pure-Veg Menu — Classy Castle" },
      {
        property: "og:description",
        content: "Complete 250+ pure veg dishes menu across all categories.",
      },
    ],
  }),
  component: MenuPage,
});

const CATEGORIES = Object.keys(FULL_MENU);

const IMAGE_MAP: Record<string, string> = {
  "Snacks & Breakfast": cheeseBhel.url,
  "South Indian & Dosa": cheeseBhel.url,
  "Pav Bhaji & Sandwiches": kebab.url,
  "Pizza & Sizzlers": signatureImg,
  "Starters & Soups": manchurian.url,
  "Chinese & Noodles": manchurian.url,
  "Punjabi & Main Course": kebab.url,
  "Rice, Biryani & Breads": kebab.url,
  "Thali & Combos": signatureImg,
  "Chaat, Coffee & Beverages": coffeeImg,
  "Mocktails, Juices & Desserts": coffeeImg,
};

function MenuPage() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  const filteredDishes = useMemo(() => {
    if (!searchQuery.trim()) {
      return FULL_MENU[activeCategory] || [];
    }
    const query = searchQuery.toLowerCase();
    const allDishes: MenuItem[] = [];
    Object.values(FULL_MENU).forEach((dishList) => {
      dishList.forEach((dish) => {
        if (
          dish.name.toLowerCase().includes(query) ||
          dish.category.toLowerCase().includes(query) ||
          (dish.desc && dish.desc.toLowerCase().includes(query)) ||
          (dish.tag && dish.tag.toLowerCase().includes(query))
        ) {
          allDishes.push(dish);
        }
      });
    });
    return allDishes;
  }, [activeCategory, searchQuery]);

  const toggleItem = (name: string) => {
    setAddedItems((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={30} />
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="100% Pure Veg Treat"
            title="Classy Castle Menu"
            subtitle="Treat yourself to our exquisite cuisine, where every dish tells a story! Explore 250+ royal delicacies."
          />

          {/* Search and timings banner */}
          <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 glass-panel rounded-2xl p-4 md:p-6">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold/60" />
              <input
                type="text"
                placeholder="Search Paneer, Dosa, Thali, Mocktails..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-gold/25 bg-onyx/70 pl-11 pr-4 py-2.5 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gold/80 hover:text-gold"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-ivory/70">
              <div className="flex items-center gap-1.5 rounded-lg border border-gold/20 bg-onyx/50 px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" />
                <span>Snacks: 8 AM - 1 PM & 4 PM - 9 PM</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg border border-gold/20 bg-onyx/50 px-3 py-1.5">
                <Utensils className="h-3.5 w-3.5 text-gold" />
                <span>Dining: 11 AM - 11:30 PM</span>
              </div>
            </div>
          </div>

          {/* Category Navigation Bar - Horizontal Scroll on All Devices */}
          {!searchQuery && (
            <div className="mt-6 sm:mt-8 w-full overflow-x-auto no-scrollbar py-2 px-0.5">
              <div className="flex items-center gap-2.5 min-w-max pb-1">
                {CATEGORIES.map((c) => {
                  const isActive = activeCategory === c;
                  return (
                    <button
                      key={c}
                      onClick={() => setActiveCategory(c)}
                      className={
                        isActive
                          ? "rounded-full px-5 py-2.5 text-xs tracking-[0.14em] uppercase text-black font-bold bg-gold shadow-[0_4px_16px_rgba(232,200,122,0.45)] border border-gold shrink-0 transition-all duration-300"
                          : "rounded-full px-5 py-2.5 text-xs tracking-[0.14em] uppercase text-ivory/90 font-semibold bg-onyx/85 backdrop-blur-md border border-gold/35 hover:text-gold hover:border-gold/70 shrink-0 transition-all duration-300"
                      }
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Search Result Count Notice */}
          {searchQuery && (
            <div className="mt-6 text-sm text-ivory/70 text-center">
              Found <span className="text-gold font-semibold">{filteredDishes.length}</span> items
              matching &quot;{searchQuery}&quot;
            </div>
          )}

          {/* Dish Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish, i) => {
              const isAdded = addedItems[dish.name];
              const dishImage = dish.img || IMAGE_MAP[activeCategory] || signatureImg;

              return (
                <motion.article
                  key={dish.name + i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.4 }}
                  className="glass-panel card-tilt group relative overflow-hidden rounded-2xl flex flex-col justify-between"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full bg-emerald-500 shrink-0"
                            title="100% Pure Veg"
                          />
                          <span className="text-[10px] uppercase tracking-widest text-gold/70">
                            {dish.category}
                          </span>
                        </div>
                        <h3 className="mt-1 font-display text-xl leading-snug text-ivory">
                          {dish.name}
                        </h3>
                      </div>
                      {dish.tag && (
                        <span className="shrink-0 flex items-center gap-1 rounded-full bg-gold/20 border border-gold/40 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-gold">
                          <Sparkles className="h-2.5 w-2.5" />
                          {dish.tag}
                        </span>
                      )}
                    </div>

                    {dish.desc && (
                      <p className="mt-3 text-xs leading-relaxed text-ivory/60 border-l-2 border-gold/30 pl-3">
                        {dish.desc}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-gold/15 p-4 bg-onyx/40">
                    <div className="font-display text-xl text-gold-shine">{dish.price}</div>
                    <button
                      onClick={() => toggleItem(dish.name)}
                      className={
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition " +
                        (isAdded
                          ? "bg-emerald-600 text-white"
                          : "bg-gold/10 border border-gold/30 text-gold hover:bg-gold hover:text-onyx")
                      }
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Added
                        </>
                      ) : (
                        <>
                          <Utensils className="h-3.5 w-3.5" /> Order
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {filteredDishes.length === 0 && (
            <div className="mt-16 text-center py-12 glass-panel rounded-2xl">
              <p className="text-ivory/60 text-lg">
                No dishes found matching &quot;{searchQuery}&quot;.
              </p>
              <button onClick={() => setSearchQuery("")} className="btn-gold mt-4">
                View Full Menu
              </button>
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  );
}
