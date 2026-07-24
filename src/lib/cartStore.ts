import { useState, useEffect } from "react";

export interface CustomizationOptions {
  extraCheese?: boolean;
  extraButter?: boolean;
  extraPaneer?: boolean;
  spiceLevel?: "Mild" | "Medium" | "Extra Spicy";
  notes?: string;
}

export interface CartItem {
  id: string;
  name: string;
  priceNum: number;
  priceStr: string;
  category: string;
  quantity: number;
  customization?: CustomizationOptions;
  tag?: string;
}

export interface OrderRecord {
  id: string;
  items: CartItem[];
  fulfillment: "delivery" | "takeaway" | "dinein";
  customer: {
    name: string;
    phone: string;
    email?: string;
    address?: string;
    landmark?: string;
    instructions?: string;
    pickupTime?: string;
    tableNo?: string;
    guests?: string;
  };
  paymentMethod: "upi" | "card" | "cod";
  subtotal: number;
  discount: number;
  deliveryFee: number;
  gst: number;
  grandTotal: number;
  couponCode?: string;
  createdAt: string;
  status: "received" | "preparing" | "cooking" | "packed" | "out_for_delivery" | "delivered";
}

const STORAGE_KEY_CART = "classy_castle_cart_v1";
const STORAGE_KEY_ORDERS = "classy_castle_orders_v1";

let cartState: CartItem[] = [];
let listeners: Array<() => void> = [];
let isInitialized = false;

function initCartFromStorage() {
  if (isInitialized || typeof window === "undefined") return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CART);
    if (raw) cartState = JSON.parse(raw);
  } catch {
    cartState = [];
  }
  isInitialized = true;
}

function notify() {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY_CART, JSON.stringify(cartState));
    } catch {
      // Ignore
    }
  }
  listeners.forEach((l) => l());
}

export const cartStore = {
  getCart(): CartItem[] {
    initCartFromStorage();
    return cartState;
  },

  addItem(item: Omit<CartItem, "id">): void {
    initCartFromStorage();
    const customKey = item.customization ? JSON.stringify(item.customization) : "";
    const existingIndex = cartState.findIndex(
      (c) => c.name === item.name && JSON.stringify(c.customization || {}) === customKey,
    );

    if (existingIndex > -1) {
      cartState[existingIndex].quantity += item.quantity;
    } else {
      const id = item.name.toLowerCase().replace(/[^a-z0-9]/g, "-") + "-" + Date.now();
      cartState.push({ ...item, id });
    }
    notify();
  },

  updateQuantity(id: string, delta: number): void {
    initCartFromStorage();
    const index = cartState.findIndex((c) => c.id === id);
    if (index > -1) {
      cartState[index].quantity += delta;
      if (cartState[index].quantity <= 0) {
        cartState.splice(index, 1);
      }
      notify();
    }
  },

  removeItem(id: string): void {
    initCartFromStorage();
    cartState = cartState.filter((c) => c.id !== id);
    notify();
  },

  clearCart(): void {
    cartState = [];
    notify();
  },

  subscribe(listener: () => void) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },
};

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    initCartFromStorage();
    setItems([...cartStore.getCart()]);
    return cartStore.subscribe(() => {
      setItems([...cartStore.getCart()]);
    });
  }, []);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce((sum, item) => {
    let itemPrice = item.priceNum;
    if (item.customization?.extraCheese) itemPrice += 40;
    if (item.customization?.extraButter) itemPrice += 25;
    if (item.customization?.extraPaneer) itemPrice += 50;
    return sum + itemPrice * item.quantity;
  }, 0);

  return {
    items,
    totalCount,
    subtotal,
    addItem: cartStore.addItem,
    updateQuantity: cartStore.updateQuantity,
    removeItem: cartStore.removeItem,
    clearCart: cartStore.clearCart,
  };
}

export const orderStore = {
  saveOrder(order: OrderRecord): void {
    if (typeof window === "undefined") return;
    try {
      const existing = orderStore.getOrders();
      localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify([order, ...existing]));
    } catch {
      // Ignore
    }
  },

  getOrders(): OrderRecord[] {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ORDERS);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  },

  getOrderById(id: string): OrderRecord | undefined {
    return orderStore.getOrders().find((o) => o.id === id);
  },
};
