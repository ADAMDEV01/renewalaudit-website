/**
 * Site-wide content: brand, contact, and shared copy.
 * Keep this file as the single source of truth for brand-level wording.
 */

export const site = {
  // TODO(owner): "RenewalAudit" is the temporary product name — confirm or replace.
  name: "RenewalAudit",
  tagline: "Know What You're Paying For. Never Miss a Renewal.",
  category: "Contract & Subscription Management Audit Service",
  description:
    "We review your contracts and subscriptions, identify renewal risks, and organize your upcoming obligations into one clear, actionable report.",
  // TODO(owner): replace with the real public contact email before launch.
  contactEmail: "admjmhh40@gmail.com",
  copyright: `Copyright © ${new Date().getFullYear()} ${"RenewalAudit"}. All rights reserved.`,
} as const;

export const navLinks = [
  { label: "Before You Sign", href: "/before-you-sign" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "Sample Report", href: "/sample-report" },
  { label: "FAQ", href: "/faq" },
] as const;

export const footerNav = {
  company: [
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
  ],
  services: [
    { label: "Free Renewal Checklist", href: "/free-renewal-checklist" },
    { label: "SaaS Contract Review", href: "/saas-contract-review" },
    { label: "Vendor Renewal Review", href: "/vendor-contract-renewal-review" },
    { label: "Before You Sign", href: "/before-you-sign" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Pricing", href: "/pricing" },
    { label: "Sample Report", href: "/sample-report" },
  ],
  contact: [
    { label: "Request an Audit", href: "/request-audit" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
} as const;
