import { Hero } from "@/components/home/hero";
import { BeforeYouSignPreview } from "@/components/home/before-you-sign-preview";
import { FreeChecklistPreview } from "@/components/home/free-checklist-preview";
import { Problem } from "@/components/home/problem";
import { Risk } from "@/components/home/risk";
import { Services } from "@/components/home/services";
import { DeliverablesPreview } from "@/components/home/deliverables-preview";
import { WhyUs } from "@/components/home/why-us";
import { Security } from "@/components/home/security";
import { Process } from "@/components/home/process";
import { SamplePreview } from "@/components/home/sample-preview";
import { PricingPreview } from "@/components/home/pricing-preview";
import { FaqPreview } from "@/components/home/faq-preview";
import { FinalCta } from "@/components/home/final-cta";
import { JsonLd } from "@/components/site/json-ld";
import { packages } from "@/content/pricing";
import { site } from "@/content/site";
import { getSiteUrl } from "@/lib/site";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: `${site.name} — Contract & Subscription Audit`,
  description: site.description,
  serviceType: "Contract & subscription audit service",
  provider: {
    "@type": "ProfessionalService",
    name: site.name,
    url: getSiteUrl(),
    email: site.contactEmail,
  },
  areaServed: "Worldwide",
  offers: [
    { "@type": "Offer", name: "Before You Sign — pre-signature contract review", price: 49, priceCurrency: "USD", description: "One-page commercial review per contract, before signing or renewal." },
    ...packages.filter((pkg) => pkg.price !== null).map((pkg) => ({
      "@type": "Offer",
      name: `${pkg.name} audit package (${pkg.documentLimit})`,
      price: pkg.price,
      priceCurrency: "USD",
      description: pkg.tagline,
    })),
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <Hero />
      <BeforeYouSignPreview />
      <FreeChecklistPreview />
      <Problem />
      <Risk />
      <Services />
      <DeliverablesPreview />
      <WhyUs />
      <Security />
      <Process />
      <SamplePreview />
      <PricingPreview />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
