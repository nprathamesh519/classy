import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import {
  Search,
  ShoppingBag,
  Plus,
  Minus,
  Sparkles,
  Utensils,
  X,
  Tag,
  Check,
  Flame,
  Clock,
  ChevronRight,
  SlidersHorizontal,
  MapPin,
  Star,
} from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";
import { FULL_MENU, MenuItem, getDishImage } from "@/data/fullMenu";
import { useCart, CustomizationOptions } from "@/lib/cartStore";
import { CheckoutModal } from "@/components/CheckoutModal";
import signatureImg from "@/assets/signature-dish.jpg";
import kebab from "@/assets/kebab.asset.json";
import manchurian from "@/assets/manchurian.asset.json";
import cheeseBhel from "@/assets/cheese-bhel.asset.json";
import coffeeImg from "@/assets/coffee.jpg";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order Food Online — Classy Castle Restaurant & Café" },
      {
        name: "description",
        content:
          "Order delicious 100% Pure Veg food online for Delivery, Takeaway, or Dine-In from Classy Castle. Fast, fresh & royal.",
      },
      { property: "og:title", content: "Order Food Online — Classy Castle" },
      {
        property: "og:description",
        content: "Swiggy-fast pure-veg online ordering with live tracking.",
      },
    ],
  }),
  component: OrderOnlinePage,
});

const CATEGORIES = Object.keys(FULL_MENU);

const RECOMMENDED_ADDONS: MenuItem[] = [
  { name: "Cheese Garlic Naan", price: "₹140", category: "Breads", tag: "Bestseller" },
  { name: "Thick Cold Coffee", price: "₹160", category: "Coffee", tag: "Popular" },
  { name: "Hot Gulab Jamun With Ice Cream", price: "₹140", category: "Dessert" },
  { name: "Cheese Corn Balls", price: "₹250", category: "Starters", tag: "Kids Favorite" },
];

function OrderOnlinePage() {
  const navigate = useNavigate();
  const { items, totalCount, subtotal, addItem, updateQuantity, removeItem } = useCart();
  const [isMounted, setIsMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  useEffect(() => {
    setIsMounted(true);
  }, []);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Customization Modal State
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [customization, setCustomization] = useState<CustomizationOptions>({
    extraCheese: false,
    extraButter: false,
    extraPaneer: false,
    spiceLevel: "Medium",
    notes: "",
  });

  // Coupon Engine State
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  // Calculate bill metrics
  const deliveryFee = 40;
  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon === "ROYAL100") return Math.min(subtotal, 100);
    if (appliedCoupon === "CLASSY10") return Math.round(subtotal * 0.1);
    if (appliedCoupon === "FIRSTORDER") return Math.round(subtotal * 0.15);
    return 0;
  }, [appliedCoupon, subtotal]);

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const gstAmount = Math.round(discountedSubtotal * 0.05);
  const grandTotal = discountedSubtotal + deliveryFee + gstAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const code = couponInput.trim().toUpperCase();
    if (code === "ROYAL100" || code === "CLASSY10" || code === "FIRSTORDER") {
      setAppliedCoupon(code);
      setCouponInput("");
    } else {
      setCouponError("Invalid coupon code. Try ROYAL100, CLASSY10 or FIRSTORDER.");
    }
  };

  const parsePrice = (priceStr: string): number => {
    const num = parseInt(priceStr.replace(/[^0-9]/g, ""), 10);
    return isNaN(num) ? 150 : num;
  };

  const handleAddToCart = (dish: MenuItem) => {
    addItem({
      name: dish.name,
      priceNum: parsePrice(dish.price),
      priceStr: dish.price,
      category: dish.category,
      quantity: 1,
      tag: dish.tag,
    });
  };

  const handleAddCustomizedToCart = () => {
    if (!selectedDish) return;
    addItem({
      name: selectedDish.name,
      priceNum: parsePrice(selectedDish.price),
      priceStr: selectedDish.price,
      category: selectedDish.category,
      quantity: 1,
      customization: { ...customization },
      tag: selectedDish.tag,
    });
    setSelectedDish(null);
    setCustomization({
      extraCheese: false,
      extraButter: false,
      extraPaneer: false,
      spiceLevel: "Medium",
      notes: "",
    });
  };

  const filteredDishes = useMemo(() => {
    if (!searchQuery.trim()) {
      return FULL_MENU[activeCategory] || [];
    }
    const q = searchQuery.toLowerCase();
    const result: MenuItem[] = [];
    Object.values(FULL_MENU).forEach((list) => {
      list.forEach((dish) => {
        if (
          dish.name.toLowerCase().includes(q) ||
          dish.category.toLowerCase().includes(q) ||
          (dish.desc && dish.desc.toLowerCase().includes(q))
        ) {
          result.push(dish);
        }
      });
    });
    return result;
  }, [activeCategory, searchQuery]);

  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={30} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* 1. Header & Delivery Location Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-300/40 pb-6">
            <div>
              <div className="flex items-center gap-2 text-amber-600 text-xs tracking-widest uppercase mb-1 font-bold">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>{new Date().getHours() < 12 ? "Good Morning! ☕" : new Date().getHours() < 17 ? "Good Afternoon! 🍱" : "Good Evening! 🍽️"}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-stone-900 font-extrabold drop-shadow-sm">
                What are you <span className="italic text-amber-600">craving</span> today?
              </h1>
            </div>

            {/* Delivery Location & Live Restaurant Status Bar */}
            <div className="bg-stone-900 p-4 rounded-2xl flex flex-wrap items-center gap-4 border border-amber-500/40 shadow-xl text-white">
              <div className="flex items-center gap-2 text-xs">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 animate-bounce" />
                <div>
                  <span className="text-stone-300 font-medium">Delivering to </span>
                  <strong className="text-amber-400 font-bold text-sm">Kharadi, Pune</strong>
                </div>
              </div>
              <span className="h-4 w-[1px] bg-stone-700 hidden sm:inline-block" />
              <div className="flex items-center gap-2 text-xs">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                <span className="text-emerald-400 font-bold">Open Now</span>
                <span className="text-stone-300 font-medium">· 30–35 min</span>
              </div>
            </div>
          </div>

          {/* 2. Today's Chef Recommendation (Large Featured Dish Banner) */}
          {!searchQuery && (
            <div className="mt-8 relative overflow-hidden rounded-3xl border border-amber-500/40 bg-stone-900 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl text-white">
              <div className="space-y-3 max-w-xl text-left z-10">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs uppercase font-extrabold tracking-widest">
                  <Flame className="h-4 w-4 text-amber-400 fill-amber-400" />
                  <span>Today's Chef Recommendation</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl text-white font-extrabold">
                  Cheese Volcano Pizza
                </h2>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-medium">
                  3-layer San Marzano tomato lava with bubbly melted mozzarella, golden sweet corn & basil drizzle.
                </p>
                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-1 text-amber-400 font-extrabold text-sm">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span>4.9</span>
                    <span className="text-stone-400 text-xs font-medium pl-1">(1,240+ reviews)</span>
                  </div>
                  <span className="text-stone-600">•</span>
                  <div className="font-display text-3xl text-amber-400 font-extrabold">₹349</div>
                </div>
                <button
                  suppressHydrationWarning
                  onClick={() => handleAddToCart({ name: "Cheese Volcano Pizza", price: "₹349", category: "Pizza", tag: "Bestseller" })}
                  className="mt-3 bg-amber-500 text-stone-950 hover:bg-amber-400 font-extrabold py-3.5 px-7 rounded-full text-xs uppercase tracking-wider flex items-center gap-2 shadow-xl transition-all"
                >
                  <Plus className="h-4 w-4" /> Add to Order
                </button>
              </div>

              <div className="relative h-48 sm:h-56 w-full md:w-72 shrink-0 overflow-hidden rounded-2xl border border-amber-500/30 shadow-2xl">
                <img
                  src={signatureImg}
                  alt="Cheese Volcano Pizza"
                  className="h-full w-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
              </div>
            </div>
          )}

          {/* 3. Quick Search & Trust Badges Strip */}
          <div className="mt-8 space-y-4">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-amber-500" />
              <input
                suppressHydrationWarning
                type="text"
                placeholder="Search Paneer, Pizza, Dosa, Cold Coffee, Thali..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-amber-500/40 bg-stone-900 pl-12 pr-14 py-4 text-sm text-white placeholder:text-stone-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/30 focus:outline-none shadow-xl font-medium"
              />
              {searchQuery && (
                <button
                  suppressHydrationWarning
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 px-3 py-1 text-xs font-extrabold text-stone-950 bg-amber-400 rounded-lg hover:bg-amber-300"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Trust Badges Strip */}
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-1">
              {[
                { icon: <Clock className="h-4 w-4 text-amber-400" />, text: "Delivery in 30 Min" },
                { icon: <Sparkles className="h-4 w-4 text-emerald-400" />, text: "100% Pure Veg" },
                { icon: <Star className="h-4 w-4 text-amber-400 fill-amber-400" />, text: "4.9 Customer Rating" },
                { icon: <Utensils className="h-4 w-4 text-amber-400" />, text: "Freshly Prepared" },
                { icon: <Flame className="h-4 w-4 text-orange-400" />, text: "Hot & Fresh Guaranteed" },
              ].map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-full border border-amber-500/30 bg-stone-900 px-4 py-2 text-xs text-white font-bold shrink-0 shadow-md"
                >
                  {badge.icon}
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Limited-Time Offer Banner */}
          {!searchQuery && (
            <div className="mt-8 relative overflow-hidden rounded-2xl border border-amber-500/50 bg-stone-900 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl text-white">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-amber-500/20 border border-amber-500 flex items-center justify-center text-amber-400 text-lg shrink-0">
                  🎁
                </div>
                <div>
                  <div className="text-amber-400 font-bold text-sm sm:text-base tracking-wide">
                    🎉 FLAT 20% OFF on orders above ₹699 — Code: <span className="bg-amber-400 text-stone-950 px-2 py-0.5 rounded font-mono font-extrabold text-xs">CLASSY20</span>
                  </div>
                  <div className="text-stone-300 text-xs sm:text-sm mt-0.5 font-medium">
                    + FREE Warm Gulab Jamun on orders above ₹999!
                  </div>
                </div>
              </div>
              <button
                suppressHydrationWarning
                onClick={() => handleApplyCoupon({ preventDefault: () => {} } as React.FormEvent)}
                className="px-5 py-2.5 bg-amber-500/20 border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-stone-950 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors shrink-0"
              >
                Apply Coupon
              </button>
            </div>
          )}

          {/* 5. Today's Best Sellers Cards Carousel */}
          {!searchQuery && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-stone-900 font-extrabold flex items-center gap-2">
                    <span>🔥 Today's Best Sellers</span>
                  </h3>
                  <p className="text-stone-700 font-bold text-xs">Most ordered dishes in Kharadi today</p>
                </div>
              </div>

              <div className="flex gap-4 overflow-x-auto no-scrollbar py-2 px-0.5">
                {[
                  {
                    name: "Cheese Volcano Pizza",
                    price: "₹349",
                    rating: "4.9",
                    time: "20–25 min",
                    category: "Pizza",
                    tag: "Bestseller",
                    img: signatureImg,
                    desc: "3-layer mozzarella lava pizza with sweet corn & basil oil",
                  },
                  {
                    name: "Royal Paneer Tikka Masala",
                    price: "₹350",
                    rating: "4.8",
                    time: "25–30 min",
                    category: "Punjabi",
                    tag: "Chef Special",
                    img: kebab.url,
                    desc: "Smoky tandoori paneer in thick rich cashew gravy",
                  },
                  {
                    name: "Veg Hakka Noodles",
                    price: "₹260",
                    rating: "4.8",
                    time: "20 min",
                    category: "Chinese",
                    tag: "Classic",
                    img: manchurian.url,
                    desc: "Wok-tossed noodles with crunchy spring vegetables",
                  },
                  {
                    name: "Thick Cold Coffee",
                    price: "₹160",
                    rating: "4.9",
                    time: "15 min",
                    category: "Coffee",
                    tag: "Trending",
                    img: coffeeImg,
                    desc: "Rich espresso shake topped with vanilla ice cream",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="w-64 sm:w-72 shrink-0 bg-stone-900 rounded-2xl overflow-hidden border border-amber-500/40 flex flex-col justify-between hover:border-amber-400 transition-all duration-300 shadow-2xl text-white"
                  >
                    <div>
                      <div className="relative h-40 w-full overflow-hidden bg-stone-950">
                        <img
                          src={item.img}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent" />
                        <span className="absolute top-2.5 right-2.5 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-stone-950 shadow-md">
                          {item.tag}
                        </span>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center justify-between text-xs text-stone-300 font-bold mb-1">
                          <span className="flex items-center gap-1 text-amber-400 font-extrabold text-xs">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            {item.rating}
                          </span>
                          <span className="flex items-center gap-1 text-stone-300 font-semibold text-xs">
                            <Clock className="h-3.5 w-3.5 text-amber-400" />
                            {item.time}
                          </span>
                        </div>
                        <h4 className="font-display text-lg text-white font-extrabold leading-tight line-clamp-1">
                          {item.name}
                        </h4>
                        <p className="text-stone-300 text-xs leading-relaxed mt-1 line-clamp-2 font-medium">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <div className="p-4 border-t border-amber-500/30 flex items-center justify-between bg-stone-950">
                      <div className="font-display text-xl text-amber-400 font-extrabold">{item.price}</div>
                      <button
                        suppressHydrationWarning
                        onClick={() => handleAddToCart({ name: item.name, price: item.price, category: item.category, tag: item.tag })}
                        className="px-4 py-1.5 bg-amber-500 text-stone-950 hover:bg-amber-400 rounded-full text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center gap-1 shadow-md"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Frequently Ordered Together (Smart Combo) */}
          {!searchQuery && (
            <div className="mt-12 rounded-3xl p-6 sm:p-8 border border-amber-500/40 bg-stone-900 relative overflow-hidden shadow-2xl text-white">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-left">
                  <div className="text-amber-400 text-xs font-extrabold uppercase tracking-widest flex items-center gap-1.5">
                    <span>📦 Frequently Ordered Together</span>
                    <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 px-2.5 py-0.5 rounded-full text-[10px] font-bold">Save ₹120</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-white font-extrabold">Royal Celebration Trio</h3>
                  <div className="flex flex-wrap items-center gap-2 text-sm text-stone-200 font-semibold">
                    <span className="bg-stone-950 border border-amber-500/30 px-3 py-1 rounded-xl text-white">🍕 Cheese Pizza</span>
                    <span className="text-amber-400 font-extrabold">+</span>
                    <span className="bg-stone-950 border border-amber-500/30 px-3 py-1 rounded-xl text-white">🥖 Garlic Naan</span>
                    <span className="text-amber-400 font-bold">+</span>
                    <span className="bg-stone-950 border border-amber-500/30 px-3 py-1 rounded-xl text-white">🥤 Cold Coffee</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <div className="text-stone-400 text-xs line-through font-semibold">₹520</div>
                    <div className="font-display text-3xl text-amber-400 font-extrabold">₹399</div>
                  </div>
                  <button
                    suppressHydrationWarning
                    onClick={() => {
                      handleAddToCart({ name: "Cheese Pizza", price: "₹160", category: "Pizza" });
                      handleAddToCart({ name: "Cheese Garlic Naan", price: "₹140", category: "Breads" });
                      handleAddToCart({ name: "Cold Coffee", price: "₹110", category: "Coffee" });
                    }}
                    className="bg-amber-500 hover:bg-amber-400 text-stone-950 py-3.5 px-6 rounded-full text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 shadow-xl"
                  >
                    <Plus className="h-4 w-4" /> Add Combo
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 7. Social Proof Strip */}
          <div className="mt-10 border border-amber-500/30 py-4 px-4 flex flex-wrap items-center justify-around gap-4 text-center text-xs text-white font-bold bg-stone-900 rounded-2xl shadow-xl">
            <div className="flex items-center gap-2">
              <span className="text-base">❤️</span>
              <span>Loved by <strong className="text-amber-400 font-extrabold">8,500+ Happy Guests</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base">⭐</span>
              <span><strong className="text-amber-400 font-extrabold">4.9 Average Rating</strong> (Zomato & Swiggy)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base">🚀</span>
              <span><strong className="text-amber-400 font-extrabold">10,000+ Orders</strong> Served Hot</span>
            </div>
          </div>

          {/* 8. Craving Category Rail with Icons */}
          <div className="mt-12">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-2xl sm:text-3xl text-stone-900 font-extrabold">
                {!searchQuery ? "🤤 Craving Something Delicious?" : "Search Results"}
              </h3>
            </div>

            {!searchQuery && (
              <div className="w-full overflow-x-auto no-scrollbar py-2 px-0.5">
                <div className="flex items-center gap-2.5 min-w-max pb-1">
                  {CATEGORIES.map((c) => {
                    const isActive = activeCategory === c;
                    const iconMap: Record<string, string> = {
                      "Snacks & Breakfast": "🥪",
                      "South Indian & Dosa": "🥞",
                      "Pav Bhaji & Sandwiches": "🧈",
                      "Pizza & Sizzlers": "🍕",
                      "Starters & Soups": "🍲",
                      "Chinese & Noodles": "🍜",
                      "Punjabi & Main Course": "🥘",
                      "Rice, Biryani & Breads": "🍚",
                      "Thali & Combos": "🍱",
                      "Chaat, Coffee & Beverages": "☕",
                      "Mocktails, Juices & Desserts": "🍰",
                    };
                    const icon = iconMap[c] || "🍽️";
                    return (
                      <button
                        suppressHydrationWarning
                        key={c}
                        onClick={() => setActiveCategory(c)}
                        className={
                          isActive
                            ? "rounded-full px-5 py-3 text-xs tracking-[0.12em] uppercase text-stone-950 font-extrabold bg-amber-500 shadow-lg border border-amber-500 shrink-0 transition-all duration-300 flex items-center gap-2"
                            : "rounded-full px-5 py-3 text-xs tracking-[0.12em] uppercase text-white font-bold bg-stone-900 border border-amber-500/40 hover:text-amber-400 hover:border-amber-400 shrink-0 transition-all duration-300 flex items-center gap-2 shadow-md"
                        }
                      >
                        <span className="text-sm">{icon}</span>
                        <span>{c}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Menu Items Grid */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDishes.map((dish, i) => {
              const inCartItem = items.find((it) => it.name === dish.name);
              const qty = inCartItem ? inCartItem.quantity : 0;

              return (
                <motion.article
                  key={dish.name + i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.03, 0.3), duration: 0.4 }}
                  className="bg-stone-900 group relative overflow-hidden rounded-2xl flex flex-col justify-between border border-amber-500/40 hover:border-amber-400 transition-all duration-300 shadow-2xl text-white"
                >
                  <div>
                    {/* Dish Food Image */}
                    <div className="relative h-48 w-full overflow-hidden bg-stone-950">
                      <img
                        src={getDishImage(dish)}
                        alt={dish.name}
                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-black/30" />

                      {/* Floating Tag Badge */}
                      {dish.tag && (
                        <span className="absolute top-3 right-3 shrink-0 flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-stone-950 shadow-lg">
                          <Flame className="h-3 w-3 fill-stone-950 text-stone-950" />
                          {dish.tag}
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full bg-emerald-400 shrink-0 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
                          title="100% Pure Veg"
                        />
                        <span className="text-[10px] uppercase tracking-widest text-amber-400 font-extrabold">
                          {dish.category}
                        </span>
                      </div>

                      <h3 className="mt-1.5 font-display text-xl leading-snug text-white font-extrabold group-hover:text-amber-400 transition-colors">
                        {dish.name}
                      </h3>

                      {dish.desc && (
                        <p className="mt-2 text-xs leading-relaxed text-stone-300 font-medium border-l-2 border-amber-500/40 pl-2.5">
                          {dish.desc}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-amber-500/30 p-4 bg-stone-950">
                    <div className="font-display text-xl text-amber-400 font-extrabold">{dish.price}</div>

                    <div className="flex items-center gap-2">
                      <button
                        suppressHydrationWarning
                        onClick={() => setSelectedDish(dish)}
                        className="rounded-lg border border-amber-500/40 p-2 text-amber-400 hover:bg-amber-400 hover:text-stone-950 transition"
                        title="Customize Dish"
                      >
                        <SlidersHorizontal className="h-4 w-4" />
                      </button>

                      {isMounted && qty > 0 ? (
                        <div className="flex items-center gap-2 bg-amber-500/20 border border-amber-400 rounded-xl px-2.5 py-1 text-amber-400 font-bold text-xs">
                          <button
                            suppressHydrationWarning
                            onClick={() => updateQuantity(inCartItem!.id, -1)}
                            className="hover:scale-125 transition"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[16px] text-center font-extrabold">{qty}</span>
                          <button
                            suppressHydrationWarning
                            onClick={() => updateQuantity(inCartItem!.id, 1)}
                            className="hover:scale-125 transition"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          suppressHydrationWarning
                          onClick={() => handleAddToCart(dish)}
                          className="bg-amber-500 hover:bg-amber-400 text-stone-950 px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-colors"
                        >
                          <Plus className="h-3.5 w-3.5" /> Add
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Recommended Add-ons Section */}
          <div className="mt-20 pt-10 border-t border-stone-300/40">
            <div className="text-amber-600 font-bold uppercase tracking-widest text-xs">Frequently Ordered Together</div>
            <h3 className="font-display text-2xl sm:text-3xl text-stone-900 font-extrabold mt-1">Chef Recommended Add-ons</h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {RECOMMENDED_ADDONS.map((addon) => (
                <div
                  key={addon.name}
                  className="bg-stone-900 rounded-2xl p-4 flex items-center justify-between gap-3 border border-amber-500/40 hover:border-amber-400 transition shadow-xl text-white"
                >
                  <div>
                    <h4 className="text-sm font-bold text-white">{addon.name}</h4>
                    <span className="text-xs text-amber-400 font-extrabold mt-0.5 block">
                      {addon.price}
                    </span>
                  </div>
                  <button
                    suppressHydrationWarning
                    onClick={() => handleAddToCart(addon)}
                    className="rounded-xl bg-amber-500 text-stone-950 hover:bg-amber-400 p-2.5 font-bold transition shadow-md"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Cart Button (Mobile & Desktop) */}
        {isMounted && totalCount > 0 && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed bottom-6 inset-x-6 z-40 max-w-xl mx-auto"
          >
            <button
              suppressHydrationWarning
              onClick={() => setIsCartOpen(true)}
              className="btn-gold w-full py-4 px-6 rounded-2xl flex items-center justify-between shadow-[0_10px_35px_-8px_var(--gold)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-onyx text-gold font-bold text-xs">
                  {totalCount}
                </div>
                <div className="text-left">
                  <div className="text-xs uppercase tracking-wider text-onyx/70 font-semibold">
                    View Shopping Cart
                  </div>
                  <div className="text-sm font-bold text-onyx">₹{subtotal} + Taxes</div>
                </div>
              </div>

              <div className="flex items-center gap-1 font-bold text-xs uppercase tracking-wider text-onyx">
                <span>Checkout</span>
                <ChevronRight className="h-4 w-4" />
              </div>
            </button>
          </motion.div>
        )}

        {/* Slide-over Glass Cart Drawer */}
        <AnimatePresence>
          {isCartOpen && (
            <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="w-full max-w-md bg-onyx border-l border-gold/25 h-full p-6 flex flex-col justify-between overflow-y-auto"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-gold/20 pb-4">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5 text-gold" />
                      <h2 className="font-display text-2xl text-ivory">
                        Your Food Cart ({totalCount})
                      </h2>
                    </div>
                    <button
                      suppressHydrationWarning
                      onClick={() => setIsCartOpen(false)}
                      className="rounded-full p-2 text-ivory/60 hover:text-gold transition"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Cart Item List */}
                  <div className="mt-6 space-y-4">
                    {items.map((it) => (
                      <div
                        key={it.id}
                        className="rounded-xl border border-gold/15 bg-onyx/50 p-3 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={getDishImage(it)}
                            alt={it.name}
                            className="h-12 w-12 rounded-lg object-cover shrink-0 border border-gold/20"
                          />
                          <div>
                            <h4 className="text-sm font-medium text-ivory">{it.name}</h4>
                            <span className="text-xs text-gold font-display">{it.priceStr}</span>
                            {it.customization && (
                              <div className="text-[10px] text-ivory/50 mt-0.5 space-x-1">
                                {it.customization.extraCheese && <span>+Extra Cheese</span>}
                                {it.customization.extraPaneer && <span>+Extra Paneer</span>}
                                {it.customization.spiceLevel && (
                                  <span>• {it.customization.spiceLevel}</span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 border border-gold/30 rounded-lg px-2 py-1 text-gold text-xs">
                          <button suppressHydrationWarning onClick={() => updateQuantity(it.id, -1)}>
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-bold">{it.quantity}</span>
                          <button suppressHydrationWarning onClick={() => updateQuantity(it.id, 1)}>
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Coupon Engine Input */}
                  <div className="mt-6 pt-4 border-t border-gold/15">
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gold/60" />
                        <input
                          type="text"
                          placeholder="Coupon (ROYAL100, CLASSY10)"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value)}
                          className="w-full rounded-xl border border-gold/25 bg-onyx/70 pl-9 pr-3 py-2 text-xs text-ivory uppercase placeholder:normal-case placeholder:text-ivory/40 focus:border-gold focus:outline-none"
                        />
                      </div>
                      <button suppressHydrationWarning type="submit" className="btn-gold px-3 text-xs">
                        Apply
                      </button>
                    </form>
                    {appliedCoupon && (
                      <div className="mt-2 text-xs text-emerald-400 flex items-center justify-between">
                        <span>Coupon &apos;{appliedCoupon}&apos; Applied!</span>
                        <button
                          suppressHydrationWarning
                          onClick={() => setAppliedCoupon(null)}
                          className="text-ivory/50 underline text-[10px]"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                    {couponError && <div className="mt-2 text-xs text-rose-400">{couponError}</div>}
                  </div>

                  {/* Bill Breakdown */}
                  <div className="mt-6 space-y-2 rounded-2xl border border-gold/20 bg-onyx/40 p-4 text-xs text-ivory/70">
                    <div className="flex justify-between">
                      <span>Item Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Coupon Discount</span>
                        <span>-₹{discountAmount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (5%)</span>
                      <span>₹{gstAmount}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-gold/15 text-sm font-bold text-ivory">
                      <span>Grand Total</span>
                      <span className="text-gold-shine">₹{grandTotal}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gold/20">
                  <button
                    suppressHydrationWarning
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="btn-gold w-full py-4 text-sm font-bold flex items-center justify-center gap-2"
                  >
                    Proceed to Payment & Checkout
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Dish Customization Modal */}
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-md glass-panel rounded-3xl p-6 relative space-y-5"
            >
              <div className="flex items-center justify-between border-b border-gold/20 pb-3">
                <h3 className="font-display text-xl text-ivory">Customize {selectedDish.name}</h3>
                <button
                  suppressHydrationWarning
                  onClick={() => setSelectedDish(null)}
                  className="text-ivory/60 hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Extra Addons */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                  Extra Add-ons
                </label>
                <div className="mt-2 space-y-2">
                  <label className="flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs">
                    <span className="text-ivory">Extra Cheese (+₹40)</span>
                    <input
                      type="checkbox"
                      checked={customization.extraCheese}
                      onChange={(e) =>
                        setCustomization({ ...customization, extraCheese: e.target.checked })
                      }
                      className="accent-gold h-4 w-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs">
                    <span className="text-ivory">Extra Paneer (+₹50)</span>
                    <input
                      type="checkbox"
                      checked={customization.extraPaneer}
                      onChange={(e) =>
                        setCustomization({ ...customization, extraPaneer: e.target.checked })
                      }
                      className="accent-gold h-4 w-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-2.5 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer text-xs">
                    <span className="text-ivory">Extra Butter (+₹25)</span>
                    <input
                      type="checkbox"
                      checked={customization.extraButter}
                      onChange={(e) =>
                        setCustomization({ ...customization, extraButter: e.target.checked })
                      }
                      className="accent-gold h-4 w-4"
                    />
                  </label>
                </div>
              </div>

              {/* Spice Level */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                  Spice Level
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(["Mild", "Medium", "Extra Spicy"] as const).map((level) => (
                    <button
                      suppressHydrationWarning
                      key={level}
                      type="button"
                      onClick={() => setCustomization({ ...customization, spiceLevel: level })}
                      className={
                        "py-2 rounded-xl border text-xs font-medium transition " +
                        (customization.spiceLevel === level
                          ? "bg-gold text-onyx border-gold"
                          : "bg-onyx/50 border-gold/20 text-ivory/70 hover:border-gold/40")
                      }
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cooking Notes */}
              <div>
                <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                  Cooking Instructions
                </label>
                <input
                  type="text"
                  placeholder="e.g. Less oil, make crisp..."
                  value={customization.notes}
                  onChange={(e) => setCustomization({ ...customization, notes: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-3.5 py-2 text-xs text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                />
              </div>

              <button
                suppressHydrationWarning
                onClick={handleAddCustomizedToCart}
                className="btn-gold w-full py-3.5 text-xs font-bold"
              >
                Add Customized Item to Cart
              </button>
            </motion.div>
          </div>
        )}

        {/* Checkout Modal Integration */}
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          couponCode={appliedCoupon || ""}
          discountAmount={discountAmount}
          deliveryFee={deliveryFee}
          gstAmount={gstAmount}
          grandTotal={grandTotal}
          onOrderSuccess={(orderId) => {
            setIsCheckoutOpen(false);
            navigate({ to: `/order-tracking/$orderId`, params: { orderId } });
          }}
        />
      </main>
    </PageTransition>
  );
}
