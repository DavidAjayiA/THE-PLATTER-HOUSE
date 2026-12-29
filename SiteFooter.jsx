import {
  STORE_NAME,
  BUSINESS_EMAIL,
  BUSINESS_PHONE_DISPLAY,
} from "./config.js";

export default function SiteFooter() {
  return (
    <footer style={{ backgroundColor: "#201D1B", color: "#F6F2EB" }}>
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <a
            href="#"
            className="font-display text-xl tracking-tight hover:opacity-80 transition-opacity inline-block"
          >
            {STORE_NAME}
          </a>
          <p className="text-sm mt-3 max-w-xs" style={{ color: "#C9C3BA" }}>
            Small chops, platters and full event catering for weddings,
            birthdays and corporate gatherings across the city.
          </p>
        </div>

        <div>
          <p className="text-sm mb-4" style={{ color: "#A9824F" }}>
            Explore
          </p>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <a href="#shop" className="hover:opacity-70 transition-opacity">
                Shop
              </a>
            </li>
            <li>
              <a href="#collections" className="hover:opacity-70 transition-opacity">
                Collections
              </a>
            </li>
            <li>
              <a href="#events" className="hover:opacity-70 transition-opacity">
                Events &amp; Catering
              </a>
            </li>
            <li>
              <a href="#track" className="hover:opacity-70 transition-opacity">
                Track Order
              </a>
            </li>
            <li className="pt-2 mt-1 border-t border-white/10">
              <a
                href="#admin"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A9824F] hover:text-[#D4AE75] transition-colors"
                title="Kitchen & Dispatch Admin"
              >
                <svg
                  className="w-3.5 h-3.5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                <span>Staff Portal</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm mb-4" style={{ color: "#A9824F" }}>
            Get in touch
          </p>
          <ul className="flex flex-col gap-3 text-sm" style={{ color: "#C9C3BA" }}>
            <li>{BUSINESS_EMAIL}</li>
            <li>{BUSINESS_PHONE_DISPLAY}</li>
            <li>Lekki Phase 1, Lagos</li>
            <li>Orders close daily at 4pm for next-day delivery.</li>
          </ul>
        </div>
      </div>

      {/* Extra bottom clearance (pb-24 md:pb-16) keeps links safely above floating badges like "Powered by Netlify" */}
      <div
        className="max-w-6xl mx-auto px-6 md:px-10 pt-6 pb-24 md:pb-16 flex flex-col md:flex-row justify-between gap-3 text-sm"
        style={{ borderTop: "1px solid #3A3632", color: "#8A857D" }}
      >
        <span>
          © {new Date().getFullYear()} {STORE_NAME}. All rights reserved.
        </span>
        <div className="flex flex-wrap gap-x-5 gap-y-2 items-center">
          <a href="#privacy" className="hover:opacity-70 transition-opacity">
            Privacy Policy
          </a>
          <a href="#terms" className="hover:opacity-70 transition-opacity">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
