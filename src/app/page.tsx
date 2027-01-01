import { Hero } from "@/components/home/hero";
import { Problem } from "@/components/home/problem";
import { Services } from "@/components/home/services";
import { Deliverables } from "@/components/home/deliverables";
import { Process } from "@/components/home/process";
import { SamplePreview } from "@/components/home/sample-preview";
import { PricingPreview } from "@/components/home/pricing-preview";
import { FaqPreview } from "@/components/home/faq-preview";
import { FinalCta } from "@/components/home/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Services />
      <Deliverables />
      <Process />
      <SamplePreview />
      <PricingPreview />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
