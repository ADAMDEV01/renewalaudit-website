/**
 * Privacy Policy and Terms of Service content.
 *
 * TODO(owner): both documents are DRAFTS. They cover the required topics
 * (data handling, confidentiality, retention & deletion, payment & deposit,
 * "not legal or financial advice") but MUST be reviewed — ideally by a
 * lawyer — before launch.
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
        "RenewalAudit (\"we\", \"us\") provides a one-time contract and subscription audit service. This policy explains what personal data we collect, why we collect it, and what we do with it.",
        // TODO(owner): add legal entity name, address, and registration details.
      ],
    },
    {
      heading: "2. What data we collect",
      paragraphs: [
        "We collect only the data needed to respond to you and deliver the service:",
      ],
      bullets: [
        "Request data you submit through the request form: company name, business email, country, estimated document count, preferred package, review scope, and any additional details you choose to include.",
        "Documents you share during an engagement: contracts, subscriptions, and invoices you send us for review.",
        "Email correspondence between you and us while we prepare your quotation and deliver your audit.",
      ],
    },
    {
      heading: "3. How we use your data",
      paragraphs: [
        "We use your request data to reply to your request and prepare your quotation. We use your documents only to prepare your audit deliverables. We do not sell your data, and we do not use it for marketing without your permission.",
      ],
    },
    {
      heading: "4. Confidentiality",
      paragraphs: [
        "Your documents are used solely to prepare your audit. Access is limited to the person preparing your audit. We treat all client documents as confidential business information.",
      ],
    },
    {
      heading: "5. Service providers",
      paragraphs: [
        "We rely on a small number of reputable providers to operate the service:",
      ],
      bullets: [
        "Resend — used to send and receive the emails related to your request and engagement.",
        "Vercel — used to host this website.",
        // TODO(owner): confirm the file-transfer provider used for document
        // collection (e.g. a secure upload service) and list it here.
      ],
    },
    {
      heading: "6. Retention and deletion",
      paragraphs: [
        "We keep request data for up to 12 months after our last contact, so we can follow up on your request. We delete audit documents within 30 days of delivering your results, unless you ask us to delete them sooner. You can request deletion of everything we hold about you at any time by email.",
        // TODO(owner): confirm the retention periods above.
      ],
    },
    {
      heading: "7. Your choices",
      paragraphs: [
        "You can ask us to access, correct, or delete your personal data at any time by emailing us. We respond to such requests within a reasonable period.",
      ],
    },
    {
      heading: "8. Security",
      paragraphs: [
        "We limit access to your data to the people who need it, and we use established providers for email delivery and hosting. No method of transmission or storage is completely secure, so we cannot guarantee absolute security — but we handle your documents carefully and purposefully.",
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
      heading: "1. The service",
      paragraphs: [
        "RenewalAudit provides a one-time document review and organization service. Based on the documents you provide, we prepare deliverables (such as a contract register, renewal report, and calendar) according to the package you choose. This is a service, not software: you receive ready-to-use files, and there are no accounts or ongoing subscriptions.",
      ],
    },
    {
      heading: "2. Not legal or financial advice",
      paragraphs: [
        "Our audit organizes and summarizes information from your documents. It is not legal, accounting, tax, or financial advice, and it does not replace advice from a qualified professional. You remain responsible for decisions about your contracts and subscriptions.",
      ],
    },
    {
      heading: "3. What we do not do",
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
      heading: "4. Scope and documents",
      paragraphs: [
        "Each package covers a defined number of documents; contracts and invoices both count toward the limit, and one file counts as one document. Accepted file formats are PDF, DOCX, XLSX, CSV, PNG, and JPG. If a document requires unusual effort, any additional fee is quoted and approved by you before work starts.",
        // TODO(owner): confirm document counting and complexity-fee rules.
      ],
    },
    {
      heading: "5. Quotations, payment, and deposit",
      paragraphs: [
        "After your request, we confirm the scope and send a fixed quotation by email. Work begins after you approve the quotation and pay a 50% deposit; the remaining balance is due after delivery. All prices are in US dollars.",
        // TODO(owner): confirm payment methods, invoicing details, deposit
        // and balance terms, and refund conditions.
      ],
    },
    {
      heading: "6. Turnaround",
      paragraphs: [
        "Our target turnaround is 3 business days after we receive all required files, depending on volume and complexity. This is a target, not a guaranteed deadline; if delays occur, we will inform you by email.",
      ],
    },
    {
      heading: "7. Client responsibilities",
      paragraphs: [
        "You confirm that the documents you share are accurate, that you are authorized to share them, and that you will verify items we mark as unconfirmed before making decisions.",
      ],
    },
    {
      heading: "8. Confidentiality",
      paragraphs: [
        "Both parties keep the content of shared documents and the results of the audit confidential, except where disclosure is required by law.",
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
