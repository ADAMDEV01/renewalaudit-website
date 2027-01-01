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
      question: "What documents do I need to provide?",
      answer:
        "Signed contracts, order forms, subscription confirmations, and recent invoices for the services you want reviewed. PDF, DOCX, XLSX, CSV, PNG, and JPG files all work. After your request, we send you a simple checklist so you know exactly what to collect.",
    },
    {
      question: "Do you need access to my accounts?",
      answer:
        "No. We never ask for logins or account access. We work only from the documents you share with us through a secure upload.",
    },
    {
      question: "Will you cancel subscriptions on my behalf?",
      answer:
        "No. We identify obligations, dates, and notice deadlines — you decide what to keep, cancel, or renegotiate. You stay in control of every action taken.",
    },
    {
      question: "How long does an audit take?",
      answer:
        "Our target is 3 business days after we receive all required files. Larger or more complex document sets can take longer — we confirm the exact timeline with your quotation.",
    },
    {
      question: "Are my documents kept confidential?",
      answer:
        "Yes. Your documents are used only to prepare your audit, shared only with the person preparing it, and deleted according to the retention policy in our Privacy Policy.",
      // TODO(owner): decide whether you offer signed NDAs and add a line here.
    },
    {
      question: "Can you review international contracts?",
      answer:
        "Yes, we work with clients worldwide. We currently review contracts written in English.",
      // TODO(owner): confirm language support policy.
    },
    {
      question: "What happens if some contract details are missing?",
      answer:
        "We clearly mark anything we could not confirm in your results, so you know exactly what to verify. The audit shows both what we found and what still needs checking.",
    },
    {
      question: "Can I request a custom audit?",
      answer:
        "Yes. If you have more than 50 documents, unusual contract types, or specific questions, mention it in the request form and we will send you a custom quotation.",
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
