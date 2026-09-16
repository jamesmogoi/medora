"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const allProducts = [
  {
    name: "The Shopper Tote",
    subtitle: "Canvas Olive",
    price: "KSh 12,500",
    tag: "NEW",
    slug: "shopper-tote-olive",
    category: "totes",
    image: "/images/649884742_18064406753664763_4398335015813466686_n.webp",
  },
  {
    name: "The Shopper Tote",
    subtitle: "Canvas Tan",
    price: "KSh 12,500",
    tag: "NEW",
    slug: "shopper-tote-tan",
    category: "totes",
    image: "/images/649974427_18064406882664763_8557517358666962462_n.webp",
  },
  {
    name: "The Lune Bag",
    subtitle: "Canvas Brown",
    price: "KSh 9,800",
    tag: "NEW",
    slug: "lune-bag-brown",
    category: "shoulder",
    image: "/images/656808659_18571762201059648_1279450199124304293_n.jpg",
  },
  {
    name: "The Mini",
    subtitle: "Canvas Cream",
    price: "KSh 7,500",
    tag: "NEW",
    slug: "mini-cream",
    category: "mini",
    image: "/images/657352778_18067171463664763_958173992095350757_n.webp",
  },
  {
    name: "The Crossbody",
    subtitle: "Canvas Burgundy",
    price: "KSh 8,900",
    tag: "NEW",
    slug: "crossbody-burgundy",
    category: "crossbody",
    image: "/images/657712903_18066619391664763_1027834147411597988_n.webp",
  },
  {
    name: "The Bucket",
    subtitle: "Canvas Sand",
    price: "KSh 11,000",
    tag: "NEW",
    slug: "bucket-sand",
    category: "totes",
    image: "/images/655209894_18066498959664763_464052593470235368_n.webp",
  },
  {
    name: "The Shoulder",
    subtitle: "Canvas Olive",
    price: "KSh 10,500",
    tag: "NEW",
    slug: "shoulder-olive",
    category: "shoulder",
    image: "/images/655996484_18066500891664763_3862381845432768320_n.webp",
  },
  {
    name: "The Mini Lune",
    subtitle: "Canvas Tan",
    price: "KSh 6,500",
    tag: "NEW",
    slug: "mini-lune-tan",
    category: "mini",
    image: "/images/656295640_18066529355664763_5942453411379469672_n.webp",
  },
  {
    name: "The Fold",
    subtitle: "Canvas Cream",
    price: "KSh 8,200",
    tag: "NEW",
    slug: "fold-cream",
    category: "crossbody",
    image: "/images/656529549_18066521849664763_2002684349090437779_n.webp",
  },
  {
    name: "The Zip Tote",
    subtitle: "Canvas Brown",
    price: "KSh 13,000",
    tag: "NEW",
    slug: "zip-tote-brown",
    category: "totes",
    image: "/images/657589281_18067167959664763_7142667429570300619_n.webp",
  },
  {
    name: "The Day Bag",
    subtitle: "Canvas Olive",
    price: "KSh 9,200",
    tag: "NEW",
    slug: "day-bag-olive",
    category: "shoulder",
    image: "/images/657785433_18066498785664763_1336944994377339535_n.webp",
  },
  {
    name: "The Evening",
    subtitle: "Canvas Black",
    price: "KSh 7,800",
    tag: "NEW",
    slug: "evening-black",
    category: "mini",
    image: "/images/658188558_18066520925664763_4353368500357800790_n.webp",
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Totes", value: "totes" },
  { label: "Shoulder Bags", value: "shoulder" },
  { label: "Crossbody", value: "crossbody" },
  { label: "Mini Bags", value: "mini" },
];

export default function ShopPage() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all"
      ? allProducts
      : allProducts.filter((p) => p.category === active);

  return (
    <main>
      {/* PAGE HEADER */}
      <div className="border-b border-[#E0D9D0] px-6 py-10 max-w-7xl mx-auto flex items-center justify-between">
        <div>
          <p className="text-[9px] tracking-[0.35em] uppercase text-[#6E665E] mb-2">
            Collection
          </p>
          <h1
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-2xl tracking-[0.1em] uppercase"
          >
            All Bags
          </h1>
        </div>
        <p className="text-[10px] tracking-widest uppercase text-[#6E665E]">
          {filtered.length} piece{filtered.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* FILTER BAR */}
      <div className="sticky top-16 z-10 bg-[#F7F5F2]/90 backdrop-blur-md border-b border-[#E0D9D0]/60">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="flex gap-10 overflow-x-auto"
            style={{ scrollbarWidth: "none" }}
          >
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className={`py-4 text-[10px] tracking-[0.25em] uppercase whitespace-nowrap border-b-[1.5px] transition-all duration-300 ${
                  active === f.value
                    ? "border-[#1C1A18] text-[#1C1A18]"
                    : "border-transparent text-[#6E665E] hover:text-[#1C1A18]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* PRODUCT GRID */}
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E0D9D0]">
          {filtered.map((p) => (
            <Link
              href={`/product/${p.slug}`}
              key={p.slug}
              className="group cursor-pointer bg-[#F7F5F2]"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#EDE8E0]">
                <Image
                  src={p.image}
                  alt={`${p.name} – ${p.subtitle}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-4 left-4 text-[8px] tracking-[0.3em] uppercase text-[#1C1A18] bg-[#F7F5F2]/80 backdrop-blur-sm px-2.5 py-1">
                  {p.tag}
                </span>
                <button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1C1A18"
                    strokeWidth="1.2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
                {/* Quick View hover overlay */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1C1A18]/60 to-transparent h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                  <span className="text-[8px] tracking-[0.3em] uppercase text-[#F7F5F2]">
                    Quick View
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="flex items-start justify-between px-4 pt-5 pb-7 bg-[#F7F5F2]">
                <div>
                  <p className="text-[10px] tracking-[0.15em] uppercase text-[#1C1A18]">
                    {p.name}
                  </p>
                  <p className="text-[10px] text-[#6E665E] mt-1">
                    {p.subtitle}
                  </p>
                </div>
                <p className="text-[10px] tracking-wider text-[#1C1A18] shrink-0 ml-3">
                  {p.price}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
