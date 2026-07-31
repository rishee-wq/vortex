"use client";

import { drinks } from "@/lib/data";
import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Flavours() {
  const { addItem } = useCartStore();
  const [filter, setFilter] = useState("all");

  const filteredDrinks = filter === "all" ? drinks : drinks.filter(d => d.category === filter);

  return (
    <div className="min-h-screen pt-40 pb-24 bg-[#050508] relative">
      {/* Ambient background glow based on first visible item */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] rounded-full blur-[150px] opacity-10 pointer-events-none transition-colors duration-1000"
        style={{ backgroundColor: filteredDrinks[0]?.color || '#00d4ff' }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 border-b border-white/5 pb-12">
          <div>
            <p className="text-[10px] tracking-[0.5em] uppercase text-white/40 mb-4 flex items-center gap-4">
              <span className="w-8 h-[1px] bg-white/20" /> The Complete Range
            </p>
            <h1 className="font-display text-6xl md:text-8xl lg:text-[7rem] uppercase leading-none text-white drop-shadow-lg">
              Flavours
            </h1>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {["all", "original", "zero", "nitro", "limited"].map((cat) => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] tracking-[0.2em] uppercase px-5 py-3 transition-all rounded-full ${
                  filter === cat ? "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.3)]" : "bg-[#0a0a0f] text-white/40 border border-white/5 hover:border-white/20 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {filteredDrinks.map((drink, i) => (
            <motion.div
              key={drink.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="group flex flex-col h-full bg-[#0a0a0f] border border-white/5 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500"
            >
              <Link href={`/shop/${drink.id}`} className="block relative aspect-[4/5] bg-black/20 overflow-hidden">
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-700"
                  style={{ background: `radial-gradient(circle at center, ${drink.color}, transparent 70%)` }}
                />
                
                {/* Visual Representation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div 
                    className="w-24 h-40 rounded-lg opacity-90 group-hover:opacity-100 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 relative"
                    style={{ background: drink.gradient, boxShadow: `0 20px 40px ${drink.color}40` }}
                  >
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-b from-[#e0e0e0] to-[#999999] rounded-t-lg opacity-80" />
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-t from-[#999999] to-[#e0e0e0] rounded-b-lg opacity-80" />
                    <div className="absolute inset-0 flex items-center justify-center mix-blend-overlay">
                       <span className="font-display text-3xl rotate-[-90deg] uppercase tracking-widest text-white/80">{drink.name.split(" ")[0]}</span>
                    </div>
                  </div>
                </div>

                {drink.category === "limited" && (
                  <div className="absolute top-4 left-4 bg-white text-black text-[9px] font-bold tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
                    Limited
                  </div>
                )}
              </Link>

              {/* Info */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/40">{drink.flavor}</p>
                  <div className="w-2 h-2 rounded-full" style={{ background: drink.color, boxShadow: `0 0 10px ${drink.color}` }} />
                </div>
                
                <h3 className="font-display text-3xl uppercase mb-2 group-hover:text-white text-white/90 transition-colors">{drink.name}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-6">{drink.tagline}</p>
                
                <div className="mt-auto flex items-center justify-between">
                  <p className="text-xl font-display" style={{ color: drink.color }}>${drink.price.toFixed(2)}</p>
                  
                  <button
                    onClick={() => addItem(drink)}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                    style={{ background: drink.color, color: '#000', boxShadow: `0 0 20px ${drink.color}30` }}
                  >
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
