import { Hero } from "@/components/sections/home/Hero";
import { ManufacturingDemo } from "@/components/sections/home/ManufacturingDemo";
import { AiDbIntro } from "@/components/sections/home/AiDbIntro";
import { HowAndFaq } from "@/components/sections/home/HowAndFaq";
import { IndustryDirectory } from "@/components/sections/shared/IndustryDirectory";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";
import type { Metadata } from "next";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "SUN-DRAM Technologies — Creators of FLINT and FLINT AI DB",
  description:
    "SUN-DRAM Technologies builds FLINT and FLINT AI DB: turn work orders and other records into machine schedules, assignments and reports you can check.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <ManufacturingDemo />
      <AiDbIntro />
      <IndustryDirectory />
      <HowAndFaq />
      <ClosingCta
        heading="Which report or plan does your team rebuild every week?"
        body="Tell us what records you start with, what rules you follow and what the finished result needs to show. We’ll use that task to shape your FLINT demo."
        ctaLabel="Request a demo"
        ctaHref="/contact"
      />
    </>
  );
}
