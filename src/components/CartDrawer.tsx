"use client";
import { useCartStore } from "@/store/cartStore";
import { X, Trash2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotal } = useCartStore();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeCart} className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[2000]" />
          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }} className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0a0a0f] border-l border-[#00d4ff]/10 z-[2001] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <h2 className="font-display text-2xl tracking-[0.15em] uppercase text-gradient-electric">Cart</h2>
              <button onClick={closeCart} className="text-white/40 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {items.length === 0 ? (
                <div className="text-center py-20"><p className="text-white/30 text-sm tracking-[0.2em] uppercase">Cart is empty</p></div>
              ) : items.map((item) => (
                <div key={item.cartItemId} className="flex gap-4 pb-5 border-b border-white/5">
                  <div className="w-16 h-16 rounded-lg flex-shrink-0 flex items-center justify-center" style={{ background: item.gradient }}>
                    <span className="font-display text-lg text-white/90">V</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate">{item.name}</h3>
                    <p className="text-xs mt-0.5" style={{ color: item.color }}>${item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)} className="w-6 h-6 border border-white/10 text-white/60 flex items-center justify-center text-xs">−</button>
                      <span className="text-xs w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)} className="w-6 h-6 border border-white/10 text-white/60 flex items-center justify-center text-xs">+</button>
                    </div>
                  </div>
                  <button onClick={() => removeItem(item.cartItemId)} className="text-white/20 hover:text-red-400 transition-colors self-start"><Trash2 size={14} /></button>
                </div>
              ))}
            </div>
            {items.length > 0 && (
              <div className="p-6 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-[0.2em] uppercase text-white/40">Total</span>
                  <span className="font-display text-2xl text-gradient-electric">${getTotal().toFixed(2)}</span>
                </div>
                <Link href="/checkout" onClick={closeCart} className="btn-electric w-full justify-center block text-center">
                  <span className="flex items-center justify-center gap-2">Checkout <ArrowRight size={14} /></span>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
