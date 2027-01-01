import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/site/json-ld";
import { faq } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "How documents are shared, who sees your files, when turnaround starts, how payment works, and what we do not do — honest answers about the RenewalAudit audit service.",
  alternates: { canonical: "/faq" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <PageHero eyebrow={faq.eyebrow} title={faq.title} intro={faq.intro} />

      <section aria-label="All questions">
        <div className="mx-auto max-w-3xl px-4 py-14 md:py-20 lg:px-8">
          <Accordion type="single" collapsible className="space-y-3">
            {faq.items.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaBanner
        title={faq.cta.title}
        subtitle={faq.cta.subtitle}
        buttonLabel={faq.cta.buttonLabel}
        href={faq.cta.href}
      />
    </>
  );
}
