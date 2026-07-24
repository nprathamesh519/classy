import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";
import {
  Check,
  Users,
  Calendar,
  Clock,
  Phone,
  Mail,
  MessageSquare,
  Sparkles,
  MapPin,
} from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Reserve a Table — Classy Castle" },
      {
        name: "description",
        content:
          "Book your table at Classy Castle. Enjoy fine dining, curated ambience, and royal hospitality.",
      },
      { property: "og:title", content: "Reserve a Table — Classy Castle" },
      {
        property: "og:description",
        content: "Book your evening at Classy Castle with instant confirmation.",
      },
    ],
  }),
  component: ReservePage,
});

const TARGET_EMAIL = "nprathamesh519@gmail.com";

function ReservePage() {
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    guests: "2 Guests",
    date: new Date().toISOString().split("T")[0],
    time: "19:30",
    occasion: "Just dinner",
    specialRequest: "",
  });

  const getWhatsAppUrl = () => {
    const text =
      `🏰 *NEW TABLE RESERVATION - CLASSY CASTLE*\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `📞 *Phone:* ${form.phone}\n` +
      `📧 *Email:* ${form.email || "N/A"}\n` +
      `👥 *Guests:* ${form.guests}\n` +
      `📅 *Date:* ${form.date}\n` +
      `⏰ *Time:* ${form.time}\n` +
      `🎉 *Occasion:* ${form.occasion}\n` +
      (form.specialRequest ? `📝 *Special Request:* ${form.specialRequest}\n` : "") +
      `\n📬 *Notification:* ${TARGET_EMAIL}`;
    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    setIsSubmitting(true);

    // 1. AUTOMATIC EMAIL DISPATCH: Sends email automatically in background to nprathamesh519@gmail.com
    const emailPromise = fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `🏰 New Table Reservation: ${form.name} (${form.guests})`,
        _template: "table",
        "Customer Name": form.name,
        "Phone Number": form.phone,
        "Customer Email": form.email || "N/A",
        "Number of Guests": form.guests,
        "Reservation Date": form.date,
        "Reservation Time": form.time,
        Occasion: form.occasion,
        "Special Request": form.specialRequest || "None",
        "Target Email": TARGET_EMAIL,
      }),
    }).catch((err) => console.warn("Background auto-email status:", err));

    // 2. Persist in Supabase DB / Edge Function
    const supabasePromise = (async () => {
      try {
        await supabase
          .from("reservations" as never)
          .insert([
            {
              name: form.name,
              phone: form.phone,
              email: form.email,
              guests: form.guests,
              booking_date: form.date,
              booking_time: form.time,
              occasion: form.occasion,
              special_request: form.specialRequest,
              notification_email: TARGET_EMAIL,
            } as never,
          ])
          .catch(() => {});

        await supabase.functions
          .invoke("send-booking-email", {
            body: {
              ...form,
              targetEmail: TARGET_EMAIL,
            },
          })
          .catch(() => {});
      } catch {
        // Safe fallback
      }
    })();

    await Promise.allSettled([emailPromise, supabasePromise]);
    setIsSubmitting(false);

    // 3. AUTOMATICALLY Open WhatsApp with prefilled booking details
    const waUrl = getWhatsAppUrl();
    window.open(waUrl, "_blank");

    // 4. Trigger confirmation screen & celebration effect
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
            eyebrow="Royal Reservation"
            title="Book Your Dining Experience"
            subtitle="Reserve your table at Classy Castle. Instant notification via Email & WhatsApp."
          />

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            {/* Left Info Panel */}
            <div className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-8 md:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

              <div>
                <div className="eyebrow flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-gold" />
                  Royal Dining Experience
                </div>
                <h3 className="mt-4 font-display text-3xl md:text-4xl text-ivory">
                  A Feast Fit for Royalty
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory/70">
                  Step into an extraordinary atmosphere where culinary mastery meets opulent castle
                  aesthetics. Whether it is an intimate date night or a grand family celebration, we
                  ensure every detail is tailored for you.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-4 rounded-xl border border-gold/15 bg-onyx/40 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gold font-medium">
                        Instant SMTP Email Notification
                      </h4>
                      <p className="text-xs text-ivory/60 mt-1">
                        Bookings automatically notify{" "}
                        <span className="text-gold font-mono">{TARGET_EMAIL}</span>.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-xl border border-gold/15 bg-onyx/40 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gold font-medium">
                        WhatsApp Confirmation
                      </h4>
                      <p className="text-xs text-ivory/60 mt-1">
                        Directly opens WhatsApp with pre-filled reservation details for quick
                        confirmation.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 rounded-xl border border-gold/15 bg-onyx/40 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider text-gold font-medium">
                        Location & Hours
                      </h4>
                      <p className="text-xs text-ivory/60 mt-1">
                        Classy Castle, Main Boulevard — Open Daily 11:00 AM to 11:30 PM.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-gold/15 flex items-center justify-between text-xs text-ivory/50">
                <span>Need special arrangements?</span>
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-1.5 text-gold hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" /> Call Concierge
                </a>
              </div>
            </div>

            {/* Right Booking Form Panel */}
            <div className="glass-panel rounded-[2rem] p-8 md:p-10 relative">
              {!confirmed ? (
                <form onSubmit={submit} className="space-y-5">
                  <div className="eyebrow">Reservation Form</div>
                  <div className="font-display text-2xl md:text-3xl text-ivory">
                    Fill Your <span className="text-gold-shine">Booking Details</span>
                  </div>
                  <div className="gold-hairline" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      label="Full Name *"
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={(v) => setForm({ ...form, name: v })}
                    />
                    <FormField
                      label="Phone Number *"
                      placeholder="e.g. +91 98765 43210"
                      type="tel"
                      value={form.phone}
                      onChange={(v) => setForm({ ...form, phone: v })}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      label="Email Address"
                      placeholder="your.email@example.com"
                      type="email"
                      value={form.email}
                      onChange={(v) => setForm({ ...form, email: v })}
                    />
                    <div>
                      <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/60 font-medium">
                        Guests
                      </label>
                      <div className="relative mt-2">
                        <select
                          value={form.guests}
                          onChange={(e) => setForm({ ...form, guests: e.target.value })}
                          className="w-full rounded-xl border border-gold/25 bg-onyx/60 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none appearance-none pr-10"
                        >
                          <option>1 Guest</option>
                          <option>2 Guests</option>
                          <option>3 Guests</option>
                          <option>4 Guests</option>
                          <option>5 Guests</option>
                          <option>6 Guests</option>
                          <option>7-10 Guests (Large Group)</option>
                          <option>10+ Guests (Private Event)</option>
                        </select>
                        <Users className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gold/60 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/60 font-medium">
                        Date *
                      </label>
                      <div className="relative mt-2">
                        <input
                          required
                          type="date"
                          value={form.date}
                          onChange={(e) => setForm({ ...form, date: e.target.value })}
                          className="w-full rounded-xl border border-gold/25 bg-onyx/60 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/60 font-medium">
                        Time *
                      </label>
                      <div className="relative mt-2">
                        <input
                          required
                          type="time"
                          value={form.time}
                          onChange={(e) => setForm({ ...form, time: e.target.value })}
                          className="w-full rounded-xl border border-gold/25 bg-onyx/60 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/60 font-medium">
                      Occasion
                    </label>
                    <select
                      value={form.occasion}
                      onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-gold/25 bg-onyx/60 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      <option>Just dinner</option>
                      <option>Birthday Celebration</option>
                      <option>Anniversary</option>
                      <option>Family Gathering</option>
                      <option>Corporate Event</option>
                      <option>Romantic Date Night</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/60 font-medium">
                      Special Requests / Dietary Preferences
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Window preference, high chair, birthday cake..."
                      value={form.specialRequest}
                      onChange={(e) => setForm({ ...form, specialRequest: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-gold/25 bg-onyx/60 px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || !form.name || !form.phone}
                    className="btn-gold w-full flex items-center justify-center gap-2 py-4 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <MessageSquare className="h-4 w-4" />
                    {isSubmitting ? "Processing Reservation..." : "Book Table & Send to WhatsApp"}
                  </button>
                  <p className="text-[11px] text-center text-ivory/40">
                    Sends email to <span className="text-gold">{TARGET_EMAIL}</span> and opens
                    WhatsApp for instant confirmation.
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8 space-y-5"
                >
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep animate-pulse-glow">
                    <Check className="h-10 w-10 text-onyx" strokeWidth={3} />
                  </div>
                  <div className="eyebrow">Reservation Sent</div>
                  <h3 className="font-display text-4xl text-ivory">
                    Thank You, <span className="italic text-gold-shine">{form.name}</span>!
                  </h3>

                  <div className="rounded-2xl border border-gold/20 bg-onyx/50 p-6 text-left space-y-2 text-sm text-ivory/80">
                    <div className="flex justify-between border-b border-gold/10 pb-2">
                      <span className="text-ivory/50">Guests:</span>
                      <span className="font-semibold text-gold">{form.guests}</span>
                    </div>
                    <div className="flex justify-between border-b border-gold/10 pb-2">
                      <span className="text-ivory/50">Date & Time:</span>
                      <span className="font-semibold text-ivory">
                        {form.date} at {form.time}
                      </span>
                    </div>
                    <div className="flex justify-between border-b border-gold/10 pb-2">
                      <span className="text-ivory/50">Phone:</span>
                      <span className="font-semibold text-ivory">{form.phone}</span>
                    </div>
                    <div className="flex justify-between border-b border-gold/10 pb-2">
                      <span className="text-ivory/50">Occasion:</span>
                      <span className="font-semibold text-ivory">{form.occasion}</span>
                    </div>
                    <div className="flex justify-between pt-1 text-xs">
                      <span className="text-ivory/50">SMTP Email Sent To:</span>
                      <span className="text-gold font-mono">{TARGET_EMAIL}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold flex-1 flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="h-4 w-4" /> Open WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        const info = `🏰 Table Reservation - Classy Castle\nName: ${form.name}\nPhone: ${form.phone}\nGuests: ${form.guests}\nDate: ${form.date} at ${form.time}\nOccasion: ${form.occasion}`;
                        navigator.clipboard.writeText(info);
                        alert("Reservation details copied to clipboard!");
                      }}
                      className="btn-ghost-gold flex-1 flex items-center justify-center gap-2 border-gold/30 hover:border-gold"
                    >
                      Copy Details
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setConfirmed(false);
                      setForm({
                        name: "",
                        phone: "",
                        email: "",
                        guests: "2 Guests",
                        date: new Date().toISOString().split("T")[0],
                        time: "19:30",
                        occasion: "Just dinner",
                        specialRequest: "",
                      });
                    }}
                    className="btn-ghost-gold w-full mt-3"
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
  placeholder = "",
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="text-[10px] tracking-[0.3em] uppercase text-ivory/60 font-medium">
        {label}
      </label>
      <input
        required={label.includes("*")}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-gold/25 bg-onyx/60 px-4 py-3 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 transition-all"
      />
    </div>
  );
}
