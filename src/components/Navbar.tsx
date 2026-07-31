"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Zap } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

const navLinks = [
  { name: "Flavours", href: "/flavours" },
  { name: "Nutrition", href: "/nutrition" },
  { name: "Athletes", href: "/athletes" },
  { name: "Shop", href: "/shop" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const { openCart, getCount } = useCartStore();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 50));

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${
          scrolled ? "bg-[#050508]/90 backdrop-blur-xl border-b border-[#00d4ff]/10" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-18 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <Zap size={22} className="text-[#00d4ff] group-hover:text-[#39ff14] transition-colors" fill="currentColor" />
              <span className="font-display text-3xl lg:text-4xl tracking-[0.15em] uppercase text-gradient-electric">
                Vortex
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative text-[11px] font-bold tracking-[0.25em] uppercase text-white/50 hover:text-[#00d4ff] transition-colors duration-300 group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#00d4ff] group-hover:w-full transition-all duration-300 shadow-[0_0_8px_rgba(0,212,255,0.5)]" />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-5">
              <button onClick={openCart} className="relative text-white/50 hover:text-[#00d4ff] transition-colors">
                <ShoppingBag size={20} />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#00d4ff] text-[#050508] text-[8px] font-bold rounded-full flex items-center justify-center">
                  {typeof window !== "undefined" ? getCount() : 0}
                </span>
              </button>
              <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white/80">
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Energy bar */}
        {scrolled && <div className="energy-bar" />}
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-[#050508]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.08 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-5xl tracking-[0.15em] uppercase text-white/80 hover:text-[#00d4ff] transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
