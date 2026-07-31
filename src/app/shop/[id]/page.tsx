"use client";

import { drinks } from "@/lib/data";
import { useCartStore } from "@/store/cartStore";
import { ArrowLeft, Plus, Minus, ShoppingBag, Droplets, Zap, Flame } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import { use } from "react";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const drink = drinks.find(d => d.id === resolvedParams.id);
  const { addItem } = useCartStore();
  const [qty, setQty] = useState(1);

  if (!drink) return notFound();

  return (
    <div className="min-h-screen pt-32 pb-24 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[#050508] -z-20" />
      <div 
        className="absolute inset-0 opacity-10 -z-10 blur-[150px] transition-colors duration-1000"
        style={{ background: `radial-gradient(circle at center, ${drink.color}, transparent 60%)` }}
      />
      
      <div className="container mx-auto px-6 lg:px-12">
        <Link href="/shop" className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors mb-12">
          <ArrowLeft size={14} /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Product Visuals */}
          <div className="relative group">
            {/* Backdrop Glow */}
            <div 
              className="absolute inset-0 rounded-full blur-[100px] opacity-20 scale-75 group-hover:scale-100 transition-transform duration-700"
              style={{ backgroundColor: drink.color }}
            />
            
            <div className="relative aspect-[3/4] flex items-center justify-center border border-white/5 bg-[#0a0a0f]/50 backdrop-blur-sm overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.03)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.03)_50%,rgba(255,255,255,0.03)_75%,transparent_75%,transparent)] bg-[length:24px_24px] opacity-20" />
              
              <motion.div 
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-48 h-80 rounded-lg shadow-2xl relative"
                style={{ 
                  background: drink.gradient, 
                  boxShadow: `0 20px 80px ${drink.color}50, inset 0 0 40px rgba(0,0,0,0.5)` 
                }}
              >
                {/* Can Details Simulation */}
                <div className="absolute top-8 left-8 right-8 h-1/2 border-b border-white/20" />
                <div className="absolute top-4 left-0 right-0 h-[2px] bg-white/30" />
                <div className="absolute bottom-4 left-0 right-0 h-[2px] bg-white/30" />
                <p className="absolute bottom-8 left-6 font-display text-white/90 text-3xl rotate-[-90deg] origin-bottom-left uppercase tracking-widest mix-blend-overlay">{drink.name.split(" ")[1]}</p>
                <div className="absolute top-12 right-6">
                  <Zap size={24} className="text-white/60" fill="currentColor" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full animate-pulse" style={{ background: drink.color, boxShadow: `0 0 10px ${drink.color}` }} />
                <span className="text-[10px] tracking-[0.3em] uppercase" style={{ color: drink.color }}>{drink.category} Edition</span>
              </div>
              
              <h1 className="font-display text-5xl md:text-7xl uppercase mb-4 text-white leading-none">{drink.name}</h1>
              <p className="text-2xl font-display mb-8" style={{ color: drink.color }}>${drink.price.toFixed(2)}</p>
              
              <p className="text-white/60 text-lg leading-relaxed mb-10 border-l-2 pl-6" style={{ borderColor: `${drink.color}50` }}>
                {drink.description}
              </p>
              
              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-10 pb-10 border-b border-white/10">
                <div className="text-center">
                  <Zap size={20} className="mx-auto mb-2 opacity-70" style={{ color: drink.color }} />
                  <p className="font-bold text-sm">{drink.caffeine}</p>
                  <p className="text-[9px] uppercase tracking-widest text-white/30">Caffeine</p>
                </div>
                <div className="text-center border-x border-white/10">
                  <Flame size={20} className="mx-auto mb-2 opacity-70" style={{ color: drink.color }} />
                  <p className="font-bold text-sm">{drink.calories}</p>
                  <p className="text-[9px] uppercase tracking-widest text-white/30">Calories</p>
                </div>
                <div className="text-center">
                  <Droplets size={20} className="mx-auto mb-2 opacity-70" style={{ color: drink.color }} />
                  <p className="font-bold text-sm">{drink.size}</p>
                  <p className="text-[9px] uppercase tracking-widest text-white/30">Volume</p>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-white/20 bg-white/5">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-4 text-white/50 hover:text-white transition-colors"><Minus size={16} /></button>
                  <span className="w-12 text-center font-bold">{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="p-4 text-white/50 hover:text-white transition-colors"><Plus size={16} /></button>
                </div>
                
                <button 
                  onClick={() => {
                    for(let i=0; i<qty; i++) addItem(drink);
                    setQty(1);
                  }}
                  className="flex-1 py-4 flex items-center justify-center gap-3 text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:scale-[1.02]"
                  style={{ background: drink.color, color: '#000', boxShadow: `0 0 20px ${drink.color}40` }}
                >
                  <ShoppingBag size={18} /> Add To Supply
                </button>
              </div>

              {/* Ingredients peek */}
              <div className="mt-12">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/30 mb-2">Primary Payload</p>
                <div className="flex flex-wrap gap-2">
                  {drink.ingredients.map(ing => (
                    <span key={ing} className="text-xs bg-white/5 border border-white/10 px-3 py-1 text-white/60">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </div>
  );
}
