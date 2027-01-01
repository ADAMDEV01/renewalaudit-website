/**
 * How It Works page content.
 */

export const howItWorks = {
  eyebrow: "How It Works",
  title: "A Simple, Transparent Process",
  intro:
    "You send us your contracts and subscriptions — we return an organized, source-referenced picture of your commitments. Everything happens by email. There are no accounts, no software to install, and no access to your systems.",
  steps: [
    {
      title: "Submit Your Request",
      summary:
        "Choose a package and tell us about your company and the documents you want reviewed.",
      details: [
        "Fill in the request form — company details, document count, and preferred package.",
        "No documents are needed at this stage.",
        "We review the scope and send you a quotation by email.",
      ],
    },
    {
      title: "Share Your Documents Securely",
      summary:
        "After we agree on scope, you receive secure upload instructions for your files.",
      details: [
        "You approve the quotation and pay a 50% deposit to start.",
        "We send you a document checklist and secure upload instructions.",
        "Accepted files: PDF, DOCX, XLSX, CSV, PNG, JPG.",
      ],
    },
    {
      title: "We Review Your Documents",
      summary:
        "We read the fine print: terms, costs, renewal dates, and cancellation notice periods.",
      details: [
        "Every key data point is traced back to its source document.",
        "Anything we cannot confirm is clearly marked as unconfirmed.",
        "Potentially overlapping services are flagged for your verification.",
      ],
    },
    {
      title: "Receive Your Audit Results",
      summary:
        "You get your report, spreadsheet, and calendar (per package), with clear next steps.",
      details: [
        "Deliverables depend on your package — see Pricing for details.",
        "Every finding is prioritized, so you know what needs action first.",
        "You decide what to keep, cancel, or renegotiate — we never act on your behalf.",
      ],
    },
  ],
  turnaround: {
    title: "Turnaround",
    text: "Target turnaround: 3 business days after all required files are received, depending on volume and complexity.",
  },
  journey: {
    eyebrow: "The Customer Journey",
    title: "What Working Together Looks Like",
    stages: [
      {
        title: "Tell us what you need",
        description:
          "Submit your request with company details, a document estimate, and your preferred package.",
      },
      {
        title: "Get your quotation",
        description:
          "We confirm the scope by email and send you a clear, fixed quotation.",
      },
      {
        title: "Approve & pay the deposit",
        description:
          "You approve the quotation and pay a 50% deposit to begin.",
      },
      {
        title: "Share your documents",
        description:
          "You receive secure upload instructions and share your contracts, subscriptions, and invoices.",
      },
      {
        title: "We review",
        description:
          "We review terms, costs, renewal dates, and notice deadlines — and flag what needs attention.",
      },
      {
        title: "Get your results",
        description:
          "You receive your report, register, and calendar — organized, prioritized, and source-referenced.",
      },
    ],
  },
  cta: {
    title: "Ready to start?",
    subtitle:
      "Tell us about your business and the documents you want reviewed — it takes about two minutes.",
    buttonLabel: "Request an Audit",
    href: "/request-audit",
  },
} as const;
