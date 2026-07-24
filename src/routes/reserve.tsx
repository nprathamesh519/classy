import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";
import { Check, Users } from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Reserve a Table — Classy Castle" },
      {
        name: "description",
        content: "Book your table at Classy Castle. Choose your seat on our interactive map.",
      },
      { property: "og:title", content: "Reserve a Table — Classy Castle" },
      { property: "og:description", content: "Interactive seating map. Book your evening." },
    ],
  }),
  component: ReservePage,
});

type Table = { id: string; x: number; y: number; seats: number; taken?: boolean };

const tables: Table[] = [
  { id: "T01", x: 18, y: 22, seats: 2 },
  { id: "T02", x: 34, y: 22, seats: 4, taken: true },
  { id: "T03", x: 50, y: 22, seats: 2 },
  { id: "T04", x: 66, y: 22, seats: 4 },
  { id: "T05", x: 82, y: 22, seats: 2 },
  { id: "T06", x: 18, y: 55, seats: 6 },
  { id: "T07", x: 42, y: 55, seats: 8, taken: true },
  { id: "T08", x: 70, y: 55, seats: 6 },
  { id: "T09", x: 30, y: 82, seats: 4 },
  { id: "T10", x: 58, y: 82, seats: 4 },
];

function ReservePage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", date: "", time: "", occasion: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setConfirmed(true);
    confetti({
      particleCount: 160,
      spread: 90,
      origin: { y: 0.35 },
      colors: ["#D4AF37", "#F0D78C", "#FFFFFF"],
    });
  };

  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={30} />
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Interactive Seating"
            title="Choose your throne"
            subtitle="Tap a glowing table. It's yours for the evening."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            {/* Floor plan */}
            <div className="glass-panel rounded-[2rem] p-6 relative">
              <div className="relative aspect-[4/3] w-full rounded-2xl bg-gradient-to-b from-onyx to-background overflow-hidden">
                <div className="absolute inset-4 rounded-xl border border-gold/20" />
                {/* Zones labels */}
                <div className="absolute left-4 top-3 text-[9px] tracking-[0.3em] uppercase text-gold/50">
                  Window Row
                </div>
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[9px] tracking-[0.3em] uppercase text-gold/50 [writing-mode:vertical-rl]">
                  Grand Hall
                </div>
                <div className="absolute right-4 bottom-3 text-[9px] tracking-[0.3em] uppercase text-gold/50">
                  Kitchen View
                </div>
                {tables.map((t) => {
                  const isSelected = selected === t.id;
                  return (
                    <button
                      key={t.id}
                      disabled={t.taken}
                      onClick={() => setSelected(t.id)}
                      className={
                        "absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center rounded-2xl transition-all duration-500 " +
                        (t.taken
                          ? "opacity-30 cursor-not-allowed border border-ivory/20"
                          : isSelected
                            ? "bg-gradient-to-br from-gold-soft to-gold-deep text-onyx scale-110 shadow-[0_0_50px_var(--gold)]"
                            : "border border-gold/40 hover:border-gold hover:bg-gold/10 hover:scale-105")
                      }
                      style={{
                        left: `${t.x}%`,
                        top: `${t.y}%`,
                        width: `${28 + t.seats * 3}px`,
                        height: `${28 + t.seats * 3}px`,
                      }}
                    >
                      <span className="text-[10px] font-semibold tracking-wider">{t.id}</span>
                      <span className="flex items-center gap-0.5 text-[9px] opacity-80">
                        <Users className="h-2.5 w-2.5" />
                        {t.seats}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-[10px] tracking-widest uppercase text-ivory/50">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full border border-gold/60" /> Available
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-gold" /> Selected
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full border border-ivory/30 opacity-40" /> Taken
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="glass-panel rounded-[2rem] p-8">
              {!confirmed ? (
                <form onSubmit={submit} className="space-y-5">
                  <div className="eyebrow">Booking Details</div>
                  <div className="font-display text-3xl">
                    {selected ? (
                      <>
                        Table <span className="text-gold-shine">{selected}</span>
                      </>
                    ) : (
                      "Select a table"
                    )}
                  </div>
                  <div className="gold-hairline" />

                  <FormField
                    label="Name"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                  />
                  <FormField
                    label="Phone"
                    value={form.phone}
                    onChange={(v) => setForm({ ...form, phone: v })}
                    type="tel"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      label="Date"
                      value={form.date}
                      onChange={(v) => setForm({ ...form, date: v })}
                      type="date"
                    />
                    <FormField
                      label="Time"
                      value={form.time}
                      onChange={(v) => setForm({ ...form, time: v })}
                      type="time"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/50">
                      Occasion
                    </label>
                    <select
                      value={form.occasion}
                      onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-gold/25 bg-onyx/60 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      <option value="">Just dinner</option>
                      <option>Birthday</option>
                      <option>Anniversary</option>
                      <option>Family gathering</option>
                      <option>Corporate</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={!selected || !form.name || !form.phone}
                    className="btn-gold w-full disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Confirm Reservation
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep animate-pulse-glow">
                    <Check className="h-10 w-10 text-onyx" strokeWidth={3} />
                  </div>
                  <div className="eyebrow mb-3">Reserved</div>
                  <h3 className="font-display text-4xl">
                    See you soon, <span className="italic text-gold-shine">{form.name}</span>
                  </h3>
                  <p className="mt-4 text-ivory/60">
                    Table <span className="text-gold">{selected}</span> on {form.date} at{" "}
                    {form.time}.
                  </p>
                  <p className="mt-2 text-sm text-ivory/50">
                    A confirmation has been sent to {form.phone}.
                  </p>
                  <button
                    onClick={() => {
                      setConfirmed(false);
                      setSelected(null);
                      setForm({ name: "", phone: "", date: "", time: "", occasion: "" });
                    }}
                    className="btn-ghost-gold mt-8"
                  >
                    Make another booking
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}

function FormField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/50">{label}</label>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-gold/25 bg-onyx/60 px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40"
      />
    </div>
  );
}
