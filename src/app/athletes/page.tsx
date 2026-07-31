"use client";

import { athletes } from "@/lib/data";
import { Quote, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function Athletes() {
  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#39ff14]/50 mb-4">The Vortex Roster</p>
          <h1 className="font-display text-6xl md:text-8xl uppercase text-gradient-neon mb-4">Athletes</h1>
          <p className="text-white/40 max-w-lg mx-auto">They push the boundaries of human performance. We provide the fuel.</p>
        </div>

        {/* Athlete Grid */}
        <div className="space-y-32">
          {athletes.map((athlete, i) => (
            <div key={athlete.name} className={`flex flex-col ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-24`}>
              
              {/* Image side */}
              <div className="w-full lg:w-1/2 relative group">
                <div className="absolute inset-0 bg-[#39ff14]/10 blur-[100px] rounded-full mix-blend-screen opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative aspect-[4/5] overflow-hidden border border-white/5">
                  <div className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" style={{ backgroundImage: `url(${athlete.image})` }} />
                  {/* Scanline overlay */}
                  <div className="scanlines absolute inset-0 opacity-20" />
                </div>
              </div>

              {/* Content side */}
              <div className="w-full lg:w-1/2 space-y-8">
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#39ff14] mb-3">{athlete.sport}</p>
                  <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-none">{athlete.name}</h2>
                </div>

                {/* Quote */}
                <div className="glass-neon p-6 relative">
                  <Quote size={24} className="text-[#39ff14]/30 absolute -top-3 -left-3" />
                  <p className="text-white/60 italic leading-relaxed">"{athlete.quote}"</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                  {Object.entries(athlete.stats).map(([key, value]) => (
                    <div key={key}>
                      <p className="font-display text-3xl text-gradient-electric">{value}</p>
                      <p className="text-[9px] tracking-[0.1em] uppercase text-white/30 mt-1">{key}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
