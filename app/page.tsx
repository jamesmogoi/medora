import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    name: "Tote Bags",
    slug: "totes",
    image: "/images/656808659_18571762201059648_1279450199124304293_n.jpg",
  },
  {
    name: "Shoulder Bags",
    slug: "shoulder",
    image: "/images/649974427_18064406882664763_8557517358666962462_n.webp",
  },
  {
    name: "Crossbody",
    slug: "crossbody",
    image: "/images/655996484_18066500891664763_3862381845432768320_n.webp",
  },
  {
    name: "Mini Bags",
    slug: "mini",
    image: "/images/657712903_18066619391664763_1027834147411597988_n.webp",
  },
  {
    name: "New Arrivals",
    slug: "new",
    image: "/images/657352778_18067171463664763_958173992095350757_n.webp",
  },
];

const products = [
  {
    name: "The Shopper Tote",
    subtitle: "Canvas Olive",
    price: "KSh 12,500",
    tag: "NEW",
    slug: "shopper-tote-olive",
    image: "/images/649884742_18064406753664763_4398335015813466686_n.webp",
  },
  {
    name: "The Shopper Tote",
    subtitle: "Canvas Tan",
    price: "KSh 12,500",
    tag: "NEW",
    slug: "shopper-tote-tan",
    image: "/images/649974427_18064406882664763_8557517358666962462_n.webp",
  },
  {
    name: "The Lune Bag",
    subtitle: "Canvas Brown",
    price: "KSh 9,800",
    tag: "NEW",
    slug: "lune-bag-brown",
    image: "/images/656808659_18571762201059648_1279450199124304293_n.jpg",
  },
  {
    name: "The Mini",
    subtitle: "Canvas Cream",
    price: "KSh 7,500",
    tag: "NEW",
    slug: "mini-cream",
    image: "/images/657352778_18067171463664763_958173992095350757_n.webp",
  },
];

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="h-[88vh] flex flex-col items-center justify-center text-center px-6 border-b border-[#E0D9D0]">
        <p className="text-[10px] tracking-[0.4em] uppercase text-[#9A9189] mb-8">
          Spring Summer 2026
        </p>
        <h1
          style={{ fontFamily: "var(--font-serif)" }}
          className="text-7xl md:text-9xl tracking-[0.08em] uppercase text-[#1C1A18] mb-6"
        >
          Mēdora
        </h1>
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#9A9189] mb-12">
          Crafted for style. Designed for life.
        </p>
        <Link
          href="/shop"
          className="border border-[#1C1A18] text-[#1C1A18] text-[10px] tracking-[0.25em] uppercase px-12 py-3.5 hover:bg-[#1C1A18] hover:text-[#F7F5F2] transition-all duration-300"
        >
          Shop Collection
        </Link>
      </section>

      {/* CATEGORY ROW */}
      <section className="py-16 border-b border-[#E0D9D0]">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="flex gap-10 overflow-x-auto justify-center"
            style={{ scrollbarWidth: "none" }}
          >
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                className="flex flex-col items-center gap-4 min-w-[110px] group"
              >
                <div className="w-[100px] h-[100px] rounded-full overflow-hidden bg-[#EDE8E0] relative">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#1C1A18] text-center whitespace-nowrap">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS GRID */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-center text-2xl tracking-[0.15em] uppercase mb-14"
          >
            New Arrivals
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E0D9D0]">
            {products.map((p) => (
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
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* NEW tag */}
                  <span className="absolute top-3 left-3 text-[9px] tracking-[0.2em] uppercase text-[#1C1A18]">
                    {p.tag}
                  </span>
                  {/* Wishlist */}
                  <button className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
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
                </div>

                {/* Info */}
                <div className="flex items-start justify-between px-3 pt-4 pb-6">
                  <div>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-[#1C1A18]">
                      {p.name}
                    </p>
                    <p className="text-[10px] text-[#9A9189] mt-1">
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

          {/* View All */}
          <div className="text-center mt-14">
            <Link
              href="/shop"
              className="text-[10px] tracking-[0.3em] uppercase border-b border-[#1C1A18] pb-0.5 hover:text-[#9A9189] hover:border-[#9A9189] transition-colors"
            >
              View All Bags
            </Link>
          </div>
        </div>
      </section>

      {/* EDITORIAL STRIP */}
      <section className="py-24 bg-[#1C1A18] text-center px-6">
        <p
          style={{ fontFamily: "var(--font-serif)" }}
          className="text-3xl md:text-4xl text-[#F7F5F2] tracking-[0.15em] uppercase italic leading-relaxed"
        >
          Crafted in Nairobi.
          <br />
          Worn everywhere.
        </p>
      </section>

      {/* INSTAGRAM / LIFESTYLE ROW */}
      <section className="py-20 border-t border-[#E0D9D0]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] tracking-[0.3em] uppercase text-[#9A9189] mb-12">
            @medora.ke
          </p>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-px bg-[#E0D9D0]">
            {[
              "/images/655209894_18066498959664763_464052593470235368_n.webp",
              "/images/655996484_18066500891664763_3862381845432768320_n.webp",
              "/images/656295640_18066529355664763_5942453411379469672_n.webp",
              "/images/656529549_18066521849664763_2002684349090437779_n.webp",
              "/images/657589281_18067167959664763_7142667429570300619_n.webp",
              "/images/657785433_18066498785664763_1336944994377339535_n.webp",
            ].map((src, i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden bg-[#EDE8E0] group"
              >
                <Image
                  src={src}
                  alt="Mēdora lifestyle"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
