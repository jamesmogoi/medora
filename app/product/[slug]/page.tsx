"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ChevronDown } from "lucide-react";

const colors = [
  {
    name: "Olive",
    swatch: "#4A5240",
    accent: "#F0F1EE",
    image: "/images/649884742_18064406753664763_4398335015813466686_n.webp",
  },
  {
    name: "Tan",
    swatch: "#A0724A",
    accent: "#F5F0EB",
    image: "/images/649974427_18064406882664763_8557517358666962462_n.webp",
  },
  {
    name: "Burgundy",
    swatch: "#5C2D35",
    accent: "#F2EEEE",
    image: "/images/656808659_18571762201059648_1279450199124304293_n.jpg",
  },
  {
    name: "Cream",
    swatch: "#D4C5B0",
    accent: "#F7F5F2",
    image: "/images/657352778_18067171463664763_958173992095350757_n.webp",
  },
  {
    name: "Brown",
    swatch: "#6B4C35",
    accent: "#F3EFEB",
    image: "/images/657589281_18067167959664763_7142667429570300619_n.webp",
  },
];

const accordions = [
  {
    title: "Product Details",
    content: [
      "Premium canvas exterior",
      "Vegetable-tanned leather handles",
      "Antique brass hardware",
      "Interior zip pocket + 2 slip pockets",
      "Magnetic snap closure",
      "Dimensions: 38cm × 28cm × 14cm",
    ],
  },
  {
    title: "Materials & Care",
    content: [
      "100% premium woven canvas",
      "Full-grain leather trims",
      "Spot clean with damp cloth",
      "Store in dust bag when not in use",
      "Avoid prolonged exposure to sunlight",
    ],
  },
  {
    title: "Shipping & Returns",
    content: [
      "Complimentary delivery on orders above KSh 10,000",
      "Standard delivery within Nairobi: 1–2 business days",
      "Nationwide delivery: 3–5 business days",
      "Returns accepted within 14 days of delivery",
      "Items must be unused and in original packaging",
    ],
  },
];

const relatedProducts = [
  {
    name: "The Lune Bag",
    subtitle: "Canvas Brown",
    price: "KSh 9,800",
    slug: "lune-bag-brown",
    image: "/images/656808659_18571762201059648_1279450199124304293_n.jpg",
  },
  {
    name: "The Mini",
    subtitle: "Canvas Cream",
    price: "KSh 7,500",
    slug: "mini-cream",
    image: "/images/657352778_18067171463664763_958173992095350757_n.webp",
  },
  {
    name: "The Crossbody",
    subtitle: "Canvas Burgundy",
    price: "KSh 8,900",
    slug: "crossbody-burgundy",
    image: "/images/657712903_18066619391664763_1027834147411597988_n.webp",
  },
  {
    name: "The Shoulder",
    subtitle: "Canvas Olive",
    price: "KSh 10,500",
    slug: "shoulder-olive",
    image: "/images/655996484_18066500891664763_3862381845432768320_n.webp",
  },
];

export default function ProductPage() {
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [activeImage, setActiveImage] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const allImages = [
    selectedColor.image,
    "/images/655209894_18066498959664763_464052593470235368_n.webp",
    "/images/655996484_18066500891664763_3862381845432768320_n.webp",
    "/images/656295640_18066529355664763_5942453411379469672_n.webp",
  ];

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  const handleColorChange = (color: (typeof colors)[0]) => {
    setSelectedColor(color);
    setActiveImage(0);
  };

  return (
    <main>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-8 pb-0 flex gap-2 items-center">
        <Link
          href="/"
          className="link-underline text-[9px] tracking-[0.2em] uppercase text-[#6E665E] hover:text-[#1C1A18] transition-colors duration-300"
        >
          Home
        </Link>
        <span className="text-[#D4C5B0] text-[9px] mx-1">/</span>
        <Link
          href="/shop"
          className="link-underline text-[9px] tracking-[0.2em] uppercase text-[#6E665E] hover:text-[#1C1A18] transition-colors duration-300"
        >
          Shop
        </Link>
        <span className="text-[#D4C5B0] text-[9px] mx-1">/</span>
        <span className="text-[9px] tracking-[0.2em] uppercase text-[#1C1A18]">
          The Shopper Tote
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* LEFT — Image panel with accent background */}
        <div className="flex flex-col-reverse md:flex-row gap-3">
          {/* Thumbnails — horizontal row on mobile, vertical column on desktop */}
          <div className="flex flex-row md:flex-col gap-2.5 overflow-x-auto md:overflow-x-visible" style={{ scrollbarWidth: "none" }}>
            {allImages.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                style={{
                  backgroundColor:
                    i === activeImage ? selectedColor.accent : "#EDE8E0",
                  borderColor:
                    i === activeImage ? selectedColor.swatch : "transparent",
                }}
                className="w-16 h-20 md:w-16 md:h-20 relative overflow-hidden border transition-all duration-400 shrink-0 hover:opacity-80"
              >
                <Image src={src} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>

          {/* Main image — accent bg shifts with color */}
          <div
            className="flex-1 relative aspect-[4/5] overflow-hidden transition-colors duration-600"
            style={{ backgroundColor: selectedColor.accent }}
          >
            <Image
              src={allImages[activeImage]}
              alt="The Shopper Tote"
              fill
              className="object-cover transition-opacity duration-500"
              priority
            />
            <span className="absolute top-4 left-4 text-[8px] tracking-[0.3em] uppercase text-[#1C1A18] bg-[#F7F5F2]/80 backdrop-blur-sm px-2.5 py-1">
              New
            </span>
            {/* Image counter */}
            <span className="absolute bottom-4 left-4 text-[9px] tracking-[0.15em] text-[#6E665E]/70">
              {activeImage + 1} / {allImages.length}
            </span>
          </div>
        </div>

        {/* RIGHT — Product info */}
        <div className="flex flex-col pt-2">
          {/* Name + Price */}
          <div className="flex items-start justify-between mb-1">
            <h1
              style={{ fontFamily: "var(--font-serif)" }}
              className="text-[28px] tracking-[0.06em] uppercase text-[#1C1A18] leading-tight"
            >
              The Shopper Tote
            </h1>
            <p className="text-[14px] tracking-wider text-[#1C1A18] mt-1.5 shrink-0 ml-6">
              KSh 12,500
            </p>
          </div>

          <p className="text-[10px] tracking-[0.2em] uppercase text-[#6E665E] mb-8">
            Canvas {selectedColor.name}
          </p>

          {/* Color swatches */}
          <div className="mb-10">
            <p className="text-[9px] tracking-[0.3em] uppercase text-[#6E665E] mb-4">
              Colour —{" "}
              <span className="text-[#1C1A18]">{selectedColor.name}</span>
            </p>
            <div className="flex gap-3.5">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => handleColorChange(color)}
                  title={color.name}
                  className="relative w-7 h-7 rounded-full transition-all duration-300 hover:scale-110"
                  style={{ backgroundColor: color.swatch }}
                >
                  {selectedColor.name === color.name && (
                    <span
                      className="absolute inset-[-4px] rounded-full border transition-all duration-300"
                      style={{ borderColor: color.swatch }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <p className="text-[12px] leading-[2] text-[#6E665E] mb-10 max-w-sm">
            The Shopper Tote is Mēdora&apos;s signature piece — a structured
            carry-all built for the modern Nairobi woman. Crafted from premium
            canvas with vegetable-tanned leather handles and antique brass
            hardware.
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-3 mb-12">
            <button
              onClick={handleAddToCart}
              className="w-full py-4 text-[10px] tracking-[0.3em] uppercase transition-all duration-600 flex items-center justify-center gap-2"
              style={{
                backgroundColor: added ? selectedColor.swatch : "#1C1A18",
                color: "#F7F5F2",
                border: `1px solid ${added ? selectedColor.swatch : "#1C1A18"}`,
              }}
            >
              {added ? "Added to Bag ✦" : "Add to Bag"}
            </button>
            <button
              onClick={() => setWishlisted(!wishlisted)}
              className="w-full py-4 text-[10px] tracking-[0.3em] uppercase border border-[#E0D9D0] text-[#1C1A18] hover:border-[#1C1A18] transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Heart
                size={13}
                strokeWidth={1.3}
                fill={wishlisted ? "#1C1A18" : "none"}
                stroke="#1C1A18"
              />
              {wishlisted ? "Saved" : "Add to Wishlist"}
            </button>
          </div>

          {/* Accordions */}
          <div className="border-t border-[#E0D9D0]">
            {accordions.map((acc) => (
              <div key={acc.title} className="border-b border-[#E0D9D0]">
                <button
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === acc.title ? null : acc.title,
                    )
                  }
                  className="w-full flex items-center justify-between py-5 text-[10px] tracking-[0.2em] uppercase text-[#1C1A18] group"
                >
                  <span className="group-hover:text-[#6E665E] transition-colors duration-300">
                    {acc.title}
                  </span>
                  <ChevronDown
                    size={13}
                    strokeWidth={1.3}
                    className="transition-transform duration-400"
                    style={{
                      transform:
                        openAccordion === acc.title
                          ? "rotate(180deg)"
                          : "rotate(0deg)",
                    }}
                  />
                </button>
                <div
                  className="overflow-hidden transition-all duration-400"
                  style={{
                    maxHeight: openAccordion === acc.title ? "300px" : "0px",
                    opacity: openAccordion === acc.title ? 1 : 0,
                  }}
                >
                  <ul className="pb-6 space-y-3">
                    {acc.content.map((line) => (
                      <li
                        key={line}
                        className="text-[11px] text-[#6E665E] tracking-wide leading-relaxed flex items-start gap-3"
                      >
                        <span
                          className="mt-[7px] w-1 h-1 rounded-full shrink-0 transition-colors duration-500"
                          style={{ backgroundColor: selectedColor.swatch }}
                        />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════ YOU MAY ALSO LIKE ═══════════════ */}
      <section className="py-24 border-t border-[#E0D9D0] reveal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[9px] tracking-[0.35em] uppercase text-[#6E665E] mb-4">
              Complete the Look
            </p>
            <h2
              style={{ fontFamily: "var(--font-serif)" }}
              className="text-2xl tracking-[0.15em] uppercase"
            >
              You May Also Like
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E0D9D0]">
            {relatedProducts.map((p) => (
              <Link
                href={`/product/${p.slug}`}
                key={p.slug}
                className="group cursor-pointer bg-[#F7F5F2]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EDE8E0]">
                  <Image
                    src={p.image}
                    alt={`${p.name} – ${p.subtitle}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1C1A18]/60 to-transparent h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                    <span className="text-[8px] tracking-[0.3em] uppercase text-[#F7F5F2]">
                      Quick View
                    </span>
                  </div>
                </div>
                <div className="flex items-start justify-between px-4 pt-5 pb-7">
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
      </section>
    </main>
  );
}
