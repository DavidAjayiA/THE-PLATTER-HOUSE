/* ==============================================================================
 * THE PLATTER HOUSE — CENTRAL CONFIGURATION
 * ==============================================================================
 * Manage your business contact details, email dispatches, and Paystack payment
 * credentials in this single file.
 * ============================================================================== */

// Store Information
export const STORE_NAME = "The Platter House";
export const STORE_TAGLINE = "Bespoke Nigerian Catering, Small Chops & Luxe Platters";

// Business Receiving Email (Where seller gets notified about new paid orders)
// ⚠️ To receive real emails, replace this with your active email address.
// FormSubmit will send you a one-time activation confirmation on your first order.
export const BUSINESS_EMAIL = "hello@theplatterhouse.com";

// Business WhatsApp Phone Number (International format without '+', spaces, or leading zeros)
// Example: Nigeria 07065058196 -> "2347065058196"
export const BUSINESS_WHATSAPP_PHONE = "2347065058196";
export const BUSINESS_PHONE_DISPLAY = "+234 706 505 8196";

// Business Pickup Address
export const BUSINESS_PICKUP_ADDRESS = "Plot 14, Admiralty Way, Lekki Phase 1, Lagos, Nigeria";

// Fixed Delivery Fee in Naira
export const DELIVERY_FEE = 5000;

// Paystack Public Key
// Get your test or live public key from: https://dashboard.paystack.com/#/settings/developer
// Test keys start with "pk_test_...", live keys start with "pk_live_..."
export const PAYSTACK_PUBLIC_KEY = "pk_test_89f7f07020c3ff8ef32922590af98e98ef77a9ad";

// Direct Bank Transfer Fallback Details
export const BANK_DETAILS = {
  bankName: "Guaranty Trust Bank (GTBank)",
  accountNumber: "0123456789",
  accountName: "The Platter House Catering Services",
};

export const BANK_DETAILS_STORAGE_KEY = "tph_bank_details";

export function getBankDetails() {
  try {
    const saved = localStorage.getItem(BANK_DETAILS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.bankName && parsed.accountName && parsed.accountNumber) {
        return {
          bankName: String(parsed.bankName).trim(),
          accountName: String(parsed.accountName).trim(),
          accountNumber: String(parsed.accountNumber).trim(),
        };
      }
    }
  } catch {}
  return { ...BANK_DETAILS };
}

export function saveBankDetails(details) {
  const normalized = {
    bankName: String(details.bankName || "").trim(),
    accountName: String(details.accountName || "").trim(),
    accountNumber: String(details.accountNumber || "").trim(),
  };
  try {
    localStorage.setItem(BANK_DETAILS_STORAGE_KEY, JSON.stringify(normalized));
    window.dispatchEvent(new CustomEvent("tph_bank_details_updated", { detail: normalized }));
  } catch {}
  return normalized;
}

export function resetBankDetails() {
  try {
    localStorage.removeItem(BANK_DETAILS_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent("tph_bank_details_updated", { detail: { ...BANK_DETAILS } }));
  } catch {}
  return { ...BANK_DETAILS };
}

// Vendor Security Access PIN (Default baseline code: 0000)
export const ADMIN_PIN = "0000";

// Showcase / Demo Mode for LinkedIn & Portfolio Testers
// (Set to true to show 1-Click Demo Login; set to false in strict production)
export const IS_DEMO_SHOWCASE_MODE = true;

// Admin Inactivity Auto-Lock Timeout in Minutes (Default baseline; can be customized in Admin Settings)
export const ADMIN_INACTIVITY_TIMEOUT_MINUTES = 3;

// Authorized Staff Email Accounts (Whitelisted for Two-Factor Device Authorization)
export const DEFAULT_AUTHORIZED_ADMINS = [
  { email: BUSINESS_EMAIL, role: "Owner / Master Admin" },
  { email: "demo@theplatterhouse.com", role: "Portfolio Demo Reviewer" },
  { email: "david@theplatterhouse.com", role: "Store Manager" },
  { email: "admin@theplatterhouse.com", role: "Kitchen Dispatch" },
];

// Supabase Cloud Database Configuration (Multi-device live sync)
export const SUPABASE_URL = "https://owrblegiqxyhjxzwjbwa.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_zXd_eK_mjwsyhWw5z-YgyA_l0DXos9K";



