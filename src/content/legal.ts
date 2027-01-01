/**
 * Public-facing privacy and service terms.
 * Operational details are deliberately limited to processes currently in use.
 * Have local counsel review these terms and add the operator's legal identity
 * and address before accepting paid engagements where required.
 */
export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export const legalDraftNotice =
  "RenewalAudit provides commercial document reviews, not legal advice. These terms explain the current service workflow; they do not replace advice from a qualified lawyer.";

export const privacyPolicy = {
  title: "Privacy Policy",
  lastUpdated: "1 January 2027",
  sections: [
    {
      heading: "1. Who operates this service",
      paragraphs: [
        "RenewalAudit is the trading name used for an independent contract and subscription review service. For privacy questions or requests, contact admjmhh40@gmail.com. The operator's legal name and business address will be provided in the written quotation or invoice before a paid engagement is accepted.",
      ],
    },
    {
      heading: "2. Information we collect",
      paragraphs: ["Depending on how you contact us, we may collect:"],
      bullets: [
        "Request form information: company name, business email, country, service requested, review scope, estimated document count, selected package and any details you choose to provide.",
        "Engagement information: contracts, subscription terms, invoices and other documents you voluntarily share after the scope and transfer method have been agreed.",
        "Correspondence, quotations, invoices, payment confirmations and the reports we prepare.",
        "Basic technical and security information processed by the website host and rate-limiting service, such as request metadata and IP address, to operate and protect the form.",
      ],
    },
    {
      heading: "3. How we use information",
      paragraphs: [
        "We use the information to respond to enquiries, assess scope, prepare quotations, perform the requested review, deliver results, manage payment and support follow-up questions. We do not sell personal information or use submitted contract contents for advertising. We only send marketing messages if you separately ask to receive them.",
      ],
    },
    {
      heading: "4. Website requests and service providers",
      paragraphs: [
        "The website is hosted by Vercel. Request records are stored in Upstash Redis and are configured to expire 12 months after submission. Resend is used to send request confirmations and service emails. These providers process information as needed to provide their services and under their own privacy and retention terms.",
        "The website request form does not accept contract uploads. Before documents are shared, we will agree a file-transfer method with you and identify the provider and relevant access arrangements. Do not send confidential documents through an unverified link or ordinary email attachment. If a transfer provider has not been identified in writing, do not upload documents yet.",
      ],
    },
    {
      heading: "5. Document confidentiality and security",
      paragraphs: [
        "Documents are used only to prepare the agreed deliverables and are shared only with the people and providers needed to complete the engagement. We do not need, and will never ask you to provide, passwords or login credentials for your vendor accounts. No online transmission or storage method is risk-free; we cannot promise absolute security.",
        "The document transfer method and document deletion schedule will be confirmed in writing before you share files. Our service target is to delete working copies within 30 days after delivery, subject to any legal, accounting or dispute-related retention requirement that applies.",
      ],
    },
    {
      heading: "6. Retention",
      paragraphs: [
        "Website request records are configured for automatic deletion after 12 months. Email correspondence and invoices may remain in the relevant mail or accounting systems for as long as needed to manage the engagement and meet applicable legal obligations. Working copies of review documents are targeted for deletion within 30 days after delivery, as described above. You may ask us to delete information earlier; we will explain any information we must retain.",
      ],
    },
    {
      heading: "7. Your choices and rights",
      paragraphs: [
        "You may ask us to access, correct or delete personal information associated with your request, subject to applicable law and legitimate record-keeping requirements. Email admjmhh40@gmail.com and include your request reference if you have one. We may need to verify that you are authorized to make the request.",
      ],
    },
    {
      heading: "8. International processing",
      paragraphs: [
        "The service is intended for business clients in multiple countries. Website, email and storage providers may process information in countries other than yours. By submitting a request, you understand that the named service providers may process the information as described in their own terms. We will identify the document-transfer provider before you share contract files.",
      ],
    },
    {
      heading: "9. Changes and contact",
      paragraphs: [
        "We may update this policy as the service or its providers change. The latest version and update date will appear on this page. Privacy questions and requests: admjmhh40@gmail.com.",
      ],
    },
  ] satisfies LegalSection[],
};

export const termsOfService = {
  title: "Terms of Service",
  lastUpdated: "1 January 2027",
  sections: [
    {
      heading: "1. The service",
      paragraphs: [
        "RenewalAudit provides one-time commercial reviews of contracts, subscriptions and renewal arrangements. Depending on the written scope, deliverables may include a contract register, renewal and cancellation dates, price-change checks, source-referenced findings, a calendar file, an action list and suggested supplier correspondence.",
        "Before You Sign is a separate pre-signature commercial review priced at $49 for one standard contract, subject to confirmation that the document is within the service's scope. We will quote separately before starting if the document is unusually long, complex, non-English or otherwise outside the stated scope.",
      ],
    },
    {
      heading: "2. No legal, accounting or financial advice",
      paragraphs: [
        "The service summarizes and organizes commercial information visible in the documents you provide. It is not legal advice, a legal opinion, accounting, tax, investment or financial advice, legal representation, or a guarantee that a contract is enforceable or that a supplier will accept a requested change. We do not replace a qualified lawyer. Have a lawyer review legally complex clauses or material commitments before signing.",
      ],
    },
    {
      heading: "3. Scope and client responsibilities",
      paragraphs: [
        "The written quotation or service confirmation defines the documents, deliverables, price and timeline. You are responsible for providing complete and legible documents, confirming that you are authorized to share them, and checking important dates and decisions against the original agreement. We will identify unclear or missing information rather than assume it.",
        "Do not send passwords, account credentials, payment-card details or information you are not authorized to disclose. Do not upload documents until we have confirmed the transfer method and instructions in writing.",
      ],
    },
    {
      heading: "4. Price, quotation and payment",
      paragraphs: [
        "Submitting a request is free and does not create an obligation to purchase. We confirm scope and price in writing before paid work begins. Renewal Audit package prices are one-time USD prices shown on the pricing page. Before You Sign is $49 per standard contract, subject to scope confirmation.",
        "For Renewal Audit engagements, the usual payment schedule is a 50% deposit after written quotation approval and the remaining balance on delivery, unless the quotation states otherwise. Before You Sign payment timing and any required payment method will be stated in the written confirmation. Payment instructions are provided by invoice or direct written communication; the website does not currently take online payments. No work starts until the scope and payment terms are accepted.",
        "If additional work is needed, we pause and obtain your written approval of any additional fee before proceeding. Cancellation, refund treatment and any applicable transaction charges will be stated in the quotation before payment. Nothing in these terms removes mandatory consumer or business rights that apply under relevant law.",
      ],
    },
    {
      heading: "5. Timing, delivery and corrections",
      paragraphs: [
        "The usual target for a Renewal Audit is three business days after all required documents have been received and confirmed complete. Actual timing depends on volume and complexity and will be confirmed in the quotation. Before You Sign timing is confirmed when the scope is accepted.",
        "If a delivered report contains a factual transcription or calculation error attributable to us, tell us by email and we will correct it without an additional review fee. New documents, changed scope or new analysis are quoted separately.",
      ],
    },
    {
      heading: "6. Confidentiality and document handling",
      paragraphs: [
        "We use documents only for the agreed engagement and limit access to those who need them to prepare and deliver the work. The transfer provider, method and deletion schedule will be identified in writing before files are shared. Our target is to delete working copies within 30 days after delivery, except where applicable law or a genuine dispute requires retention.",
      ],
    },
    {
      heading: "7. What we do not do",
      bullets: [
        "We do not sign, cancel, amend or terminate contracts for you.",
        "We do not contact suppliers or negotiate on your behalf.",
        "We do not guarantee savings, supplier concessions, renewal outcomes or that every risk can be identified from the documents supplied.",
        "We do not provide legal representation or professional legal opinions.",
      ],
      paragraphs: ["You remain responsible for deciding what to sign, renew, cancel, challenge or negotiate."],
    },
    {
      heading: "8. Deliverables and intellectual property",
      paragraphs: [
        "Once the agreed fees have been paid, you may use the reports and working files delivered to you for your organization's internal business purposes. You may share them with your professional advisers. We retain ownership of our underlying templates, methods and general know-how. We will not publish your confidential documents or identifiable findings as marketing material without your permission.",
      ],
    },
    {
      heading: "9. Liability and decisions",
      paragraphs: [
        "Our review is based on the documents and information supplied and is intended as a practical aid, not a substitute for your own verification or professional advice. To the extent permitted by applicable law, we are not responsible for supplier decisions, missed actions taken after delivery, incomplete or inaccurate source documents, or indirect and consequential losses. Any liability limit will be stated in the written quotation and will not exclude liability that cannot legally be excluded.",
      ],
    },
    {
      heading: "10. Changes and contact",
      paragraphs: [
        "The version published on this page applies to new requests unless a written service agreement says otherwise. Any engagement-specific terms in an accepted quotation take precedence for that engagement where they conflict with these general terms. Questions: admjmhh40@gmail.com.",
      ],
    },
  ] satisfies LegalSection[],
};
