import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  X,
  MapPin,
  Clock,
  Utensils,
  CreditCard,
  QrCode,
  Truck,
  ShoppingBag,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";
import { cartStore, orderStore, OrderRecord, useCart } from "@/lib/cartStore";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  couponCode: string;
  discountAmount: number;
  deliveryFee: number;
  gstAmount: number;
  grandTotal: number;
  onOrderSuccess: (orderId: string) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  couponCode,
  discountAmount,
  deliveryFee,
  gstAmount,
  grandTotal,
  onOrderSuccess,
}: CheckoutModalProps) {
  const { items, subtotal, clearCart } = useCart();
  const [fulfillment, setFulfillment] = useState<"delivery" | "takeaway" | "dinein">("delivery");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [isProcessing, setIsProcessing] = useState(false);

  // Form Fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [instructions, setInstructions] = useState("");
  const [pickupTime, setPickupTime] = useState("20 Minutes");
  const [tableNo, setTableNo] = useState("T04");
  const [guests, setGuests] = useState("2 Guests");

  if (!isOpen) return null;

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate Razorpay / UPI gateway delay

    const orderId = "CC-" + Math.floor(100000 + Math.random() * 900000);
    const newOrder: OrderRecord = {
      id: orderId,
      items,
      fulfillment,
      customer: {
        name,
        phone,
        email,
        address: fulfillment === "delivery" ? address : undefined,
        landmark: fulfillment === "delivery" ? landmark : undefined,
        instructions: fulfillment === "delivery" ? instructions : undefined,
        pickupTime: fulfillment === "takeaway" ? pickupTime : undefined,
        tableNo: fulfillment === "dinein" ? tableNo : undefined,
        guests: fulfillment === "dinein" ? guests : undefined,
      },
      paymentMethod,
      subtotal,
      discount: discountAmount,
      deliveryFee: fulfillment === "delivery" ? deliveryFee : 0,
      gst: gstAmount,
      grandTotal: fulfillment === "delivery" ? grandTotal : grandTotal - deliveryFee,
      couponCode: couponCode || undefined,
      createdAt: new Date().toISOString(),
      status: "received",
    };

    // Save order to store
    orderStore.saveOrder(newOrder);

    // 1. Send automatic background email notification to nprathamesh519@gmail.com
    fetch("https://formsubmit.co/ajax/nprathamesh519@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `🏰 NEW FOOD ORDER #${orderId} - ${fulfillment.toUpperCase()}`,
        _template: "table",
        "Order ID": orderId,
        "Fulfillment Mode": fulfillment.toUpperCase(),
        "Customer Name": name,
        "Customer Phone": phone,
        "Customer Email": email || "N/A",
        "Delivery Address": fulfillment === "delivery" ? address : "N/A",
        Landmark: fulfillment === "delivery" ? landmark || "N/A" : "N/A",
        "Pickup Time": fulfillment === "takeaway" ? pickupTime : "N/A",
        "Table No": fulfillment === "dinein" ? tableNo : "N/A",
        "Payment Method": paymentMethod.toUpperCase(),
        "Item Count": items.length,
        "Grand Total": `₹${newOrder.grandTotal}`,
        "Ordered Items": items.map((i) => `${i.quantity}x ${i.name} (${i.priceStr})`).join(", "),
      }),
    }).catch((err) => console.warn("Email dispatch notification:", err));

    // 2. Format WhatsApp Message and Auto-Open WhatsApp
    const itemListText = items.map((i) => `• ${i.quantity}x ${i.name} (${i.priceStr})`).join("\n");
    const waText =
      `🏰 *NEW FOOD ORDER - CLASSY CASTLE*\n` +
      `*Order ID:* #${orderId}\n` +
      `*Mode:* ${fulfillment.toUpperCase()}\n\n` +
      `👤 *Customer Details:*\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      (email ? `Email: ${email}\n` : "") +
      (fulfillment === "delivery"
        ? `Address: ${address}\n` + (landmark ? `Landmark: ${landmark}\n` : "")
        : "") +
      (fulfillment === "takeaway" ? `Pickup Time: ${pickupTime}\n` : "") +
      (fulfillment === "dinein" ? `Table: ${tableNo} (${guests})\n` : "") +
      `\n🍛 *Items Ordered:*\n${itemListText}\n\n` +
      `💰 *Grand Total:* ₹${newOrder.grandTotal} (${paymentMethod.toUpperCase()})`;

    const waUrl = `https://wa.me/?text=${encodeURIComponent(waText)}`;
    window.open(waUrl, "_blank");

    // Clear cart & finish processing
    cartStore.clearCart();
    setIsProcessing(false);

    // Trigger golden celebration confetti
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.4 },
      colors: ["#D4AF37", "#F0D78C", "#FFFFFF"],
    });

    onOrderSuccess(orderId);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl glass-panel rounded-3xl p-6 md:p-8 my-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Header */}
          <div className="flex items-center justify-between border-b border-gold/20 pb-4">
            <div>
              <div className="eyebrow flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                Classy Castle Checkout
              </div>
              <h2 className="font-display text-2xl text-ivory mt-0.5">Complete Your Order</h2>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 text-ivory/60 hover:bg-gold/10 hover:text-gold transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmitOrder} className="mt-6 space-y-6">
            {/* Fulfillment Selector */}
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                Select Order Mode
              </label>
              <div className="mt-2 grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFulfillment("delivery")}
                  className={
                    "flex flex-col items-center justify-center p-3 rounded-2xl border transition text-xs font-medium gap-1.5 " +
                    (fulfillment === "delivery"
                      ? "bg-gold text-onyx border-gold shadow-[0_4px_20px_-4px_var(--gold)]"
                      : "bg-onyx/50 border-gold/25 text-ivory/70 hover:border-gold/50")
                  }
                >
                  <Truck className="h-5 w-5" />
                  <span>🛵 Delivery</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment("takeaway")}
                  className={
                    "flex flex-col items-center justify-center p-3 rounded-2xl border transition text-xs font-medium gap-1.5 " +
                    (fulfillment === "takeaway"
                      ? "bg-gold text-onyx border-gold shadow-[0_4px_20px_-4px_var(--gold)]"
                      : "bg-onyx/50 border-gold/25 text-ivory/70 hover:border-gold/50")
                  }
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>🥡 Takeaway</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment("dinein")}
                  className={
                    "flex flex-col items-center justify-center p-3 rounded-2xl border transition text-xs font-medium gap-1.5 " +
                    (fulfillment === "dinein"
                      ? "bg-gold text-onyx border-gold shadow-[0_4px_20px_-4px_var(--gold)]"
                      : "bg-onyx/50 border-gold/25 text-ivory/70 hover:border-gold/50")
                  }
                >
                  <Utensils className="h-5 w-5" />
                  <span>🍽️ Dine-In</span>
                </button>
              </div>
            </div>

            {/* Customer Details */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>

              {/* Delivery Specific Fields */}
              {fulfillment === "delivery" && (
                <div className="space-y-3">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                      Delivery Address *
                    </label>
                    <textarea
                      required
                      rows={2}
                      placeholder="House/Flat No., Building, Street Name, Kharadi, Pune"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                        Landmark
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Near Riverdale Suites"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                        Instructions
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Leave with security / Ring bell"
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory placeholder:text-ivory/30 focus:border-gold focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Takeaway Fields */}
              {fulfillment === "takeaway" && (
                <div>
                  <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                    Preferred Pickup Time
                  </label>
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                  >
                    <option>15 Minutes (Ready Fast)</option>
                    <option>20 Minutes (Standard)</option>
                    <option>30 Minutes</option>
                    <option>45 Minutes</option>
                  </select>
                </div>
              )}

              {/* Dine-In Fields */}
              {fulfillment === "dinein" && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                      Table Number
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. T04 or Grand Hall"
                      value={tableNo}
                      onChange={(e) => setTableNo(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-[0.2em] text-ivory/60">
                      Guests
                    </label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-gold/25 bg-onyx/70 px-4 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>4 Guests</option>
                      <option>6 Guests</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Payment Options */}
            <div>
              <label className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">
                Payment Option
              </label>
              <div className="mt-2 space-y-2">
                <label className="flex items-center justify-between p-3 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer hover:border-gold/50 transition">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "upi"}
                      onChange={() => setPaymentMethod("upi")}
                      className="accent-gold"
                    />
                    <QrCode className="h-5 w-5 text-gold" />
                    <div>
                      <div className="text-xs font-medium text-ivory">
                        UPI / Google Pay / PhonePe / Paytm
                      </div>
                      <div className="text-[10px] text-ivory/50">Instant 0% extra fee checkout</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-gold border border-gold/30 px-2 py-0.5 rounded-full">
                    Recommended
                  </span>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer hover:border-gold/50 transition">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                      className="accent-gold"
                    />
                    <CreditCard className="h-5 w-5 text-gold" />
                    <div>
                      <div className="text-xs font-medium text-ivory">
                        Credit / Debit Card (Razorpay)
                      </div>
                      <div className="text-[10px] text-ivory/50">Visa, Mastercard, RuPay</div>
                    </div>
                  </div>
                </label>

                <label className="flex items-center justify-between p-3 rounded-xl border border-gold/20 bg-onyx/40 cursor-pointer hover:border-gold/50 transition">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="accent-gold"
                    />
                    <CheckCircle2 className="h-5 w-5 text-gold" />
                    <div>
                      <div className="text-xs font-medium text-ivory">
                        {fulfillment === "delivery" ? "Cash on Delivery" : "Pay at Counter / Table"}
                      </div>
                      <div className="text-[10px] text-ivory/50">Pay when food arrives</div>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Bill Summary */}
            <div className="rounded-2xl border border-gold/20 bg-onyx/60 p-4 space-y-2 text-xs">
              <div className="flex justify-between text-ivory/60">
                <span>Subtotal ({items.length} items)</span>
                <span>₹{subtotal}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-medium">
                  <span>Discount ({couponCode})</span>
                  <span>-₹{discountAmount}</span>
                </div>
              )}
              {fulfillment === "delivery" && (
                <div className="flex justify-between text-ivory/60">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
              )}
              <div className="flex justify-between text-ivory/60">
                <span>GST (5%)</span>
                <span>₹{gstAmount}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gold/15 text-sm font-semibold text-ivory">
                <span>Grand Total</span>
                <span className="text-gold-shine">
                  ₹{fulfillment === "delivery" ? grandTotal : Math.max(0, grandTotal - deliveryFee)}
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isProcessing || !name || !phone || (fulfillment === "delivery" && !address)}
              className="btn-gold w-full py-4 text-sm flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Lock className="h-4 w-4" />
              {isProcessing
                ? "Processing Secure Payment..."
                : `Pay ₹${fulfillment === "delivery" ? grandTotal : Math.max(0, grandTotal - deliveryFee)} & Place Order`}
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
