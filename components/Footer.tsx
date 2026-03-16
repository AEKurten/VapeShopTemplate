import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

const shopLinks = [
  { href: "/products?category=disposables", label: "Disposables" },
  { href: "/products?category=pod-kits", label: "Pod Kits" },
  { href: "/products?category=e-liquids", label: "E-Liquids" },
  { href: "/products?category=mods", label: "Mods & Tanks" },
  { href: "/products?category=accessories", label: "Accessories" },
];

const helpLinks = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/returns", label: "Returns Policy" },
  { href: "/shipping", label: "Shipping Info" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/age-policy", label: "Age Policy (18+)" },
  { href: "/tpedca", label: "TPEDCA Compliance" },
];

function FooterColumn({ heading, links }: { heading: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-sm tracking-[0.25em] text-white uppercase mb-5">
        {heading}
      </h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-smoke-500 hover:text-vapor-300 text-sm font-sans transition-colors duration-250 group flex items-center gap-0"
            >
              <span className="w-0 group-hover:w-2.5 overflow-hidden transition-all duration-250 text-vapor-500 text-xs">›</span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-smoke-950">

      {/* Health warning — SA Dept of Health required */}
      <div className="border-t border-amber-900/30 bg-amber-950/20 py-3.5 px-6">
        <p className="text-amber-500/65 text-[10px] tracking-[0.14em] uppercase text-center max-w-4xl mx-auto font-sans leading-relaxed">
          ⚠ <strong className="text-amber-400/80">Health Warning:</strong>{" "}
          This product contains nicotine which is a highly addictive substance. Not for sale to persons under 18.
          Keep out of reach of children. Not recommended for non-smokers, pregnant or breastfeeding women,
          or persons with cardiovascular conditions.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10 py-14 border-b border-smoke-800/60">

          {/* Brand column */}
          <div>
            {/* Logo */}
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5 group">
              <div className="w-7 h-7 bg-gradient-to-br from-vapor-600 to-neon-600 flex items-center justify-center shadow-lg shadow-vapor-500/20 flex-none">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <rect x="1" y="6" width="9" height="5" rx="2.5" fill="white" opacity="0.95"/>
                  <rect x="10" y="7" width="4" height="3" rx="1.5" fill="white" opacity="0.6"/>
                  <path d="M6 6 Q7 2 8 1 Q9 2 6 6" fill="white" opacity="0.5"/>
                </svg>
              </div>
              <span className="font-display text-lg tracking-wider text-white uppercase">
                Tjoef<span className="text-vapor-400"> Shop</span>
              </span>
            </Link>

            <p className="text-smoke-500 text-sm leading-relaxed font-sans mb-2 max-w-xs">
              South Africa&apos;s premier vape destination. Beat the Unbeatable.
            </p>
            <p className="text-smoke-600 text-xs font-sans mb-6">
              36 Chopin St, Vanderbijlpark, SW5 Proper · 066-535-0888
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2 mb-7">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="w-8 h-8 border border-smoke-700 hover:border-vapor-500/50 flex items-center justify-center text-smoke-600 hover:text-vapor-400 transition-all duration-300"
                >
                  <Icon size={14} />
                </Link>
              ))}
            </div>

            {/* Compliance badges — horizontal row */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: "18+ Only",         color: "text-amber-500/60 border-amber-900/50 bg-amber-950/20" },
                { label: "TPEDCA Compliant", color: "text-neon-500/60 border-neon-900/40 bg-neon-950/20" },
                { label: "SA Verified",      color: "text-vapor-500/60 border-vapor-900/50 bg-vapor-950/20" },
              ].map(({ label, color }) => (
                <span
                  key={label}
                  className={`inline-block px-2.5 py-1 border text-[9px] tracking-[0.22em] uppercase font-sans ${color}`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <FooterColumn heading="Shop" links={shopLinks} />
          <FooterColumn heading="Help" links={helpLinks} />
          <FooterColumn heading="Legal" links={legalLinks} />
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-smoke-700 text-xs font-sans">
            © {new Date().getFullYear()} Tjoef Shop (Pty) Ltd · Not for sale to persons under 18
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="text-smoke-700 text-[10px] tracking-[0.16em] uppercase font-sans">🇿🇦 South Africa</span>
            <span className="text-smoke-800 text-[10px]">·</span>
            <span className="text-smoke-700 text-[10px] tracking-[0.16em] uppercase font-sans">TPEDCA Act 4 of 2022</span>
            <span className="text-smoke-800 text-[10px]">·</span>
            <span className="text-smoke-700 text-[10px] tracking-[0.16em] uppercase font-sans">Adults Only</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
