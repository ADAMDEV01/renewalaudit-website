import type {
  DocumentEstimate,
  PackageOption,
  ReviewScope,
} from "@/lib/validations";

/**
 * Request Audit page content: form labels, option labels, and side info.
 */

export const requestAudit = {
  title: "Request an Audit",
  intro: "Tell us about your business and the documents you want reviewed.",
  noUploadsNote:
    "No documents are needed at this stage. After you approve the quotation, we send you secure upload instructions.",
  form: {
    sections: {
      company: "Your company",
      scope: "Your audit",
    },
    fields: {
      companyName: {
        label: "Company name",
        placeholder: "e.g. Northwind Studio",
      },
      email: {
        label: "Business email",
        placeholder: "you@company.com",
        hint: "We use this only to reply to your request.",
      },
      country: {
        label: "Country",
        placeholder: "e.g. Germany",
      },
      estimatedDocuments: {
        label: "Estimated documents",
        hint: "Contracts and invoices both count. A rough estimate is fine.",
      },
      preferredPackage: {
        label: "Preferred package",
        hint: "We will confirm the fit with your quotation.",
      },
      reviewScope: {
        label: "What to review",
      },
      additionalDetails: {
        label: "Additional details",
        hint: "Optional — anything specific you want us to look at?",
        placeholder:
          "e.g. We suspect we have two overlapping design tools and want to check before renewals in Q2…",
      },
      submit: "Submit Request",
      submitting: "Sending…",
    },
    successNote:
      "By submitting, you agree to our Terms of Service and Privacy Policy. We reply with a quotation, usually within 1–2 business days.",
    // TODO(owner): confirm the 1–2 business day response time.
  },
  side: {
    heading: "What happens next",
    steps: [
      {
        title: "We confirm the scope",
        description:
          "We review your request and reply by email with a clear quotation, usually within 1–2 business days.",
      },
      {
        title: "You approve & pay the deposit",
        description:
          "If the quotation works for you, approve it and pay a 50% deposit to start.",
      },
      {
        title: "We start the audit",
        description:
          "You receive secure upload instructions. Your audit is delivered within 3 business days of receiving all files.",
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
  "more-than-50": "We will send a custom quotation.",
};

export const packageHints: Record<PackageOption, string> = {
  starter: "Up to 10 documents.",
  business: "Up to 25 documents. Best value.",
  complete: "Up to 50 documents.",
  custom: "For special scopes.",
};
