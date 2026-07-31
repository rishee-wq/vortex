"use client";

import { drinks } from "@/lib/data";
import { Zap, Droplets, Flame, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const NutritionBar = ({ label, value, max, color }: { label: string; value: number; max: number; color: string }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] tracking-[0.2em] uppercase font-bold">
      <span className="text-white/40">{label}</span>
      <span style={{ color }}>{value}mg</span>
    </div>
    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${(value / max) * 100}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{ background: color, boxShadow: `0 0 10px ${color}` }}
      />
    </div>
  </div>
);

export default function Nutrition() {
  return (
    <div className="min-h-screen pt-40 pb-24 bg-[#050508] relative">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header */}
        <div className="mb-24 border-b border-white/5 pb-12 text-center lg:text-left">
          <p className="text-[10px] tracking-[0.5em] uppercase text-white/40 mb-4 flex items-center justify-center lg:justify-start gap-4">
            <span className="w-8 h-[1px] bg-white/20 hidden lg:block" /> What&apos;s Inside
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h1 className="font-display text-6xl md:text-8xl lg:text-[7rem] uppercase text-white leading-none">
              Nutrition
            </h1>
            <p className="text-white/40 max-w-sm text-sm leading-relaxed lg:text-right">
              Every ingredient serves a purpose. No fillers, no nonsense — pure performance fuel designed for the elite.
            </p>
          </div>
        </div>

        {/* Key Ingredients */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
          {[
            { icon: <Zap size={24} />, name: "Energy Blend", amount: "140–150 kcal", desc: "Clean, sustained energy without the crash. Sourced from premium ingredients.", color: "#ff6b00" },
            { icon: <Droplets size={24} />, name: "Hydration", amount: "330ml", desc: "Perfect volume for quick refreshment on the go without weighing you down.", color: "#0055ff" },
            { icon: <Flame size={24} />, name: "Caffeine", amount: "0–38mg", desc: "Light caffeine profiles to match your desired intensity level.", color: "#e60000" },
            { icon: <Shield size={24} />, name: "Quality", amount: "100%", desc: "Made with rigorously tested, high-quality flavor extracts.", color: "#00cc44" },
          ].map((ing, i) => (
            <motion.div 
              key={ing.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#0a0a0f] p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-colors group"
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-6 bg-white/5 group-hover:scale-110 transition-transform duration-500" style={{ color: ing.color }}>
                {ing.icon}
              </div>
              <h3 className="font-display text-2xl mb-2 text-white">{ing.name}</h3>
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase mb-4" style={{ color: ing.color }}>{ing.amount}</p>
              <p className="text-sm text-white/40 leading-relaxed">{ing.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Per-flavour comparison */}
        <div className="mb-24">
          <h2 className="font-display text-4xl text-white mb-12">Flavour by Flavour</h2>
          <div className="space-y-6">
            {drinks.map((drink, i) => (
              <motion.div 
                key={drink.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-[#0a0a0f] p-6 lg:p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all duration-300"
              >
                <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr_150px] gap-8 lg:gap-12 items-center">
                  {/* Name */}
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ background: drink.color, boxShadow: `0 0 10px ${drink.color}` }} />
                      <h3 className="font-display text-2xl uppercase tracking-wider text-white">{drink.name}</h3>
                    </div>
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/30">{drink.size} · {drink.calories}</p>
                  </div>

                  {/* Bars */}
                  <div className="space-y-5">
                    <NutritionBar label="Caffeine" value={parseInt(drink.caffeine)} max={40} color={drink.color} />
                  </div>

                  {/* Price + CTA */}
                  <div className="text-left lg:text-right flex flex-col justify-between h-full">
                    <p className="font-display text-3xl mb-4" style={{ color: drink.color }}>${drink.price.toFixed(2)}</p>
                    <Link href={`/shop/${drink.id}`} className="inline-flex items-center justify-start lg:justify-end gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40 hover:text-white transition-colors">
                      View Details <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
