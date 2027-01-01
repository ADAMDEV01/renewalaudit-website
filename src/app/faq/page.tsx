import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { CtaBanner } from "@/components/site/cta-banner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "What documents you need, confidentiality, turnaround time, international contracts, and more — honest answers about the RenewalAudit contract and subscription review service.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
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
