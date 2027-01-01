import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq } from "@/content/faq";

export function FaqPreview() {
  const previewItems = faq.items.slice(0, 4);

  return (
    <section aria-labelledby="faq-preview-heading" className="bg-mist/40">
      <div className="mx-auto max-w-3xl px-4 py-16 md:py-24 lg:px-8">
        <SectionHeading
          headingId="faq-preview-heading"
          eyebrow={faq.eyebrow}
          title={faq.title}
          subtitle={faq.intro}
        />

        <Accordion type="single" collapsible className="space-y-3">
          {previewItems.map((item, index) => (
            <AccordionItem key={item.question} value={`item-${index}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <p className="mt-8 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-dark hover:underline"
          >
            View all questions
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
