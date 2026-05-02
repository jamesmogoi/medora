"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ChevronRight } from "lucide-react";

// Mock cart items — in production from your cart context/Neon DB
const initialItems = [
  {
    id: 1,
    name: "The Shopper Tote",
    subtitle: "Canvas Olive",
    price: 12500,
    qty: 1,
    image: "/images/649884742_18064406753664763_4398335015813466686_n.webp",
    slug: "shopper-tote-olive",
  },
  {
    id: 2,
    name: "The Lune Bag",
    subtitle: "Canvas Brown",
    price: 9800,
    qty: 1,
    image: "/images/656808659_18571762201059648_1279450199124304293_n.jpg",
    slug: "lune-bag-brown",
  },
];

// Hardcoded for now — move to Neon DB later
const VALID_CODES: Record<string, number> = {
  MEDORA10: 10,
  LAUNCH20: 20,
  NAIROBI15: 15,
  VIP30: 30,
};

export default function CartPage() {
  const [items, setItems] = useState(initialItems);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<{
    code: string;
    percent: number;
  } | null>(null);
  const [codeError, setCodeError] = useState("");

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = applied ? Math.round((subtotal * applied.percent) / 100) : 0;
  const total = subtotal - discount;

  const removeItem = (id: number) => setItems(items.filter((i) => i.id !== id));

  const updateQty = (id: number, qty: number) => {
    if (qty < 1) return removeItem(id);
    setItems(items.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const applyCode = () => {
    const percent = VALID_CODES[code.toUpperCase()];
    if (percent) {
      setApplied({ code: code.toUpperCase(), percent });
      setCodeError("");
    } else {
      setCodeError("Invalid discount code");
      setApplied(null);
    }
  };

  if (items.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1
          style={{ fontFamily: "var(--font-serif)" }}
          className="text-3xl tracking-[0.1em] uppercase mb-6"
        >
          Your Bag is Empty
        </h1>
        <p className="text-[11px] tracking-widest uppercase text-[#9A9189] mb-10">
          Discover the collection
        </p>
        <Link
          href="/shop"
          className="text-[10px] tracking-[0.3em] uppercase border border-[#1C1A18] px-10 py-3.5 hover:bg-[#1C1A18] hover:text-[#F7F5F2] transition-all duration-300"
        >
          Shop Now
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <h1
        style={{ fontFamily: "var(--font-serif)" }}
        className="text-2xl tracking-[0.1em] uppercase mb-10"
      >
        Your Bag ({items.length})
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-12">
        {/* LEFT — Items */}
        <div>
          {/* Column headers */}
          <div className="hidden md:grid grid-cols-[1fr_auto_auto] gap-6 pb-4 border-b border-[#E0D9D0]">
            <p className="text-[9px] tracking-[0.3em] uppercase text-[#9A9189]">
              Product
            </p>
            <p className="text-[9px] tracking-[0.3em] uppercase text-[#9A9189]">
              Qty
            </p>
            <p className="text-[9px] tracking-[0.3em] uppercase text-[#9A9189]">
              Total
            </p>
          </div>

          {/* Items */}
          {items.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-[80px_1fr] md:grid-cols-[80px_1fr_auto_auto] gap-4 md:gap-6 py-6 border-b border-[#E0D9D0] items-start"
            >
              {/* Image */}
              <Link href={`/product/${item.slug}`}>
                <div className="relative w-20 aspect-[4/5] bg-[#EDE8E0] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </Link>

              {/* Name */}
              <div>
                <p className="text-[11px] tracking-[0.15em] uppercase text-[#1C1A18]">
                  {item.name}
                </p>
                <p className="text-[10px] text-[#9A9189] mt-1">
                  {item.subtitle}
                </p>
                <p className="text-[10px] tracking-wider text-[#1C1A18] mt-2 md:hidden">
                  KSh {(item.price * item.qty).toLocaleString()}
                </p>
                <button
                  onClick={() => removeItem(item.id)}
                  className="mt-3 text-[9px] tracking-widest uppercase text-[#9A9189] hover:text-[#1C1A18] transition-colors flex items-center gap-1"
                >
                  <X size={10} /> Remove
                </button>
              </div>

              {/* Qty */}
              <div className="hidden md:flex items-center border border-[#E0D9D0] h-8">
                <button
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  className="w-8 h-full flex items-center justify-center text-[#9A9189] hover:text-[#1C1A18] text-sm"
                >
                  −
                </button>
                <span className="w-8 text-center text-[11px] tracking-wider">
                  {item.qty}
                </span>
                <button
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  className="w-8 h-full flex items-center justify-center text-[#9A9189] hover:text-[#1C1A18] text-sm"
                >
                  +
                </button>
              </div>

              {/* Price */}
              <p className="hidden md:block text-[11px] tracking-wider text-[#1C1A18] pt-0.5">
                KSh {(item.price * item.qty).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* RIGHT — Summary */}
        <div>
          <div className="border border-[#E0D9D0] p-6">
            <p className="text-[9px] tracking-[0.3em] uppercase text-[#9A9189] mb-6">
              Order Summary
            </p>

            {/* Subtotal */}
            <div className="flex justify-between mb-3">
              <span className="text-[11px] tracking-wider uppercase text-[#9A9189]">
                Subtotal
              </span>
              <span className="text-[11px] tracking-wider text-[#1C1A18]">
                KSh {subtotal.toLocaleString()}
              </span>
            </div>

            {/* Discount */}
            {applied && (
              <div className="flex justify-between mb-3">
                <span className="text-[11px] tracking-wider uppercase text-[#4A5240]">
                  {applied.code} (−{applied.percent}%)
                </span>
                <span className="text-[11px] tracking-wider text-[#4A5240]">
                  −KSh {discount.toLocaleString()}
                </span>
              </div>
            )}

            {/* Shipping */}
            <div className="flex justify-between mb-6">
              <span className="text-[11px] tracking-wider uppercase text-[#9A9189]">
                Delivery
              </span>
              <span className="text-[11px] tracking-wider text-[#1C1A18]">
                {total >= 10000 ? "Free" : "KSh 500"}
              </span>
            </div>

            <div className="border-t border-[#E0D9D0] pt-4 mb-6">
              <div className="flex justify-between">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#1C1A18]">
                  Total
                </span>
                <span className="text-[13px] tracking-wider text-[#1C1A18]">
                  KSh {(total < 10000 ? total + 500 : total).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Discount Code */}
            <div className="mb-6">
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#9A9189] mb-3">
                Discount Code
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    setCodeError("");
                  }}
                  placeholder="Enter code"
                  className="flex-1 bg-transparent border border-[#E0D9D0] px-3 py-2.5 text-[11px] tracking-wider text-[#1C1A18] placeholder:text-[#9A9189] outline-none focus:border-[#1C1A18] transition-colors uppercase"
                />
                <button
                  onClick={applyCode}
                  className="px-4 text-[9px] tracking-[0.2em] uppercase border border-[#1C1A18] text-[#1C1A18] hover:bg-[#1C1A18] hover:text-[#F7F5F2] transition-all duration-200"
                >
                  Apply
                </button>
              </div>
              {codeError && (
                <p className="text-[10px] text-[#5C2D35] mt-2 tracking-wider">
                  {codeError}
                </p>
              )}
              {applied && (
                <p className="text-[10px] text-[#4A5240] mt-2 tracking-wider">
                  ✦ {applied.percent}% discount applied
                </p>
              )}
            </div>

            {/* Checkout */}
            <button className="w-full bg-[#1C1A18] text-[#F7F5F2] py-4 text-[10px] tracking-[0.3em] uppercase hover:bg-[#4A5240] transition-colors duration-300 flex items-center justify-center gap-2">
              Proceed to Checkout <ChevronRight size={13} />
            </button>

            <p className="text-center text-[9px] tracking-widest uppercase text-[#9A9189] mt-4">
              Secure checkout · M-Pesa · Visa · Mastercard
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
