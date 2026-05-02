"use client";
import { Search, ShoppingBag, Heart, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <div className="w-full bg-[#1C1A18] text-[#F7F5F2] text-center py-2.5 text-[9px] tracking-[0.3em] uppercase">
        Complimentary delivery on orders above KSh 10,000
      </div>

      {/* Main Nav — gains backdrop-blur on scroll */}
      <nav
        className={`w-full sticky top-0 z-30 transition-all duration-500 ${
          scrolled
            ? "bg-[#F7F5F2]/85 backdrop-blur-md border-b border-[#E0D9D0]/60 shadow-[0_1px_12px_rgba(28,26,24,0.04)]"
            : "bg-[#F7F5F2] border-b border-[#E0D9D0]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-5">
            <button
              onClick={() => setMenuOpen(true)}
              className="text-[#1C1A18] hover:text-[#9A9189] transition-colors duration-300"
            >
              <Menu size={18} strokeWidth={1.3} />
            </button>
            <button className="text-[#1C1A18] hover:text-[#9A9189] transition-colors duration-300">
              <Search size={17} strokeWidth={1.3} />
            </button>
          </div>

          {/* Logo — Center */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <span
              style={{ fontFamily: "var(--font-serif)" }}
              className="text-xl tracking-[0.2em] uppercase text-[#1C1A18]"
            >
              Mēdora
            </span>
          </Link>

          {/* Right */}
          <div className="flex items-center gap-5">
            <Link
              href="/wishlist"
              className="text-[#1C1A18] hover:text-[#9A9189] transition-colors duration-300"
            >
              <Heart size={17} strokeWidth={1.3} />
            </Link>
            <Link
              href="/cart"
              className="relative text-[#1C1A18] hover:text-[#9A9189] transition-colors duration-300"
            >
              <ShoppingBag size={17} strokeWidth={1.3} />
              <span className="absolute -top-2 -right-2 bg-[#1C1A18] text-[#F7F5F2] text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-normal">
                0
              </span>
            </Link>
          </div>
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
