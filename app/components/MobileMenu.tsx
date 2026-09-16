"use client";
import { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const navLinks = [
  { label: "New Arrivals", href: "/shop?category=new" },
  { label: "Tote Bags", href: "/shop?category=totes" },
  { label: "Shoulder Bags", href: "/shop?category=shoulder" },
  { label: "Crossbody", href: "/shop?category=crossbody" },
  { label: "Mini Bags", href: "/shop?category=mini" },
  { label: "All Bags", href: "/shop" },
];

const secondaryLinks = [
  { label: "About", href: "/" },
  { label: "Contact", href: "/" },
  { label: "Shipping & Returns", href: "/" },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: Props) {
  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Escape closes it. The drawer had no keyboard exit at all: once open, a
  // keyboard user could only leave it by tabbing through every link.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 bg-[#1C1A18] z-40 transition-opacity duration-400 ${
          open
            ? "opacity-40 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer. It is always in the DOM and only translated off screen, so
          without inert every link inside stayed in the tab order while the
          drawer was shut: a keyboard user tabbing the header fell into an
          invisible menu. */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className={`fixed top-0 left-0 h-full w-[80vw] max-w-[340px] bg-[#F7F5F2] z-50 flex flex-col transition-transform duration-400 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 h-16 border-b border-[#E0D9D0]">
          <span
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-base tracking-[0.2em] uppercase"
          >
            Mēdora
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close the menu"
            className="text-[#1C1A18]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-6 py-10 flex flex-col gap-1 overflow-y-auto">
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#6E665E] mb-4">
            Collection
          </p>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="py-3 text-[11px] tracking-[0.2em] uppercase text-[#1C1A18] border-b border-[#E0D9D0] hover:text-[#6E665E] transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <div className="mt-8" />
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#6E665E] mb-4">
            Info
          </p>
          {secondaryLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={onClose}
              className="py-3 text-[11px] tracking-[0.2em] uppercase text-[#6E665E] border-b border-[#E0D9D0] hover:text-[#1C1A18] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Footer of drawer */}
        <div className="px-6 py-6 border-t border-[#E0D9D0]">
          <p className="text-[9px] tracking-[0.2em] uppercase text-[#6E665E]">
            @medora.ke
          </p>
        </div>
      </div>
    </>
  );
}
