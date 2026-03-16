import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import AgeVerification from "@/components/AgeVerification";
import AgeDenied from "@/components/AgeDenied";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Tjoef Shop — Premium Vape Store South Africa",
    template: "%s | Tjoef Shop",
  },
  description:
    "Tjoef Shop is South Africa's premier destination for vaping products. Shop disposables, pod kits, e-liquids, mods and accessories. TPEDCA compliant. For adults 18+ only.",
  keywords: [
    "vape shop South Africa",
    "e-cigarettes SA",
    "disposable vapes",
    "e-liquids",
    "pod kits",
    "vape store Johannesburg",
    "vape store Cape Town",
  ],
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "age-verification": "required",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${bebasNeue.variable} ${dmSans.variable}`}>
      <body className="bg-smoke-900 text-smoke-100 antialiased">
        {/* Legal gates — render above everything */}
        <AgeVerification />
        <AgeDenied />

        {/* Main layout */}
        <Navbar />
        <CartSidebar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
