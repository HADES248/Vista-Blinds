"use client";

import Link from "next/link";
import Image from "next/image"
import { useState } from "react";
import { LOGO } from "../lib/site";

const links = [
  { label: "Window Blinds", href: "/window-blinds" },
  { label: "Featured Product", href: "/product/roller-blinds-blackout-bamberg-bamberg-01" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // is the mobile menu open?

  return (
    <header className="sticky top-0 z-50 bg-glacier text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link href="/window-blinds">
          <Image src={LOGO} alt="Vista Fashions" width={131} height={48} priority unoptimized className="h-10 w-auto md:h-12" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 text-sm md:flex">
          {links.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className="transition hover:text-night">{l.label}</Link>
            </li>
          ))}
          <li>
            <Link
              href="/product/roller-blinds-blackout-bamberg-bamberg-01#quote"
              className="rounded-full bg-white px-5 py-2 font-medium text-glacier transition hover:bg-night hover:text-white"
            >
              Get a Quote
            </Link>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          className="text-2xl md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? "\u2715" : "\u2630"}
        </button>
      </div>

      {/* Mobile links */}
      {open && (
        <ul className="border-t border-white/20 bg-glacier md:hidden">
          {links.map((l) => (
            <li key={l.label} className="border-b border-white/20">
              <Link href={l.href} onClick={() => setOpen(false)} className="block px-5 py-4">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/product/roller-blinds-blackout-bamberg-bamberg-01#quote"
              onClick={() => setOpen(false)}
              className="block px-5 py-4 font-medium"
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}