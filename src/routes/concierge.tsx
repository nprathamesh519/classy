import { createFileRoute } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Sparkles } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/concierge")({
  head: () => ({
    meta: [
      { title: "AI Concierge — Classy Castle" },
      {
        name: "description",
        content: "Ask our AI dining concierge for recommendations, allergens, pairings and more.",
      },
      { property: "og:title", content: "AI Concierge — Classy Castle" },
      { property: "og:description", content: "Recommendations, allergens, pairings — instantly." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConciergePage,
});

type Msg = { role: "user" | "bot"; text: string };

const suggestions = [
  "What's tonight's chef special?",
  "Recommend a vegan tasting menu",
  "Anything gluten-free I should try?",
  "Best dish for a first date?",
  "Suggest a pairing for the Galouti",
];

function reply(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("vegan"))
    return "Our Cheese-free Castle Bhel with tofu labneh, and the Roasted Kohlrabi 'Steak' are guest favourites. May I hold a table?";
  if (s.includes("gluten"))
    return "The Galouti Trio, Dragon Manchurian and all our tandoor kebabs are gluten-free. Please mention it at your table.";
  if (s.includes("special"))
    return "Tonight — Chef's 12-course tasting inspired by Kashmir. Includes saffron chai, morel biryani and rose kulfi. ₹3,400/guest.";
  if (s.includes("date") || s.includes("romantic"))
    return "The window terrace, the Galouti Trio, and our house Rose Kahwa. I can arrange a candlelit setting if you share your reservation.";
  if (s.includes("pair"))
    return "Galouti pairs beautifully with our smoky Old-Fashioned or, for a non-alcoholic pick, the Kashmiri Kahwa with jaggery.";
  if (s.includes("kid") || s.includes("child"))
    return "Little guests adore the Cheese Bhel, mini paneer sliders, and hot chocolate with marshmallows.";
  if (s.includes("book") || s.includes("reserve"))
    return "You can reserve any table from the Reserve page — I'll hold your favourite seat if you tell me a time.";
  return "I'd love to help — could you tell me more? Any allergies, mood, or occasion I should keep in mind?";
}

function ConciergePage() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "bot", text: "Good evening. I'm your Castle concierge. What are we craving tonight?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const send = (q?: string) => {
    const text = (q ?? input).trim();
    if (!text) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMsgs((m) => [...m, { role: "bot", text: reply(text) }]);
      setTyping(false);
    }, 900);
  };

  return (
    <PageTransition>
      <section className="container mx-auto px-6 pt-32 pb-8 text-center">
        <div className="inline-flex items-center gap-3 glass-panel rounded-full px-5 py-2">
          <Bot className="h-4 w-4 text-gold" />
          <span className="text-xs tracking-[0.3em] uppercase text-ivory/80">
            Concierge · online
          </span>
        </div>
        <h1 className="font-display text-5xl md:text-7xl text-ivory mt-8 leading-none">
          Ask us <span className="italic text-gold">anything.</span>
        </h1>
      </section>

      <section className="container mx-auto px-6 pb-32 max-w-2xl">
        <div className="glass-panel rounded-4xl p-6 flex flex-col h-[60vh]">
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            <AnimatePresence initial={false}>
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-3xl px-5 py-3 ${
                      m.role === "user"
                        ? "bg-gradient-to-br from-gold-soft via-gold to-gold-deep text-onyx"
                        : "bg-onyx/60 border border-gold/20 text-ivory"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {typing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-onyx/60 border border-gold/20 rounded-3xl px-5 py-3 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                      className="h-2 w-2 rounded-full bg-gold"
                    />
                  ))}
                </div>
              </motion.div>
            )}
            <div ref={endRef} />
          </div>

          <div className="pt-4 border-t border-gold/20 mt-4">
            <div className="flex gap-2 overflow-x-auto pb-3">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="flex-shrink-0 rounded-full border border-gold/30 px-4 py-1.5 text-xs text-ivory/80 hover:bg-gold/10 hover:text-gold transition"
                >
                  <Sparkles className="inline h-3 w-3 mr-1" /> {s}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Type your question…"
                className="flex-1 rounded-full bg-onyx/60 border border-gold/20 px-5 py-3 text-ivory focus:outline-none focus:border-gold"
              />
              <button
                onClick={() => send()}
                className="rounded-full bg-gradient-to-br from-gold-soft via-gold to-gold-deep px-5 text-onyx shadow-gold"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
