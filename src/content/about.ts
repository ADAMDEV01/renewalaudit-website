/**
 * About page content.
 * Deliberately no invented history, team, or client claims.
 */

export const about = {
  eyebrow: "About",
  title: "Clarity for Recurring Commitments",
  intro:
    "RenewalAudit is an independent contract and subscription audit service for companies that manage many recurring commitments but have no single place to track them. We provide a one-time review-and-organization service — you buy the audit, you own the results.",
  sections: [
    {
      heading: "Who this is for",
      paragraphs: [
        "We work with businesses that run on subscriptions and vendor contracts: marketing agencies, software development agencies, consulting firms, and professional services companies. The ideal starting point is a team of 5–50 people with several SaaS subscriptions and vendor contracts — big enough for costs to add up, small enough that a clear one-time review covers it.",
      ],
    },
    {
      heading: "How we work",
      paragraphs: [
        "Everything happens by email. You send a request, we agree on scope and send a quotation, you share your documents securely, and we return organized, source-referenced results. There are no accounts to create and no software to install.",
        "We read your documents carefully and turn them into files you can actually use: a consolidated register, a renewal and cancellation deadline report, a calendar of upcoming deadlines, and a prioritized action list. Every key data point references the contract or invoice it came from, and anything we could not confirm is clearly marked.",
      ],
    },
    {
      heading: "What we believe",
      paragraphs: [
        "Recurring costs deserve the same attention as one-time purchases. Auto-renew clauses and missed notice periods quietly cost businesses money every year — and the fix is usually not more software, but a clear, organized view of what you have actually signed.",
        "That is why our deliverables are deliberately practical: ready-to-use files, not dashboards to maintain. You pay once, you get the full picture, and you decide what happens next.",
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
  ],
  // TODO(owner): add real background (who runs RenewalAudit, legal entity,
  // where it is based) once you are ready to publish it.
  cta: {
    title: "Want a clearer picture of your commitments?",
    subtitle:
      "Tell us about your business and the documents you want reviewed — we will take it from there.",
    buttonLabel: "Request an Audit",
    href: "/request-audit",
  },
} as const;
