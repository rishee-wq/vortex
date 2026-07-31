"use client";

import { useCartStore } from "@/store/cartStore";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Checkout() {
  const { items, getTotal, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/30 text-[10px] tracking-[0.2em] uppercase mb-6">Cart is empty</p>
          <Link href="/shop" className="btn-electric">
            Return to Shop <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(0,212,255,0.05)_0%,transparent_50%)]">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-md px-6">
          <div className="w-20 h-20 border border-[#00d4ff]/30 bg-[#00d4ff]/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_30px_rgba(0,212,255,0.2)]">
            <Zap size={32} className="text-[#00d4ff]" fill="currentColor" />
          </div>
          <h1 className="font-display text-4xl md:text-5xl uppercase text-gradient-electric mb-4">Secured</h1>
          <p className="text-white/50 text-sm leading-relaxed mb-8">
            Your VORTEX supply is confirmed. Prepare for impact. Tracking details have been dispatched to your comms channel.
          </p>
          <Link href="/" className="btn-outline-electric">
            Return to Base
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="mb-12 border-b border-white/5 pb-8">
          <h1 className="font-display text-4xl md:text-5xl uppercase text-gradient-electric">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16">
          
          {/* Form */}
          <div className="space-y-12">
            {/* Info */}
            <section>
              <h2 className="font-display text-2xl uppercase mb-6 flex items-center gap-3">
                <span className="text-[#00d4ff]">01.</span> Comms
              </h2>
              <div className="space-y-4">
                <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-[#0a0a0f] border border-white/10 py-3.5 px-5 text-sm font-bold tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                <div className="flex gap-4">
                  <input type="text" placeholder="FIRST NAME" className="w-1/2 bg-[#0a0a0f] border border-white/10 py-3.5 px-5 text-sm font-bold tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                  <input type="text" placeholder="LAST NAME" className="w-1/2 bg-[#0a0a0f] border border-white/10 py-3.5 px-5 text-sm font-bold tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                </div>
              </div>
            </section>

            {/* Drop Zone */}
            <section>
              <h2 className="font-display text-2xl uppercase mb-6 flex items-center gap-3">
                <span className="text-[#00d4ff]">02.</span> Drop Zone
              </h2>
              <div className="space-y-4">
                <input type="text" placeholder="STREET ADDRESS" className="w-full bg-[#0a0a0f] border border-white/10 py-3.5 px-5 text-sm font-bold tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                <div className="grid grid-cols-3 gap-4">
                  <input type="text" placeholder="CITY" className="w-full bg-[#0a0a0f] border border-white/10 py-3.5 px-5 text-sm font-bold tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                  <input type="text" placeholder="STATE" className="w-full bg-[#0a0a0f] border border-white/10 py-3.5 px-5 text-sm font-bold tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                  <input type="text" placeholder="ZIP" className="w-full bg-[#0a0a0f] border border-white/10 py-3.5 px-5 text-sm font-bold tracking-widest text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="font-display text-2xl uppercase mb-6 flex items-center gap-3">
                <span className="text-[#00d4ff]">03.</span> Access Clearance
              </h2>
              <div className="p-6 border border-white/10 bg-[#0a0a0f] space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                  <ShieldCheck size={100} />
                </div>
                <input type="text" placeholder="CARD NUMBER" className="w-full bg-black/50 border border-white/10 py-3.5 px-5 text-sm font-mono text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                <div className="flex gap-4">
                  <input type="text" placeholder="MM/YY" className="w-1/2 bg-black/50 border border-white/10 py-3.5 px-5 text-sm font-mono text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                  <input type="text" placeholder="CVC" className="w-1/2 bg-black/50 border border-white/10 py-3.5 px-5 text-sm font-mono text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff] transition-colors" />
                </div>
              </div>
            </section>
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="glass-electric p-8 relative overflow-hidden group">
              <div className="scanlines absolute inset-0 opacity-10 pointer-events-none" />
              
              <h3 className="font-display text-2xl uppercase text-gradient-electric mb-6">Manifest</h3>
              
              <div className="space-y-4 mb-6">
                {items.map(item => (
                  <div key={item.cartItemId} className="flex gap-4 items-center">
                    <div className="w-10 h-10 flex items-center justify-center font-display text-black bg-[#00d4ff]" style={{ background: item.color }}>
                      {item.quantity}x
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-xs tracking-wider uppercase text-white/90">{item.name}</p>
                      <p className="text-[10px] text-white/40">{item.size}</p>
                    </div>
                    <p className="font-display text-lg" style={{ color: item.color }}>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="divider-electric my-6" />

              <div className="space-y-2 text-[10px] tracking-widest font-bold uppercase text-white/50 mb-6">
                <div className="flex justify-between"><span>Subtotal</span><span>${getTotal().toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Taxes</span><span>$0.00</span></div>
                <div className="flex justify-between text-[#39ff14]"><span>Shipping</span><span>Free</span></div>
              </div>

              <div className="flex justify-between items-end mb-8">
                <span className="text-xs tracking-widest uppercase text-white/60">Total</span>
                <span className="font-display text-4xl text-[#00d4ff]">${getTotal().toFixed(2)}</span>
              </div>

              <button 
                onClick={() => { clearCart(); setOrderPlaced(true); }}
                className="w-full btn-electric flex justify-center text-sm py-4"
              >
                Initiate Drop
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
