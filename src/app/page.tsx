import { Hero } from "@/components/sections/home/Hero";
import { ManufacturingDemo } from "@/components/sections/home/ManufacturingDemo";
import { AiDbIntro } from "@/components/sections/home/AiDbIntro";
import { IndustryDirectory } from "@/components/sections/shared/IndustryDirectory";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";
import { OrganizationJsonLd } from "@/components/sections/home/OrganizationJsonLd";

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <ManufacturingDemo />
      <AiDbIntro />
      <IndustryDirectory />
      <ClosingCta
        heading="Which report or plan does your team rebuild every week?"
        body="Tell us what records you start with, what rules you follow and what the finished result needs to show. We’ll use that task to shape your FLINT demo."
        ctaLabel="Request a demo"
        ctaHref="/contact"
      />
    </>
  );
}
