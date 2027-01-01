/**
 * FAQ content — honest, concise answers.
 * Required point (kept verbatim in spirit): we do NOT cancel subscriptions.
 */

export const faq = {
  eyebrow: "FAQ",
  title: "Frequently Asked Questions",
  intro:
    "Short, honest answers. If your question is not here, send us an email — we reply personally.",
  items: [
    {
      question: "Do I send documents with my request?",
      answer:
        "No. The request form only collects company details, a rough document count, and your preferred package — no uploads. Documents are shared only after you approve the quotation and we confirm the file-transfer method and provider with you in writing.",
    },
    {
      question: "How do I share my contracts securely?",
      answer:
        "After you approve the quotation, we agree the file-transfer method with you and provide instructions before you send anything. Do not email sensitive contracts or invoices or upload them through an unverified link. We will identify the file-sharing provider and access arrangements before you share documents.",
    },
    {
      question: "Who can see my files?",
      answer:
        "Only the auditor preparing your review works with your documents. We never ask for account logins or passwords, we do not sell data, and files are deleted according to the retention policy in our Privacy Policy.",
    },
    {
      question: "Do you provide legal advice?",
      answer:
        "No. We organize and summarize what your documents say — dates, costs, notice periods, and overlaps. That is not legal, accounting, tax, or financial advice, and it does not replace a qualified professional.",
    },
    {
      question: "Will you cancel subscriptions on my behalf?",
      answer:
        "No. We identify obligations, dates, and notice deadlines — you decide what to keep, cancel, or renegotiate. You stay in control of every action taken.",
    },
    {
      question: "What if my contracts are unclear or details are missing?",
      answer:
        "We clearly mark anything we could not confirm in your results, so you know exactly what to verify. The audit shows both what we found and what still needs checking — you never have to guess which is which.",
    },
    {
      question: "What happens if I exceed the document limit of my package?",
      answer:
        "We confirm the document count with your quotation, so this is rare. If more documents appear mid-audit, we pause and quote the additional scope — nothing is charged without your approval.",
    },
    {
      question: "Do you work with international clients?",
      answer:
        "Yes, we work with clients worldwide. We currently review contracts written in English. Prices are in USD and all communication is by email.",
      // TODO(owner): confirm language support policy.
    },
    {
      question: "When does the turnaround clock start?",
      answer:
        "The target is 3 business days after all required files are received and confirmed complete — not when the request is submitted. If anything is missing, we tell you exactly what we still need.",
    },
    {
      question: "How do I pay?",
      answer:
        "After you approve the written quotation, we send an invoice and confirm the available payment method before work begins. The agreed deposit and remaining balance are stated in that quotation. All prices are one-time and in USD — no subscriptions.",
      // TODO(owner): confirm accepted payment methods.
    },
    {
      question: "Are there extra fees?",
      answer:
        "Not by default. If a document needs unusual effort, any additional fee is quoted and approved by you before work starts — you approve it first or we skip it.",
    },
    {
      question: "Can I request additional review after delivery?",
      answer:
        "Yes. If you want more documents reviewed later, we quote it as a follow-up audit. Small clarifications about your delivered results are answered by email at no charge.",
    },
  ],
  cta: {
    title: "Still have questions?",
    subtitle:
      "Email us at any time — or start now and mention your questions in the request form.",
    buttonLabel: "Request an Audit",
    href: "/request-audit",
  },
} as const;
