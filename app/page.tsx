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
      {/* ═══════════════ HERO — full-bleed, no crop ═══════════════ */}
      {/* 16/9 is a desktop ratio and it was applied at every width. At 360 it
          resolves to 200px of container holding 246px of content, and
          overflow-hidden then cut 43px off the bottom of the Shop Collection
          button, measured. The ratio is now desktop only; phones get a height
          that fits what is inside it. */}
      <section className="relative w-full min-h-[520px] md:min-h-0 md:aspect-[16/9] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Full bleed image — renders at native 1920×1080 */}
        <Image
          src="/images/KUJICAM_1777712978950_developed.jpg"
          alt="Mēdora Spring Summer 2026"
          fill
          className="object-cover hero-enter"
          sizes="100vw"
          priority
        />
        {/* Dark gradient overlay — more cinematic than flat color */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A18]/50 via-[#1C1A18]/20 to-transparent" />

        {/* Content — staggered entrance */}
        <div className="relative z-10 flex flex-col items-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#F7F5F2] opacity-80 mb-8 hero-text-enter">
            Spring Summer 2026
          </p>
          <h1
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-5xl md:text-9xl tracking-[0.08em] uppercase text-[#F7F5F2] mb-6 hero-text-enter-delay"
          >
            Mēdora
          </h1>
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#F7F5F2] opacity-70 mb-12 hero-text-enter-delay-2">
            Crafted for style. Designed for life.
          </p>
          <Link
            href="/shop"
            className="hero-text-enter-delay-3 border border-[#F7F5F2]/80 text-[#F7F5F2] text-[10px] tracking-[0.25em] uppercase px-14 py-4 backdrop-blur-sm bg-white/5 hover:bg-[#F7F5F2] hover:text-[#1C1A18] transition-all duration-500"
          >
            Shop Collection
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hero-text-enter-delay-3">
          <div className="w-px h-8 bg-gradient-to-b from-transparent to-[#F7F5F2]/60" />
        </div>
      </section>

      {/* ═══════════════ CATEGORY ROW ═══════════════ */}
      <section className="py-20 border-b border-[#E0D9D0] reveal">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[9px] tracking-[0.35em] uppercase text-[#6E665E] mb-12">
            Shop by Category
          </p>
          {/* justify-center with overflow-x-auto loses the left overflow:
              centring 525px of track in 308px puts Tote Bags at x -193, and
              scrollLeft cannot go below 0, so it was unreachable by any
              gesture. Start-aligned and full bleed below md:, centred above
              it where the track fits without overflowing at all. */}
          <div
            className="flex gap-8 md:gap-12 overflow-x-auto justify-start md:justify-center -mx-6 px-6 md:mx-0 md:px-0"
            style={{ scrollbarWidth: "none" }}
          >
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                className="flex flex-col items-center gap-5 min-w-[110px] group"
              >
                <div className="w-[110px] h-[110px] rounded-full overflow-hidden bg-[#EDE8E0] relative ring-1 ring-[#E0D9D0] group-hover:ring-[#1C1A18] transition-all duration-500">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="110px"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#6E665E] group-hover:text-[#1C1A18] text-center whitespace-nowrap transition-colors duration-300">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ NEW ARRIVALS GRID ═══════════════ */}
      <section className="py-24 reveal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[9px] tracking-[0.35em] uppercase text-[#6E665E] mb-4">
              Just Landed
            </p>
            <h2
              style={{ fontFamily: "var(--font-serif)" }}
              className="text-2xl tracking-[0.15em] uppercase"
            >
              New Arrivals
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[#E0D9D0]">
            {products.map((p) => (
              /* The wishlist control used to be a <button> inside this
                 <a>. Interactive content cannot nest inside an anchor: it is
                 invalid HTML, and in practice clicking the heart navigated to
                 the product instead of saving it. The button is now a sibling
                 of the link, positioned over it. */
              <div key={p.slug} className="group relative bg-[#F7F5F2]">
              <Link
                href={`/product/${p.slug}`}
                className="block cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#EDE8E0]">
                  <Image
                    src={p.image}
                    alt={`${p.name} – ${p.subtitle}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 320px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* NEW tag */}
                  <span className="absolute top-4 left-4 text-[8px] tracking-[0.3em] uppercase text-[#1C1A18] bg-[#F7F5F2]/80 backdrop-blur-sm px-2.5 py-1">
                    {p.tag}
                  </span>
                  {/* Quick Shop overlay — appears on hover */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#1C1A18]/60 to-transparent h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                    <span className="text-[8px] tracking-[0.3em] uppercase text-[#F7F5F2]">
                      Quick View
                    </span>
                  </div>
                </div>

                {/* Info. The price used to be pinned right on the same row
                    as the title. In a two column grid at 360 that left the
                    title 57px of measured width, so every multi-word name
                    broke one word per line: THE / SHOPPER / TOTE at 45px tall
                    against THE MINI at 15px, and the card feet went ragged.
                    Price drops to its own row until sm:, where the column is
                    wide enough to hold both. */}
                <div className="flex flex-col gap-1 px-4 pt-5 pb-7 sm:flex-row sm:items-start sm:justify-between sm:gap-0">
                  <div>
                    <p className="text-[10px] tracking-[0.15em] uppercase text-[#1C1A18]">
                      {p.name}
                    </p>
                    <p className="text-[10px] text-[#6E665E] mt-1">
                      {p.subtitle}
                    </p>
                  </div>
                  <p className="text-[10px] tracking-wider text-[#1C1A18] shrink-0 sm:ml-3">
                    {p.price}
                  </p>
                </div>
              </Link>

              <button
                type="button"
                aria-label={`Save ${p.name}, ${p.subtitle}, to your wishlist`}
                className="absolute top-4 right-4 z-10 opacity-0 transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100 focus-visible:opacity-100"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1C1A18"
                  strokeWidth="1.2"
                  aria-hidden="true"
                >
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              </div>
            ))}
          </div>

          {/* View All */}
          <div className="text-center mt-16">
            <Link
              href="/shop"
              className="link-underline text-[10px] tracking-[0.3em] uppercase text-[#1C1A18] pb-1 hover:text-[#6E665E] transition-colors duration-300"
            >
              View All Bags
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ EDITORIAL STRIP ═══════════════ */}
      <section className="py-28 bg-[#1C1A18] text-center px-6 reveal">
        <div className="max-w-2xl mx-auto">
          <div className="w-8 h-px bg-[#F7F5F2]/30 mx-auto mb-10" />
          <p
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-3xl md:text-[40px] text-[#F7F5F2] tracking-[0.12em] uppercase italic leading-[1.6]"
          >
            Crafted in Nairobi.
            <br />
            Worn everywhere.
          </p>
          <div className="w-8 h-px bg-[#F7F5F2]/30 mx-auto mt-10" />
        </div>
      </section>

      {/* ═══════════════ INSTAGRAM / LIFESTYLE ROW ═══════════════ */}
      <section className="py-24 border-t border-[#E0D9D0] reveal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-[9px] tracking-[0.35em] uppercase text-[#6E665E] mb-3">
              Follow Along
            </p>
            <a
              href="https://instagram.com/medora.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[11px] tracking-[0.2em] uppercase text-[#1C1A18] pb-0.5"
            >
              @medora.ke
            </a>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-1">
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
                className="relative aspect-square overflow-hidden bg-[#EDE8E0] group cursor-pointer"
              >
                <Image
                  src={src}
                  alt="Mēdora lifestyle"
                  fill
                  sizes="(max-width: 768px) 33vw, 220px"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-[#1C1A18]/0 group-hover:bg-[#1C1A18]/15 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
