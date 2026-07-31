"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { drinks } from "@/lib/data";
import dynamic from "next/dynamic";

// Dynamically import the 3D scene to prevent SSR issues
const CanScene = dynamic(() => import("@/components/three/CanScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
    </div>
  ),
});

export default function Home() {
  const [activeDrinkIndex, setActiveDrinkIndex] = useState(0);
  const activeDrink = drinks[activeDrinkIndex];

  const nextDrink = () => {
    setActiveDrinkIndex((prev) => (prev + 1) % drinks.length);
  };

  const prevDrink = () => {
    setActiveDrinkIndex((prev) => (prev - 1 + drinks.length) % drinks.length);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050508]">
      {/* ═══ DYNAMIC BACKGROUND ═══ */}
      <AnimatePresence>
        <motion.div
          key={activeDrink.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          {/* Base gradient */}
          <div 
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${activeDrink.color}, transparent 70%)`
            }}
          />
          {/* Subtle noise */}
          <div className="absolute inset-0 noise-overlay opacity-50 mix-blend-overlay pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* ═══ HERO SWITCHER ═══ */}
      <section className="relative z-10 min-h-screen flex items-center justify-center pt-24 pb-12 px-6">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center h-full">
          
          {/* Text Content */}
          <div className="text-left space-y-6 z-20">
            <motion.div
              key={`text-${activeDrink.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div 
                  className="w-3 h-3 rounded-full animate-pulse"
                  style={{ background: activeDrink.color, boxShadow: `0 0 15px ${activeDrink.color}` }}
                />
                <p className="text-[10px] tracking-[0.4em] uppercase text-white/50">{activeDrink.tagline}</p>
              </div>
              
              <h1 className="font-display text-7xl md:text-8xl lg:text-[10rem] uppercase leading-[0.85] mb-6 text-white drop-shadow-2xl">
                {activeDrink.name.split(" ")[0]} <br />
                <span style={{ color: activeDrink.color }}>{activeDrink.name.split(" ")[1] || ""}</span>
              </h1>
              
              <p className="text-white/60 text-lg max-w-md leading-relaxed tracking-wide mb-10 border-l-2 pl-6" style={{ borderColor: activeDrink.color }}>
                {activeDrink.description}
              </p>

              <div className="flex items-center gap-6">
                <Link 
                  href={`/shop/${activeDrink.id}`}
                  className="btn-electric flex items-center gap-2 px-8 py-4 text-xs font-bold uppercase tracking-widest transition-transform hover:scale-105"
                  style={{ background: activeDrink.color, color: "#000", boxShadow: `0 0 30px ${activeDrink.color}40`, border: 'none' }}
                >
                  Get Yours <ArrowRight size={14} />
                </Link>
                <Link href="/shop" className="text-[10px] uppercase tracking-widest text-white/50 hover:text-white transition-colors">
                  View All Flavours
                </Link>
              </div>
            </motion.div>
          </div>

          {/* 3D Product Visual & Controls */}
          <div className="relative h-[60vh] lg:h-[80vh] flex flex-col items-center justify-center w-full z-10">
            {/* The 3D Can Showcase */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
              <CanScene activeDrink={activeDrink} />
            </div>

            {/* Controls */}
            <div className="absolute bottom-0 flex items-center gap-8 mt-12 z-20 pointer-events-auto bg-[#0a0a0f]/80 backdrop-blur-md px-6 py-3 rounded-full border border-white/10">
              <button 
                onClick={prevDrink}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronLeft size={20} />
              </button>
              
              {/* Pagination Dots */}
              <div className="flex gap-4">
                {drinks.map((d, i) => (
                  <button
                    key={d.id}
                    onClick={() => setActiveDrinkIndex(i)}
                    className="w-2.5 h-2.5 rounded-full transition-all duration-300 relative"
                  >
                    <span 
                      className="absolute inset-0 rounded-full transition-all duration-300"
                      style={{ 
                        background: i === activeDrinkIndex ? d.color : 'rgba(255,255,255,0.2)',
                        transform: i === activeDrinkIndex ? 'scale(1.5)' : 'scale(1)',
                        boxShadow: i === activeDrinkIndex ? `0 0 10px ${d.color}` : 'none'
                      }}
                    />
                  </button>
                ))}
              </div>

              <button 
                onClick={nextDrink}
                className="w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FLAVOUR GRID OVERVIEW ═══ */}
      <section className="py-32 relative z-10 bg-[#050508]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-[10px] tracking-[0.5em] uppercase text-white/40 mb-3">The Classics</p>
              <h2 className="font-display text-5xl md:text-6xl text-white uppercase">Choose Your Vibe</h2>
            </div>
            <Link href="/shop" className="text-[10px] tracking-[0.2em] uppercase text-white/50 hover:text-white flex items-center gap-2 transition-colors pb-2">
              Shop All <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {drinks.map((drink) => (
              <Link key={`grid-${drink.id}`} href={`/shop/${drink.id}`} className="group block">
                <div className="aspect-[4/5] relative overflow-hidden mb-6 border border-white/5 bg-[#0a0a0f] group-hover:border-white/20 transition-all duration-500 rounded-2xl">
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700" 
                    style={{ background: `radial-gradient(circle at center, ${drink.color}, transparent 70%)` }} 
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div 
                      className="w-20 h-36 rounded-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 group-hover:-translate-y-4 transition-all duration-500 relative" 
                      style={{ background: drink.gradient, boxShadow: `0 10px 40px ${drink.color}30` }} 
                    >
                       <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-b from-[#e0e0e0] to-[#999999] rounded-t-lg" />
                       <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-t from-[#999999] to-[#e0e0e0] rounded-b-lg" />
                    </div>
                  </div>
                </div>
                <div>
                  <p className="font-display text-2xl uppercase group-hover:text-white text-white/90 transition-colors">{drink.name}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">{drink.flavor}</p>
                    <p className="text-sm font-bold" style={{ color: drink.color }}>${drink.price}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
