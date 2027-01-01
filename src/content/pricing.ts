/**
 * Pricing content — one-time prices in USD. No monthly subscription.
 *
 * TODO(owner): every rule in `sharedTerms` is a DRAFT DEFAULT and needs
 * your confirmation before launch. Each item below is marked individually.
 */

export type PackageId = "starter" | "business" | "complete" | "custom";

export type PricingPackage = {
  id: PackageId;
  name: string;
  /** USD, one-time. `null` = custom quote. */
  price: number | null;
  recommended?: boolean;
  tagline: string;
  documentLimit: string;
  features: string[];
};

export const pricingIntro = {
  eyebrow: "Pricing",
  title: "Simple, One-Time Pricing",
  subtitle:
    "You buy a review, not a subscription. One payment, one audit, ready-to-use results — no monthly fees.",
} as const;

export const packages: PricingPackage[] = [
  {
    id: "starter",
    name: "Starter",
    price: 100,
    tagline: "A clear baseline for small stacks of documents.",
    documentLimit: "Up to 10 documents",
    features: [
      "Consolidated contract register",
      "Renewal & cancellation review",
      "PDF report",
    ],
  },
  {
    id: "business",
    name: "Business",
    price: 175,
    recommended: true,
    tagline: "The full picture — our recommended package.",
    documentLimit: "Up to 25 documents",
    features: [
      "Everything in Starter",
      "Potential overlap review",
      "Renewal calendar file (.ics)",
      "Priority action report",
    ],
  },
  {
    id: "complete",
    name: "Complete",
    price: 300,
    tagline: "For larger operations that need more depth.",
    documentLimit: "Up to 50 documents",
    features: [
      "Everything in Business",
      "Expanded review",
      "Management summary",
      "Delivery walkthrough",
    ],
  },
  {
    id: "custom",
    name: "Custom",
    price: null,
    tagline: "More than 50 documents, or a special scope.",
    documentLimit: "Custom scope",
    features: [
      "Custom quotation based on your scope",
      "Flexible document volume",
      "Tailored deliverables",
    ],
  },
];

export const pricingNotes = {
  // TODO(owner): confirm — contracts and invoices both count toward the limit.
  terms: [
    "Contracts and invoices both count toward the limit. One file = one document.",
    "Accepted files: PDF, DOCX, XLSX, CSV, PNG, JPG.",
    "Any extra fee for complex documents is quoted and approved before work starts.",
  ],
  // TODO(owner): confirm the "not included" list wording.
  notIncluded: [
    "Legal advice",
    "Cancelling subscriptions on your behalf",
    "Vendor negotiation",
  ],
  customCard: {
    title: "More than 50 documents?",
    description:
      "Tell us about your scope and we will send you a custom quotation — usually within one business day.",
  },
} as const;
