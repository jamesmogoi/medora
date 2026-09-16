import type { Metadata } from "next";
import Link from "next/link";

/*
  The heart in the header has linked to /wishlist since the header was
  written, and this route did not exist: every click returned a 404, on
  every page of the store.

  This is the empty state and nothing more. A working wishlist needs the
  same thing a working cart needs, a client-side store that survives a
  navigation, and neither exists yet: the product page's wishlist toggle
  sets a local boolean that is discarded the moment you leave. Building
  that store is one job, and it should serve the bag and the wishlist
  together rather than being invented twice.
*/

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Pieces you have saved from the Mēdora collection.",
};

export default function WishlistPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-24 md:py-32">
      <div className="text-center">
        <p className="text-[9px] tracking-[0.35em] uppercase text-[#6E665E] mb-4">
          Saved
        </p>
        <h1
          style={{ fontFamily: "var(--font-serif)" }}
          className="text-2xl tracking-[0.15em] uppercase"
        >
          Your Wishlist
        </h1>
        <div className="w-8 h-px bg-[#D4C5B0] mx-auto mt-10 mb-10" />
        <p className="text-[11px] tracking-[0.1em] text-[#6E665E] leading-[2] max-w-sm mx-auto">
          Nothing saved yet. Tap the heart on any piece to keep it here while
          you decide.
        </p>
        <div className="mt-12">
          <Link
            href="/shop"
            className="inline-block border border-[#1C1A18] text-[#1C1A18] text-[10px] tracking-[0.3em] uppercase px-12 py-4 hover:bg-[#1C1A18] hover:text-[#F7F5F2] transition-colors duration-500"
          >
            Browse the collection
          </Link>
        </div>
      </div>
    </main>
  );
}
