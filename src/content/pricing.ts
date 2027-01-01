/**
 * Pricing content — one-time prices in USD. No monthly subscription.
 *
 * TODO(owner): every rule in `pricingNotes` is a DRAFT DEFAULT and needs
 * your confirmation before launch (document counting, complexity fees,
 * deposit terms).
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

/** Rows for the deliverable comparison table. */
export const comparisonRows = [
  { deliverable: "Consolidated contract register", starter: true, business: true, complete: true },
  { deliverable: "Renewal & cancellation review", starter: true, business: true, complete: true },
  { deliverable: "PDF report", starter: true, business: true, complete: true },
  { deliverable: "Potential overlap review", starter: false, business: true, complete: true },
  { deliverable: "Renewal calendar file (.ics)", starter: false, business: true, complete: true },
  { deliverable: "Priority action report", starter: false, business: true, complete: true },
  { deliverable: "Expanded review", starter: false, business: false, complete: true },
  { deliverable: "Management summary", starter: false, business: false, complete: true },
  { deliverable: "Delivery walkthrough", starter: false, business: false, complete: true },
  { deliverable: "Document limit", starter: "10", business: "25", complete: "50" },
  { deliverable: "Target turnaround", starter: "3 days*", business: "3 days*", complete: "3 days*" },
] as const;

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
  payment: {
    // TODO(owner): confirm deposit percentage, balance timing, and payment methods.
    title: "Payment, simply",
    text: "No payment is due when you submit your request. After you approve the quotation, a 50% deposit starts the work and the balance is due on delivery. All prices are one-time, in USD — no subscriptions, no renewals (we practice what we audit).",
  },
  customCard: {
    title: "More than 50 documents?",
    description:
      "Tell us about your scope and we will send you a custom quotation — usually within one business day.",
  },
} as const;

export const valueSection = {
  eyebrow: "Why It's Worth It",
  title: "The Cost of Not Knowing",
  subtitle:
    "An audit is one payment against risks that recur every month. Here is what a review actually protects you from:",
  items: [
    {
      title: "Every renewal becomes a decision",
      description:
        "With notice deadlines in one place, each renewal becomes a planned choice — not an automatic default.",
    },
    {
      title: "Duplicated spend surfaces",
      description:
        "Overlapping tools and unused seats are laid out side by side, with sources — ready for your verification.",
    },
    {
      title: "Budgets rest on real numbers",
      description:
        "A single register of costs, terms, and dates replaces guesswork with something you can plan from.",
    },
    {
      title: "Nothing hides in the fine print",
      description:
        "Auto-renewal clauses and notice windows are extracted and dated — with the exact source for each.",
    },
  ],
} as const;

export const pricingFaq = {
  eyebrow: "Pricing FAQ",
  title: "Questions About Pricing",
  items: [
    {
      question: "What counts as one document?",
      answer:
        "One file = one document. A signed contract is one document, an order form is one document, and an invoice is one document. Contracts and invoices both count toward your package limit.",
    },
    {
      question: "What happens if I exceed my document limit during the audit?",
      answer:
        "We confirm the document count with your quotation, so this is rare. If more documents appear mid-audit, we pause and tell you the cost of the additional scope — nothing is charged without your approval.",
    },
    {
      question: "Are there extra fees?",
      answer:
        "Not by default. If a document needs unusual effort (for example, a very long or unusually complex contract), we quote any additional fee before starting — you approve it first or we skip it.",
    },
    {
      question: "Why one-time instead of a subscription?",
      answer:
        "Because the problem is usually not missing software — it's an unreviewed stack of documents. A one-time audit gives you organized, source-referenced files you own. If you need another review later, you pay for it once, when you need it.",
    },
    {
      question: "How does the deposit work?",
      answer:
        "A 50% deposit starts the work after you approve the quotation; the balance is due on delivery. You always know the full price before any payment.",
    },
    {
      question: "Can I upgrade my package after submitting?",
      answer:
        "Yes. If your scope changes before we begin, we simply adjust the quotation. If it changes mid-audit, we pause and quote the difference first.",
    },
  ],
} as const;
