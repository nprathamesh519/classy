import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Flame, Plus } from "lucide-react";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import signatureImg from "@/assets/signature-dish.jpg";
import coffeeImg from "@/assets/coffee.jpg";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "The Menu — Classy Castle Restaurant & Café" },
      {
        name: "description",
        content:
          "Explore the Classy Castle menu — pizza, chinese, south indian, punjabi, mocktails, café and desserts, all pure veg.",
      },
      { property: "og:title", content: "The Menu — Classy Castle" },
      { property: "og:description", content: "A cinematic pure-veg menu across seven kitchens." },
    ],
  }),
  component: MenuPage,
});

type Dish = {
  name: string;
  price: string;
  desc: string;
  cal: string;
  chef?: string;
  rating: number;
  ingredients: string[];
  img: string;
  hot?: boolean;
};

const menu: Record<string, Dish[]> = {
  Pizza: [
    {
      name: "Cheese Volcano",
      price: "₹549",
      desc: "Three-cheese lava, basil oil, gold leaf.",
      cal: "820 kcal",
      rating: 4.9,
      ingredients: ["Mozzarella", "Parmesan", "Basil"],
      img: signatureImg,
      hot: true,
      chef: "Chef Aarav",
    },
    {
      name: "Truffle Margherita",
      price: "₹489",
      desc: "San marzano, buffalo mozzarella, black truffle.",
      cal: "690 kcal",
      rating: 4.8,
      ingredients: ["Truffle", "Buffalo Mozz", "Tomato"],
      img: signatureImg,
    },
    {
      name: "Paneer Tikka Pie",
      price: "₹459",
      desc: "Charred paneer, tandoori sauce, coriander.",
      cal: "740 kcal",
      rating: 4.7,
      ingredients: ["Paneer", "Onion", "Bell Pepper"],
      img: signatureImg,
    },
  ],
  Chinese: [
    {
      name: "Cheese Burst Manchurian",
      price: "₹329",
      desc: "Molten mozzarella heart in a schezwan glaze.",
      cal: "560 kcal",
      rating: 4.9,
      ingredients: ["Mozzarella", "Schezwan", "Scallion"],
      img: manchurian.url,
      hot: true,
      chef: "Chef Mei",
    },
    {
      name: "Hakka Noodles Royale",
      price: "₹289",
      desc: "Wok-tossed with garden vegetables and truffle oil.",
      cal: "480 kcal",
      rating: 4.6,
      ingredients: ["Noodles", "Cabbage", "Truffle Oil"],
      img: manchurian.url,
    },
    {
      name: "Sesame Chilli Lotus",
      price: "₹349",
      desc: "Crisp lotus stem, honey sesame, chilli.",
      cal: "410 kcal",
      rating: 4.7,
      ingredients: ["Lotus", "Sesame", "Honey"],
      img: manchurian.url,
    },
  ],
  "South Indian": [
    {
      name: "Royal Ghee Roast",
      price: "₹259",
      desc: "Paper-thin crepe with 12-hour fermented batter.",
      cal: "520 kcal",
      rating: 4.8,
      ingredients: ["Rice", "Ghee", "Coconut chutney"],
      img: cheeseBhel.url,
      chef: "Chef Raghu",
    },
    {
      name: "Podi Idli Royale",
      price: "₹229",
      desc: "Steamed mini idlis in gunpowder ghee.",
      cal: "380 kcal",
      rating: 4.7,
      ingredients: ["Idli", "Podi", "Ghee"],
      img: cheeseBhel.url,
    },
  ],
  Punjabi: [
    {
      name: "Cheese Bhel Royale",
      price: "₹299",
      desc: "Mumbai bhel elevated with mozzarella snow.",
      cal: "460 kcal",
      rating: 4.8,
      ingredients: ["Puffed rice", "Mozzarella", "Chutneys"],
      img: cheeseBhel.url,
    },
    {
      name: "Hara Bhara Kebab",
      price: "₹289",
      desc: "Spinach, peas, cashew — pan-seared golden.",
      cal: "340 kcal",
      rating: 4.9,
      ingredients: ["Spinach", "Cashew", "Peas"],
      img: kebab.url,
      hot: true,
    },
    {
      name: "Dal Makhani Royal",
      price: "₹319",
      desc: "Slow-cooked 18 hours, tempered with cream & butter.",
      cal: "510 kcal",
      rating: 4.9,
      ingredients: ["Black lentils", "Cream", "Butter"],
      img: kebab.url,
    },
  ],
  Mocktails: [
    {
      name: "Rose Gold Fizz",
      price: "₹199",
      desc: "Rose syrup, elderflower, sparkling water, gold dust.",
      cal: "180 kcal",
      rating: 4.8,
      ingredients: ["Rose", "Elderflower", "Gold"],
      img: coffeeImg,
    },
    {
      name: "Kashmiri Kesari Cooler",
      price: "₹219",
      desc: "Saffron, cardamom, chilled almond milk.",
      cal: "160 kcal",
      rating: 4.7,
      ingredients: ["Saffron", "Almond", "Cardamom"],
      img: coffeeImg,
    },
  ],
  Coffee: [
    {
      name: "Saffron Latte",
      price: "₹249",
      desc: "Espresso, steamed milk, kashmiri saffron threads.",
      cal: "220 kcal",
      rating: 4.9,
      ingredients: ["Espresso", "Saffron", "Milk"],
      img: coffeeImg,
      chef: "Barista Kiran",
    },
    {
      name: "Rose Cardamom Cappuccino",
      price: "₹229",
      desc: "Warm spice, floral rose, velvety foam.",
      cal: "210 kcal",
      rating: 4.8,
      ingredients: ["Rose", "Cardamom", "Espresso"],
      img: coffeeImg,
    },
  ],
  Desserts: [
    {
      name: "Molten Gulab Jamun",
      price: "₹189",
      desc: "Warm gulab jamun with chocolate lava heart.",
      cal: "420 kcal",
      rating: 4.9,
      ingredients: ["Khoya", "Chocolate", "Rose syrup"],
      img: coffeeImg,
      hot: true,
    },
    {
      name: "Rasmalai Tres Leches",
      price: "₹229",
      desc: "Three-milk cake soaked in cardamom rasmalai.",
      cal: "480 kcal",
      rating: 4.8,
      ingredients: ["Rasmalai", "Milk", "Pistachio"],
      img: coffeeImg,
    },
  ],
};

const categories = Object.keys(menu);

function MenuPage() {
  const [active, setActive] = useState(categories[0]);
  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={30} />
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Seven Kitchens · One House"
            title="The Menu"
            subtitle="Every plate is pure veg. Every plate is composed. Choose your kingdom."
          />

          {/* Category rail */}
          <div className="mt-14 flex flex-wrap justify-center gap-2">
            {categories.map((c) => {
              const isActive = active === c;
              return (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={
                    isActive
                      ? "rounded-full px-5 py-2.5 text-xs tracking-[0.28em] uppercase text-onyx bg-gradient-to-br from-gold-soft via-gold to-gold-deep shadow-[0_10px_30px_-8px_var(--gold)] transition"
                      : "rounded-full px-5 py-2.5 text-xs tracking-[0.28em] uppercase text-ivory/60 border border-gold/25 hover:text-gold hover:border-gold/60 transition"
                  }
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* Dish grid */}
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {menu[active].map((d, i) => (
              <motion.article
                key={d.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="glass-panel card-tilt group relative overflow-hidden rounded-3xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={d.img}
                    alt={d.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/40 to-transparent" />
                  {d.hot && (
                    <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-gold/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-onyx">
                      <Flame className="h-3 w-3" /> Trending
                    </div>
                  )}
                  {/* Hover reveal */}
                  <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="glass-panel rounded-2xl p-3 text-xs text-ivory/80">
                      <div className="flex flex-wrap gap-1.5">
                        {d.ingredients.map((ing) => (
                          <span
                            key={ing}
                            className="rounded-full border border-gold/30 px-2 py-0.5"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[10px] tracking-widest uppercase text-ivory/50">
                        <span>{d.cal}</span>
                        {d.chef && <span>{d.chef}</span>}
                        <span className="text-gold">★ {d.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-4 p-6">
                  <div>
                    <h3 className="font-display text-2xl leading-tight">{d.name}</h3>
                    <p className="mt-2 text-sm text-ivory/60 leading-relaxed">{d.desc}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-2xl text-gold-shine">{d.price}</div>
                    <button className="mt-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold text-onyx transition hover:scale-110">
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
