import { useState } from "react";
import { useCart } from "./CartContext.jsx";
import brandLogo from "./IMG/the_platter_house_hq.jpg";

const NAV_LINKS = [
  { label: "Shop", href: "#shop" },
  { label: "Collections", href: "#collections" },
  { label: "Events & Catering", href: "#events" },
  { label: "Track Order", href: "#track" },
];

function CartIcon({ className = "w-4 h-4" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

export default function SiteHeader({ activeHref = "" }) {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="border-b sticky top-0 z-50"
      style={{ borderColor: "#E4DED2", backgroundColor: "#F6F2EB" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between gap-2 h-16 md:h-20">
        {/* Brand Logo & Single-Line Title */}
        <a
          href="#"
          className="font-display text-[17px] sm:text-xl tracking-tight hover:opacity-80 transition-opacity flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap"
          style={{ color: "#201D1B" }}
        >
          <img
            src={brandLogo}
            alt="The Platter House"
            className="w-8 h-8 sm:w-10 sm:h-10 object-contain rounded-full bg-white p-0.5 border border-[#E4DED2] shadow-sm flex-shrink-0"
          />
          <span className="whitespace-nowrap">The Platter House</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm transition-opacity pb-0.5 whitespace-nowrap ${
                  isActive
                    ? "font-semibold text-[#6E1E2B] border-b-2 border-[#6E1E2B]"
                    : "text-[#201D1B] hover:opacity-70"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#cart"
            className="text-sm px-4 py-2 rounded-sm text-white inline-flex items-center gap-2 hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            style={{ backgroundColor: "#6E1E2B" }}
          >
            <CartIcon className="w-4 h-4 shrink-0" />
            <span>Cart ({cartCount})</span>
            {cartCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            )}
          </a>
        </nav>

        {/* Mobile Right Controls (Crisp Single-Line Cart Pill + Menu Toggle) */}
        <div className="flex items-center gap-2 md:hidden shrink-0">
          <a
            href="#cart"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-white text-xs font-semibold shadow-sm active:scale-95 transition-transform whitespace-nowrap shrink-0"
            style={{ backgroundColor: "#6E1E2B" }}
            aria-label={`View cart (${cartCount} items)`}
          >
            <CartIcon className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden min-[380px]:inline">Cart</span>
            <span className="bg-white text-[#6E1E2B] font-bold rounded-full px-1.5 py-0.5 text-[10px] leading-none min-w-[18px] text-center">
              {cartCount}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="w-9 h-9 rounded-lg border border-[#E4DED2] bg-white/90 text-[#201D1B] flex items-center justify-center hover:bg-white active:scale-95 transition-all cursor-pointer shrink-0"
          >
            {menuOpen ? (
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="16" y2="12" />
                <line x1="4" y1="18" x2="12" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <div
          className="md:hidden px-4 sm:px-6 pb-5 pt-2 flex flex-col gap-1 shadow-md"
          style={{ borderTop: "1px solid #E4DED2", backgroundColor: "#FBF9F5" }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-sm px-3 py-2.5 rounded-md transition-colors ${
                  isActive
                    ? "bg-[#6E1E2B] text-white font-semibold"
                    : "text-[#201D1B] hover:bg-[#E4DED2]/50"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#cart"
            onClick={() => setMenuOpen(false)}
            className={`text-sm px-3 py-2.5 rounded-md font-semibold flex items-center gap-2 transition-colors ${
              activeHref === "#cart"
                ? "bg-[#6E1E2B] text-white"
                : "text-[#6E1E2B] hover:bg-[#6E1E2B]/10"
            }`}
          >
            <CartIcon className="w-4 h-4 shrink-0" />
            <span>View Cart ({cartCount} {cartCount === 1 ? "item" : "items"})</span>
          </a>
        </div>
      )}
    </header>
  );
}
