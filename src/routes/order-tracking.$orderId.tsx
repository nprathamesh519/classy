import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  ChefHat,
  Flame,
  PackageCheck,
  Bike,
  UtensilsCrossed,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { ParticleField } from "@/components/ParticleField";
import { SectionHeading } from "@/components/SectionHeading";
import { PageTransition } from "@/components/PageTransition";
import { orderStore, OrderRecord } from "@/lib/cartStore";

export const Route = createFileRoute("/order-tracking/$orderId")({
  head: ({ params }) => ({
    meta: [
      { title: `Live Order Tracking #${params.orderId} — Classy Castle` },
      {
        name: "description",
        content: `Track your Classy Castle food order #${params.orderId} in real-time.`,
      },
    ],
  }),
  component: OrderTrackingPage,
});

const STAGES = [
  {
    key: "received",
    label: "Order Received",
    desc: "Sent to Classy Castle Kitchen",
    icon: CheckCircle,
  },
  {
    key: "preparing",
    label: "Chef Preparing",
    desc: "Fresh ingredients selected by Chef",
    icon: ChefHat,
  },
  {
    key: "cooking",
    label: "Cooking on Flames",
    desc: "Wok & Tandoori cooking in progress",
    icon: Flame,
  },
  {
    key: "packed",
    label: "Packed & Sealed",
    desc: "Eco-friendly thermal food packing",
    icon: PackageCheck,
  },
  {
    key: "out_for_delivery",
    label: "Out For Delivery",
    desc: "Delivery executive on the way",
    icon: Bike,
  },
  {
    key: "delivered",
    label: "Delivered",
    desc: "Bon Appétit! Enjoy your royal meal",
    icon: UtensilsCrossed,
  },
];

function OrderTrackingPage() {
  const { orderId } = Route.useParams();
  const [order, setOrder] = useState<OrderRecord | undefined>(undefined);
  const [currentStageIndex, setCurrentStageIndex] = useState(1); // Default preparing

  useEffect(() => {
    const fetched = orderStore.getOrderById(orderId);
    setOrder(fetched);

    // Simulate step-by-step order progress timeline
    const timer1 = setTimeout(() => setCurrentStageIndex(2), 5000); // Cooking
    const timer2 = setTimeout(() => setCurrentStageIndex(3), 12000); // Packed
    const timer3 = setTimeout(() => setCurrentStageIndex(4), 20000); // Out for delivery

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [orderId]);

  return (
    <PageTransition>
      <main className="relative min-h-screen pb-40 pt-32">
        <ParticleField count={30} />
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-6 flex items-center justify-between">
            <Link
              to="/order"
              className="inline-flex items-center gap-2 text-xs text-gold hover:underline"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Online Menu
            </Link>

            <span className="flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-mono text-gold">
              <Sparkles className="h-3 w-3" /> Order ID: #{orderId}
            </span>
          </div>

          <SectionHeading
            eyebrow="Live Order Status"
            title="Tracking Your Feast"
            subtitle="Watch your meal progression in real-time as our chefs craft your dish."
          />

          {/* Main Status & Countdown Card */}
          <div className="mt-10 glass-panel rounded-3xl p-8 text-center relative overflow-hidden">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl pointer-events-none" />

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft via-gold to-gold-deep animate-pulse-glow">
              <Clock className="h-10 w-10 text-onyx" />
            </div>

            <h3 className="mt-4 font-display text-3xl text-ivory">
              Estimated Time: <span className="text-gold-shine">25 Mins</span>
            </h3>
            <p className="mt-1 text-xs text-ivory/60">
              {currentStageIndex < 4
                ? "Chef is actively preparing your order."
                : "Your delivery driver is on the way!"}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-gold/20 bg-onyx/50 px-4 py-2 text-xs text-gold">
              <span>Status:</span>
              <span className="font-semibold uppercase tracking-wider">
                {STAGES[currentStageIndex].label}
              </span>
            </div>
          </div>

          {/* Animated Timeline */}
          <div className="mt-10 glass-panel rounded-3xl p-8">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold mb-6">
              Order Timeline
            </h4>

            <div className="relative space-y-8 before:absolute before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gold/20">
              {STAGES.map((stage, idx) => {
                const isPassed = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                const Icon = stage.icon;

                return (
                  <div key={stage.key} className="relative flex items-start gap-4">
                    <div
                      className={
                        "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all " +
                        (isCurrent
                          ? "bg-gold text-onyx border-gold shadow-[0_0_20px_var(--gold)] scale-110"
                          : isPassed
                            ? "bg-gold/20 border-gold text-gold"
                            : "bg-onyx/80 border-ivory/20 text-ivory/30")
                      }
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="pt-1">
                      <h5
                        className={
                          "text-sm font-semibold transition " +
                          (isPassed ? "text-ivory" : "text-ivory/40")
                        }
                      >
                        {stage.label}
                      </h5>
                      <p className="text-xs text-ivory/50 mt-0.5">{stage.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Details Summary Card */}
          {order && (
            <div className="mt-10 glass-panel rounded-3xl p-8 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold border-b border-gold/15 pb-3">
                Order Summary
              </h4>

              <div className="space-y-2">
                {order.items.map((it) => (
                  <div key={it.id} className="flex justify-between text-xs text-ivory/80">
                    <span>
                      {it.quantity}x {it.name}
                    </span>
                    <span className="font-mono text-gold">{it.priceStr}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gold/15 flex justify-between text-sm font-bold text-ivory">
                <span>Grand Total Paid ({order.paymentMethod.toUpperCase()})</span>
                <span className="text-gold-shine">₹{order.grandTotal}</span>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+917377877873"
                  className="btn-gold flex-1 flex items-center justify-center gap-2 text-xs"
                >
                  <Phone className="h-4 w-4" /> Call Kitchen Hotline
                </a>
                <Link to="/order" className="btn-ghost-gold flex-1 text-center text-xs">
                  Place Another Order
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </PageTransition>
  );
}
