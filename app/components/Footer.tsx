"use client";
import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="border-t border-[#E0D9D0] bg-[#F7F5F2] mt-auto">
      {/* TOP ROW */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-14">
        {/* Brand */}
        <div className="md:col-span-1">
          <span
            style={{ fontFamily: "var(--font-serif)" }}
            className="text-lg tracking-[0.2em] uppercase text-[#1C1A18]"
          >
            Mēdora
          </span>
          <div className="w-6 h-px bg-[#D4C5B0] mt-4 mb-4" />
          <p className="text-[10px] tracking-[0.15em] uppercase text-[#6E665E] leading-[2]">
            Crafted in Nairobi.
            <br />
            Worn everywhere.
          </p>
        </div>

        {/* Shop */}
        <div>
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#6E665E] mb-6">
            Shop
          </p>
          <ul className="space-y-3.5">
            {/* These five all pointed at bare /shop, so the footer taxonomy
                looked like five choices and behaved like one. The drawer
                already carried the correct category params for the same five
                categories; the footer now uses them too. */}
            {[
              { label: "New Arrivals", href: "/shop?category=new" },
              { label: "Tote Bags", href: "/shop?category=totes" },
              { label: "Shoulder Bags", href: "/shop?category=shoulder" },
              { label: "Crossbody", href: "/shop?category=crossbody" },
              { label: "Mini Bags", href: "/shop?category=mini" },
            ].map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="link-underline text-[11px] tracking-[0.1em] uppercase text-[#1C1A18] hover:text-[#6E665E] transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <div>
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#6E665E] mb-6">
            Help
          </p>
          <ul className="space-y-3.5">
            {[
              "Shipping & Delivery",
              "Returns",
              "Size Guide",
              "Contact Us",
              "FAQ",
            ].map((item) => (
              <li key={item}>
                <Link
                  href="/"
                  className="link-underline text-[11px] tracking-[0.1em] uppercase text-[#1C1A18] hover:text-[#6E665E] transition-colors duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <p className="text-[9px] tracking-[0.3em] uppercase text-[#6E665E] mb-6">
            Newsletter
          </p>
          <p className="text-[11px] text-[#6E665E] leading-[1.8] mb-6">
            Be first to know about new collections and exclusive offers.
          </p>
          {subscribed ? (
            <p className="text-[10px] tracking-widest uppercase text-[#1C1A18]">
              Thank you ✦
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="w-full bg-transparent border-b border-[#1C1A18] py-2.5 text-[11px] tracking-wider text-[#1C1A18] placeholder:text-[#C8C0B8] outline-none focus:border-[#6E665E] transition-colors duration-300"
              />
              <button
                type="submit"
                className="text-[9px] tracking-[0.3em] uppercase text-[#1C1A18] border border-[#1C1A18] py-3 hover:bg-[#1C1A18] hover:text-[#F7F5F2] transition-all duration-400"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="border-t border-[#E0D9D0]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[9px] tracking-[0.2em] uppercase text-[#6E665E]">
            © {new Date().getFullYear()} Mēdora. All rights reserved.
          </p>

          <div className="flex gap-8">
            <a
              href="https://instagram.com/medora.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[9px] tracking-[0.2em] uppercase text-[#6E665E] hover:text-[#1C1A18] transition-colors duration-300"
            >
              Instagram
            </a>
            <a
              href="https://wa.me/254712345678"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline text-[9px] tracking-[0.2em] uppercase text-[#6E665E] hover:text-[#1C1A18] transition-colors duration-300"
            >
              WhatsApp
            </a>
          </div>

          <div className="flex gap-8">
            <Link
              href="/"
              className="link-underline text-[9px] tracking-[0.2em] uppercase text-[#6E665E] hover:text-[#1C1A18] transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="link-underline text-[9px] tracking-[0.2em] uppercase text-[#6E665E] hover:text-[#1C1A18] transition-colors duration-300"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
