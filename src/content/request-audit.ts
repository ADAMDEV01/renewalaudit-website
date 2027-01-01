/**
 * Request Audit page content: multi-step form copy, field reasons,
 * suggestion/warning logic copy, and side info.
 */

import type {
  DocumentEstimate,
  PackageOption,
  ReviewScope,
} from "@/lib/validations";

export const requestAudit = {
  title: "Request an Audit",
  intro: "Share a few details in one short form. No files or payment are needed to submit your request.",
  noUploadsNote:
    "No documents are needed at this stage. After you approve the quotation, we confirm the file-transfer provider and instructions with you in writing.",
  form: {
    progressLabel: "Request details",
    steps: {
      company: "Company",
      scope: "Documents",
      count: "Count",
      package: "Package",
      details: "Details",
      review: "Review",
    },
    sections: {
      company: "Your company",
      scope: "What should we review?",
      count: "How many documents?",
      package: "Which package?",
      details: "Anything else?",
      review: "Review and submit",
    },
    fields: {
      companyName: {
        label: "Company name",
        placeholder: "e.g. Northwind Studio",
        reason: "So your quotation and reference number are addressed correctly.",
      },
      email: {
        label: "Business email",
        placeholder: "you@company.com",
        reason: "Our main contact channel — your quotation, document-transfer instructions, and results all arrive here.",
      },
      country: {
        label: "Country",
        placeholder: "e.g. Germany",
        reason: "Helps us plan time zones for any calls and consider regional document formats.",
      },
      reviewScope: {
        label: "Document types",
        reason: "Tells us what to look for when we read your documents — contracts, subscriptions, or both.",
      },
      estimatedDocuments: {
        label: "Estimated documents",
        reason:
          "A rough count is fine — it lets us confirm the right package and price before you commit to anything. Contracts and invoices both count.",
      },
      preferredPackage: {
        label: "Preferred package",
        reason:
          "Your starting point — we confirm the fit (or suggest a better one) with your quotation.",
      },
      additionalDetails: {
        label: "Additional details",
        reason: "Optional — the more specific you are, the more targeted your quotation and audit.",
        placeholder:
          "e.g. We suspect we have two overlapping design tools and want to check before renewals in Q2…",
      },
      consent: {
        label: "I agree to the Terms of Service and the Privacy Policy, and understand this is a service, not software.",
      },
      next: "Continue",
      back: "Back",
      submit: "Submit Request",
      submitting: "Sending…",
    },
    suggestions: {
      business: "11–25 documents fits the Business package — we've highlighted it for you.",
      customRoute:
        "More than 50 documents needs a custom scope, so we've selected the Custom package for you.",
    },
    warnings: {
      conflict: (pkg: string, limit: number) =>
        `${pkg} covers up to ${limit} documents — your estimate is higher. The audit would stop early; we recommend a larger package or Custom.`,
    },
    review: {
      title: "One last look",
      subtitle: "Check everything below — you can edit any step before submitting.",
      edit: "Edit",
      priceLabel: "Selected package (if you proceed)",
      customPrice: "Custom quotation",
      priceNote:
        "This is an indicative package selection, not a charge. Your first review of up to 2 documents is free. A paid audit starts only after you approve a written quotation.",
      summaryLabels: {
        company: "Company",
        email: "Email",
        country: "Country",
        scope: "What to review",
        count: "Estimated documents",
        pkg: "Package",
        details: "Additional details",
        none: "—",
      },
    },
    successNote:
      "Start with a free review of up to 2 documents. Do not send confidential files until we confirm the file-transfer provider and instructions with you in writing.",
  },
  side: {
    heading: "What happens next",
    steps: [
      {
        title: "We confirm the scope",
        description:
          "We review your request and reply by email with a clear quotation — usually within 1 business day.",
        // TODO(owner): confirm the 1-business-day response time.
      },
      {
        title: "You approve & pay the deposit",
        description:
          "If the quotation works for you, approve it. We send an invoice and confirm the agreed deposit and payment method before work starts.",
      },
      {
        title: "We start the audit",
        description:
          "We confirm the file-transfer method before you share documents. The delivery target is 3 business days after all required files are received and confirmed complete.",
      },
    ],
    privacyNote:
      "Your details are used only to respond to your request. See our Privacy Policy for how we handle data.",
    contactAlternative: "Prefer email? Reach us at",
  },
} as const;

export const documentEstimateLabels: Record<DocumentEstimate, string> = {
  "up-to-10": "Up to 10",
  "11-25": "11–25",
  "26-50": "26–50",
  "more-than-50": "More than 50",
};

export const packageLabels: Record<PackageOption, string> = {
  starter: "Starter — $100",
  business: "Business — $175 (Recommended)",
  complete: "Complete — $300",
  custom: "Custom (more than 50 documents)",
};

export const reviewScopeLabels: Record<ReviewScope, string> = {
  contracts: "Contracts",
  subscriptions: "Subscriptions",
  both: "Both contracts & subscriptions",
};

export const documentEstimateHints: Record<DocumentEstimate, string> = {
  "up-to-10": "Fits the Starter package.",
  "11-25": "Fits the Business package.",
  "26-50": "Fits the Complete package.",
  "more-than-50": "Needs a custom quotation.",
};

export const packageHints: Record<PackageOption, string> = {
  starter: "Up to 10 documents.",
  business: "Up to 25 documents. Best value.",
  complete: "Up to 50 documents.",
  custom: "For special scopes.",
};
