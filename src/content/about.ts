/**
 * About page content.
 * Deliberately no invented history, team, clients, or certifications.
 * TODO(owner): add the real company story once you are ready to publish it.
 */

export const about = {
  eyebrow: "About",
  title: "Why Send Your Documents to This Service?",
  intro:
    "That is the right question — and the one this page answers directly. RenewalAudit is an independent contract and subscription audit service. You buy a one-time review; you own the organized results.",
  // TODO(owner): add the real company story — who runs RenewalAudit, legal
  // entity, where it is based, and why you started it.
  sections: [
    {
      heading: "Why this service exists",
      paragraphs: [
        "Most businesses with 5–50 people run on a stack of SaaS subscriptions and vendor contracts that grew one signed PDF at a time. Nobody chose for it to be disorganized — it just accreted. The result is a common pattern: renewals happen automatically, notice periods pass unseen, and no single person or file can answer “what are we committed to, and until when?”",
        "Existing answers tend to be software: another subscription to manage your subscriptions, with logins, seats, and its own renewal date. For many teams, the problem is not missing software — it is an unreviewed pile of documents. That is the gap this service fills: one careful, human review that turns the pile into organized, source-referenced files you own.",
      ],
    },
    {
      heading: "The problem we solve",
      paragraphs: [
        "We give you a single, trustworthy answer to three questions: What are we paying for? When does it renew? By when must we act to cancel or renegotiate? Everything we deliver — the register, the report, the calendar — exists to make those three answers obvious and actionable.",
      ],
    },
    {
      heading: "Our method",
      paragraphs: [
        "Every audit follows the same five stages:",
      ],
      method: [
        "Collect — we agree the scope, provide a document checklist and confirm a file-transfer method with you in writing before you share documents.",
        "Extract — every contract is read for terms, costs, renewal dates, and cancellation notice periods.",
        "Verify — each key data point is checked against its source document and referenced to it.",
        "Flag — potential overlaps, short notice windows, and unconfirmed data are clearly marked.",
        "Deliver — you receive files you already know how to use: PDF, Excel, and calendar formats.",
      ],
    },
    {
      heading: "Accuracy and review standards",
      paragraphs: [
        "Our standard is simple: you should be able to check every claim we make. Every key data point in your deliverables cites the contract or invoice it came from. Anything ambiguous or unverifiable is explicitly marked as unconfirmed rather than guessed — you always know what we found versus what needs your verification. If a document is unclear, we say so in the results instead of smoothing it over.",
      ],
    },
    {
      heading: "Confidentiality",
      paragraphs: [
        "Your documents are used only to prepare your audit. Before you share files, we confirm the transfer method and provider in writing; do not use an unverified link or send sensitive files before receiving those instructions. We never ask for logins to your accounts — the documents are enough.",
      ],
    },
    {
      heading: "What we do not do",
      paragraphs: [
        "Being clear about limits is part of being trustworthy:",
      ],
      limitations: [
        "We do not provide legal or financial advice.",
        "We do not cancel subscriptions or contact vendors on your behalf.",
        "We do not negotiate contracts.",
        "We are not software — there is nothing to log into after delivery.",
      ],
    },
    {
      heading: "Our mission",
      paragraphs: [
        "Recurring commitments should be as visible as any other business cost — and reviewing them should not require buying another subscription. We want every client to end the audit with the same thing: a clear, source-referenced picture of what they pay for, what renews when, and what to do next. You pay once, you get the full picture, and you decide what happens after that.",
      ],
    },
  ],
  cta: {
    title: "Want a clearer picture of your commitments?",
    subtitle:
      "Tell us about your business and the documents you want reviewed — we will take it from there.",
    buttonLabel: "Request an Audit",
    href: "/request-audit",
  },
} as const;
