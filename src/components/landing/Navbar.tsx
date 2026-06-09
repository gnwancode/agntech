"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 bg-[var(--color-surface)] border-b-3 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <span className="font-black text-2xl tracking-tight">
              agn<span className="text-[var(--color-primary)]">tech</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#products" className="font-bold text-sm uppercase tracking-wide hover:text-[var(--color-secondary)] transition-colors">
              Products
            </Link>
            <Link href="#how-it-works" className="font-bold text-sm uppercase tracking-wide hover:text-[var(--color-secondary)] transition-colors">
              How It Works
            </Link>
            <Link href="#faq" className="font-bold text-sm uppercase tracking-wide hover:text-[var(--color-secondary)] transition-colors">
              FAQ
            </Link>
            <Button href="#products" size="sm">
              Buy Now
            </Button>
          </div>

          <button
            className="md:hidden neo-btn bg-[var(--color-primary)] px-3 py-2 text-sm font-bold"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "X" : "MENU"}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t-3 border-black py-4 flex flex-col gap-4">
            <Link href="#products" className="font-bold text-sm uppercase py-2" onClick={() => setMenuOpen(false)}>
              Products
            </Link>
            <Link href="#how-it-works" className="font-bold text-sm uppercase py-2" onClick={() => setMenuOpen(false)}>
              How It Works
            </Link>
            <Link href="#faq" className="font-bold text-sm uppercase py-2" onClick={() => setMenuOpen(false)}>
              FAQ
            </Link>
            <Button href="#products" size="sm">
              Buy Now
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
