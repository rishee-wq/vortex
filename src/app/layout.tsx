import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SmoothScroll from "@/components/SmoothScroll";

const bebasNeue = Bebas_Neue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VORTEX — Premium Energy Drink",
  description: "Unleash the storm. Premium energy drinks for extreme athletes. 160-300mg caffeine, taurine, and B-vitamins.",
  keywords: ["energy drink", "VORTEX", "extreme sports", "caffeine", "performance"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${bebasNeue.variable} ${inter.variable} antialiased bg-[#050508] text-white`}>
        <SmoothScroll>
          <Navbar />
          <CartDrawer />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
        <div className="noise-overlay" />
      </body>
    </html>
  );
}
