"use client";
import { Search, ShoppingBag, Heart, Menu, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="w-full bg-[#1C1A18] text-[#F7F5F2] text-center py-2 text-xs tracking-widest uppercase">
        Complimentary delivery on orders above KSh 10,000
      </div>

      {/* Main Nav */}
      <nav className="w-full border-b border-[#E0D9D0] bg-[#F7F5F2]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-6">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <button>
              <Search size={18} />
            </button>
          </div>

          {/* Logo — Center */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <span
              style={{ fontFamily: "var(--font-serif)" }}
              className="text-xl tracking-[0.2em] uppercase"
            >
              Mēdora
            </span>
          </Link>

          {/* Right */}
          <div className="flex items-center gap-5">
            <Link href="/wishlist">
              <Heart size={18} />
            </Link>
            <Link href="/cart" className="relative">
              <ShoppingBag size={18} />
              <span className="absolute -top-2 -right-2 bg-[#1C1A18] text-[#F7F5F2] text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
