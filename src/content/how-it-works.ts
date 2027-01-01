/**
 * How It Works page content — visual timeline with per-step
 * "you provide / we do" details plus the logistics answers.
 */

export const howItWorks = {
  eyebrow: "How It Works",
  title: "A Simple, Transparent Process",
  intro:
    "You send us your contracts and subscriptions — we return an organized, source-referenced picture of your commitments. Everything happens by email. There are no accounts, no software to install, and no access to your systems.",
  steps: [
    {
      title: "Submit your request",
      summary:
        "Tell us about your company, what you want reviewed, and your preferred package. No documents needed yet.",
      youProvide: [
        "Company name, business email, and country",
        "What you want reviewed (contracts, subscriptions, or both)",
        "A rough document count",
      ],
      weDo: [
        "Review your scope and reply with a clear, fixed quotation",
        "Answer any questions before you commit to anything",
      ],
      cta: { label: "Start your request", href: "/request-audit" },
    },
    {
      title: "Receive your quotation",
      summary:
        "We confirm the scope, the deliverables, and the price by email — you approve it to begin.",
      youProvide: [
        "Your approval of the quotation",
        "The 50% deposit (the balance is due on delivery)",
      ],
      weDo: [
        "Send a written quotation with exact deliverables and timeline",
        "Start only after your approval — no surprise charges",
      ],
      cta: { label: "See pricing first", href: "/pricing" },
    },
    {
      title: "Approve & agree the document transfer",
      summary:
        "After you approve the quotation, we agree a file-transfer method and identify the provider before you share any documents. Do not send sensitive files through an unverified link or ordinary email attachment.",
      youProvide: [
        "Your contracts, subscription confirmations, and invoices",
        "Files in PDF, DOCX, XLSX, CSV, PNG, or JPG format",
      ],
      weDo: [
        "Send a checklist so you know exactly what to collect",
        "Confirm the file-transfer provider, access arrangements and instructions before you share files",
        "Confirm receipt and completeness before the clock starts",
      ],
      cta: { label: "Request an Audit", href: "/request-audit" },
    },
    {
      title: "Receive your results",
      summary:
        "You get your report, register, and calendar (per package) — organized, prioritized, and source-referenced.",
      youProvide: [],
      weDo: [
        "Deliver your results within the agreed timeline",
        "Mark every unconfirmed data point so you know what to verify",
        "Leave every decision with you — we never act on your behalf",
      ],
      cta: { label: "See a sample report", href: "/sample-report" },
    },
  ],
  turnaround: {
    title: "Turnaround",
    text: "Target turnaround: 3 business days after all required files are received, depending on volume and complexity. The clock starts when we confirm we have everything we need — not when the request is submitted.",
  },
  logistics: {
    eyebrow: "The Practical Details",
    title: "What You'll Want to Know",
    items: [
      {
        question: "When does payment happen?",
        answer:
          "You pay nothing when submitting the request. After you approve the quotation, a 50% deposit starts the work; the remaining balance is due on delivery of your results. All prices are in USD.",
        // TODO(owner): confirm deposit/balance terms and accepted payment methods.
      },
      {
        question: "When does the turnaround start?",
        answer:
          "The 3-business-day target starts after we receive all required files and confirm they are complete — not when the request is submitted. The agreed transfer method and provider are confirmed before you share files.",
      },
      {
        question: "Which files are accepted?",
        answer:
          "PDF, DOCX, XLSX, CSV, PNG, and JPG. One file counts as one document, and contracts and invoices both count toward your package limit.",
      },
      {
        question: "How are my files handled?",
        answer:
          "We agree the file-transfer method and identify the provider before you share files. Do not send sensitive documents through an unverified link. Our target is to delete working copies within 30 days after delivery, subject to applicable retention requirements.",
      },
      {
        question: "What exactly do I receive?",
        answer:
          "Depending on your package: a consolidated contract register (Excel), a renewal & cancellation deadline report (PDF), an importable renewal calendar (.ics), a potential-overlap review, and a prioritized action list. See Pricing for the full comparison.",
      },
      {
        question: "What do you NOT do?",
        answer:
          "We do not cancel subscriptions, contact vendors, or negotiate on your behalf — and we do not provide legal advice. We identify obligations, dates, and risks; every decision and action stays with you.",
      },
    ],
    pricingLink: { label: "Compare packages and deliverables", href: "/pricing" },
  },
  cta: {
    title: "Ready to start?",
    subtitle:
      "Tell us about your business and the documents you want reviewed — it takes about two minutes.",
    buttonLabel: "Request an Audit",
    href: "/request-audit",
  },
} as const;
