/**
 * Privacy Policy and Terms of Service content.
 *
 * TODO(owner): both documents are DRAFTS. They cover the required topics
 * but MUST be reviewed — ideally by a lawyer — before launch. Do not
 * promise protections that are not implemented.
 */

export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export const legalDraftNotice =
  "This document is a draft provided for review. It is not legal advice and has not been reviewed by a lawyer.";

export const privacyPolicy = {
  title: "Privacy Policy",
  lastUpdated: "Draft — pending review",
  sections: [
    {
      heading: "1. Who we are",
      paragraphs: [
        "RenewalAudit (\"we\", \"us\") provides a one-time contract and subscription audit service. This policy explains what personal data we collect, why we collect it, how it is stored and protected, and what you can ask us to do with it.",
        // TODO(owner): add legal entity name, address, and registration details.
      ],
    },
    {
      heading: "2. Data we collect",
      paragraphs: [
        "We collect only what we need to respond to you and deliver the service:",
      ],
      bullets: [
        "Request data you submit through the request form: company name, business email, country, document types, estimated document count, preferred package, and any additional details you choose to include.",
        "Documents you share during an engagement: contracts, subscriptions, and invoices you send us for review.",
        "Email correspondence between you and us while we prepare your quotation and deliver your audit.",
      ],
    },
    {
      heading: "3. Purpose and use",
      paragraphs: [
        "We use your request data to reply to your request and prepare your quotation. We use your documents only to prepare your audit deliverables. We do not sell your data, and we do not use it for marketing without your permission.",
      ],
    },
    {
      heading: "4. Storage and protection",
      paragraphs: [
        "Request data is stored with a managed database provider (Upstash) with a status record so it can be tracked through our process. Your audit documents are shared through a secure upload and are accessed only by the person preparing your audit. We limit access to the people who need it and use established providers for email delivery and hosting. No method of transmission or storage is completely secure — we cannot guarantee absolute security, but we handle your data carefully and purposefully.",
      ],
    },
    {
      heading: "5. Access",
      paragraphs: [
        "Only the auditor preparing your review works with your documents. We never ask for logins or passwords to your accounts or services — the documents you share are all we need. Administrative access to request records is limited to the service owner.",
      ],
    },
    {
      heading: "6. Retention and deletion",
      paragraphs: [
        "We keep request data for up to 12 months after our last contact so we can follow up on your request. Audit documents are deleted within 30 days of delivering your results. You can request deletion of everything we hold about you at any time by email — we will confirm once done.",
        // TODO(owner): confirm the retention periods above.
      ],
    },
    {
      heading: "7. Third parties",
      paragraphs: [
        "We rely on a small number of providers to operate the service. Your data is shared with them only as needed to run it:",
      ],
      bullets: [
        "Vercel — hosts this website.",
        "Resend — sends and receives the emails related to your request and engagement.",
        "Upstash — stores your request record (status, contact details, scope) so nothing is lost if email delivery fails.",
        "A secure file-sharing provider — used for document upload during an engagement.",
        // TODO(owner): confirm the file-transfer provider and name it here.
      ],
    },
    {
      heading: "8. Your choices",
      paragraphs: [
        "You can ask us to access, correct, or delete your personal data at any time by emailing us with your reference number. We respond to such requests within a reasonable period.",
      ],
    },
    {
      heading: "9. Changes to this policy",
      paragraphs: [
        "If we change this policy, we will update this page and the \"last updated\" date.",
      ],
    },
    {
      heading: "10. Contact",
      paragraphs: [
        "Questions about privacy? Email us and we will get back to you.",
        // TODO(owner): add the real contact email and legal entity details.
      ],
    },
  ] satisfies LegalSection[],
};

export const termsOfService = {
  title: "Terms of Service",
  lastUpdated: "Draft — pending review",
  sections: [
    {
      heading: "1. The service and its scope",
      paragraphs: [
        "RenewalAudit provides a one-time document review and organization service. Based on the documents you provide, we prepare deliverables according to the package you choose — such as a contract register, a renewal and cancellation report, a calendar file, and an action list. This is a service, not software: you receive ready-to-use files, and there are no accounts or ongoing subscriptions.",
      ],
    },
    {
      heading: "2. Not legal or financial advice",
      paragraphs: [
        "Our audit organizes and summarizes information from your documents. It is not legal, accounting, tax, or financial advice, and it does not replace advice from a qualified professional. You remain responsible for decisions about your contracts and subscriptions.",
      ],
    },
    {
      heading: "3. Client responsibilities",
      paragraphs: [
        "You confirm that the documents you share are accurate and that you are authorized to share them; that you will verify items we mark as unconfirmed before making decisions; and that you act on deadlines and notices described in the results — we do not act on your behalf.",
      ],
    },
    {
      heading: "4. Our responsibilities",
      paragraphs: [
        "We review the documents within the agreed scope, reference key data points to their sources, clearly mark anything unconfirmed, deliver within the agreed timeline, keep your documents confidential, and delete them according to our retention policy after delivery.",
      ],
    },
    {
      heading: "5. Payment and deposit",
      paragraphs: [
        "After your request, we confirm the scope and send a fixed quotation by email. Work begins after you approve the quotation and pay a 50% deposit; the remaining balance is due on delivery. All prices are one-time and in US dollars. If a document requires unusual effort, any additional fee is quoted and approved by you before work starts.",
        // TODO(owner): confirm payment methods, invoicing details, deposit
        // and balance terms, and refund conditions.
      ],
    },
    {
      heading: "6. Delivery and revisions",
      paragraphs: [
        "Your target turnaround is 3 business days after we receive all required files, depending on volume and complexity. If delays occur, we inform you by email. Corrections to your delivered results (mistakes on our side) are fixed free of charge. Additional review of new documents is quoted separately as a follow-up audit.",
        // TODO(owner): confirm the revision policy wording.
      ],
    },
    {
      heading: "7. File handling and confidentiality",
      paragraphs: [
        "Documents are shared through a secure upload after quotation approval — never as open email attachments. Access is limited to the auditor preparing your review, and both parties keep the content of shared documents and the results confidential, except where disclosure is required by law.",
      ],
    },
    {
      heading: "8. What we do not do",
      paragraphs: [
        "To keep expectations clear:",
      ],
      bullets: [
        "We do not cancel subscriptions or contact vendors on your behalf.",
        "We do not negotiate contracts on your behalf.",
        "We do not provide legal representation or advice.",
      ],
    },
    {
      heading: "9. Intellectual property",
      paragraphs: [
        "The deliverables are prepared for your internal use. You may use and share them within your organization. We retain the right to reuse general, non-confidential learnings (never your data) to improve our service.",
      ],
    },
    {
      heading: "10. Limitation of liability",
      paragraphs: [
        "Our results are based solely on the documents you provide. We are not liable for decisions made based on the audit, for outcomes of renewals or cancellations, or for indirect or consequential damages. Our total liability is limited to the amount you paid for the audit.",
        // TODO(owner): have liability limits reviewed before launch.
      ],
    },
    {
      heading: "11. Changes and contact",
      paragraphs: [
        "We may update these terms; the current version is always available on this page. Questions? Email us and we will get back to you.",
        // TODO(owner): governing law and jurisdiction need a decision.
      ],
    },
  ] satisfies LegalSection[],
};
