import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050508] pt-24 pb-12 border-t border-[#00d4ff]/10 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-[#00d4ff]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Zap size={20} className="text-[#00d4ff]" fill="currentColor" />
              <span className="font-display text-3xl tracking-[0.15em] uppercase text-gradient-electric">Vortex</span>
            </Link>
            <p className="text-white/30 text-sm leading-relaxed">Premium energy for those who push beyond limits.</p>
          </div>
          <div>
            <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#00d4ff]/60 mb-6">Products</h3>
            <ul className="space-y-3 text-sm text-white/40">
              <li><Link href="/flavours" className="hover:text-[#00d4ff] transition-colors">All Flavours</Link></li>
              <li><Link href="/shop" className="hover:text-[#00d4ff] transition-colors">Shop</Link></li>
              <li><Link href="/nutrition" className="hover:text-[#00d4ff] transition-colors">Nutrition Facts</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#00d4ff]/60 mb-6">Community</h3>
            <ul className="space-y-3 text-sm text-white/40">
              <li><Link href="/athletes" className="hover:text-[#00d4ff] transition-colors">Athletes</Link></li>
              <li><a href="#" className="hover:text-[#00d4ff] transition-colors">Events</a></li>
              <li><a href="#" className="hover:text-[#00d4ff] transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-[#00d4ff] transition-colors">YouTube</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#00d4ff]/60 mb-6">Join the Storm</h3>
            <p className="text-white/30 text-sm mb-4">Get exclusive drops & athlete content.</p>
            <form className="relative">
              <input type="email" placeholder="YOUR EMAIL" className="w-full bg-white/5 border border-white/10 py-3 px-4 text-[11px] tracking-[0.15em] text-white placeholder:text-white/20 focus:outline-none focus:border-[#00d4ff]/50 transition-colors" />
              <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 bg-[#00d4ff] text-[#050508] p-2"><ArrowRight size={14} /></button>
            </form>
          </div>
        </div>
        <div className="divider-electric mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between text-[10px] text-white/20 tracking-[0.15em] uppercase">
          <p>&copy; {new Date().getFullYear()} VORTEX Energy. All Rights Reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white/50 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/50 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/50 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
