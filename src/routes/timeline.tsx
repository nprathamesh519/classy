import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { History, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { PageTransition } from "@/components/PageTransition";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/timeline")({
  head: () => ({
    meta: [
      { title: "My Journey — Classy Castle" },
      {
        name: "description",
        content: "Your private timeline of visits, dishes and moments at Classy Castle.",
      },
      { property: "og:title", content: "My Journey — Classy Castle" },
      {
        property: "og:description",
        content: "Your private timeline of visits, dishes and moments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TimelinePage,
});

type Entry = { id: string; date: string; occasion: string; dish: string; note: string };

const KEY = "cc_timeline";
const seed: Entry[] = [
  {
    id: "1",
    date: "2024-02-14",
    occasion: "Valentine's Day",
    dish: "Royal Galouti Trio",
    note: "He said yes.",
  },
  {
    id: "2",
    date: "2024-08-03",
    occasion: "Anniversary",
    dish: "Castle Signature Bhel",
    note: "Chef sent a candle.",
  },
];

function TimelinePage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [form, setForm] = useState({ date: "", occasion: "", dish: "", note: "" });

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    setEntries(raw ? JSON.parse(raw) : seed);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(KEY, JSON.stringify(entries));
  }, [entries, hydrated]);

  const add = () => {
    if (!form.date || !form.occasion) return;
    setEntries((e) =>
      [{ id: crypto.randomUUID(), ...form }, ...e].sort((a, b) => b.date.localeCompare(a.date)),
    );
    setForm({ date: "", occasion: "", dish: "", note: "" });
  };

  const remove = (id: string) => setEntries((e) => e.filter((x) => x.id !== id));

  return (
    <PageTransition>
      <section className="container mx-auto px-6 pt-32 pb-16 text-center">
        <History className="h-8 w-8 text-gold mx-auto" strokeWidth={1.3} />
        <p className="text-gold tracking-[0.4em] uppercase text-xs mt-4">Memory timeline</p>
        <h1 className="font-display text-6xl md:text-8xl text-ivory mt-6 leading-none">
          Your <span className="italic text-gold">journey</span> <br /> with the Castle.
        </h1>
      </section>

      <section className="container mx-auto px-6 pb-16 max-w-3xl">
        <div className="glass-panel rounded-3xl p-6 grid md:grid-cols-4 gap-3">
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="rounded-xl bg-onyx/60 border border-gold/20 px-4 py-3 text-ivory"
          />
          <input
            placeholder="Occasion"
            value={form.occasion}
            onChange={(e) => setForm({ ...form, occasion: e.target.value })}
            className="rounded-xl bg-onyx/60 border border-gold/20 px-4 py-3 text-ivory"
          />
          <input
            placeholder="Dish"
            value={form.dish}
            onChange={(e) => setForm({ ...form, dish: e.target.value })}
            className="rounded-xl bg-onyx/60 border border-gold/20 px-4 py-3 text-ivory"
          />
          <button
            onClick={add}
            className="rounded-xl bg-gradient-to-br from-gold-soft via-gold to-gold-deep text-onyx font-medium tracking-widest text-xs shadow-gold flex items-center justify-center gap-2"
          >
            <Plus className="h-4 w-4" /> ADD
          </button>
          <input
            placeholder="A little note…"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            className="md:col-span-4 rounded-xl bg-onyx/60 border border-gold/20 px-4 py-3 text-ivory"
          />
        </div>
      </section>

      <section className="container mx-auto px-6 pb-32 max-w-3xl">
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />
          {entries.map((e, i) => (
            <motion.div
              key={e.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="relative pl-16 pb-8"
            >
              <div className="absolute left-4 top-3 h-4 w-4 rounded-full bg-gold shadow-[0_0_20px_var(--gold)]" />
              <div className="glass-panel rounded-2xl p-5 group">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-gold text-sm tracking-widest uppercase">{e.date}</div>
                    <div className="font-display text-2xl text-ivory mt-1">{e.occasion}</div>
                    {e.dish && <div className="text-ivory/70 text-sm mt-1">Ordered: {e.dish}</div>}
                    {e.note && <p className="text-ivory/60 mt-2 italic">"{e.note}"</p>}
                  </div>
                  <button
                    onClick={() => remove(e.id)}
                    className="opacity-0 group-hover:opacity-100 transition text-ivory/40 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
          {entries.length === 0 && hydrated && (
            <p className="text-ivory/40 text-center py-10">
              Your timeline is empty. Add your first visit above.
            </p>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
