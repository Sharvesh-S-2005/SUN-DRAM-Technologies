import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { IndustryDirectory } from "@/components/sections/shared/IndustryDirectory";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";

export const metadata: Metadata = seo({
  title: "FLINT by Industry — Colleges, Manufacturing, Logistics, IT",
  description:
    "See how FLINT is used for colleges, manufacturing, logistics, IT planning and e-commerce, each with a worked example on sample data.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <IndustryDirectory headingLevel="h1" />
      <ClosingCta
        heading="Which report or plan does your team rebuild every week?"
        body="Tell us what records you start with, what rules you follow and what the finished result needs to show. We’ll use that task to shape your FLINT demo."
        ctaLabel="Request a demo"
        ctaHref="/contact"
      />
    </>
  );
}
