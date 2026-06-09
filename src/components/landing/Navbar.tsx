"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const theme = document.documentElement.getAttribute("data-theme");
    setDark(theme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("agntech-theme", newTheme);
    setDark(!dark);
  };

  return (
    <nav className="sticky top-0 z-40 bg-[var(--color-surface)] border-b-3 border-[var(--color-border)] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="https://cdn.lynkid.my.id/profile/22-06-2025/1750598537612_3006747.webp"
              alt="agntech"
              className="w-8 h-8 rounded-full neo-border object-cover"
            />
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
            <button
              onClick={toggleTheme}
              className="neo-btn bg-[var(--color-card)] px-3 py-2 text-lg"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? "☀️" : "🌙"}
            </button>
            <Button href="#products" size="sm">
              Buy Now
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="neo-btn bg-[var(--color-card)] px-3 py-2 text-lg"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? "☀️" : "🌙"}
            </button>
            <button
              className="neo-btn bg-[var(--color-primary)] px-3 py-2 text-sm font-bold"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "X" : "MENU"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t-3 border-[var(--color-border)] py-4 flex flex-col gap-4">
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
