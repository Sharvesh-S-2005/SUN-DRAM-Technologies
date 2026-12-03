import type { Metadata } from "next";
import { AboutHeader } from "@/components/sections/about/AboutHeader";
import { HowWeWork } from "@/components/sections/about/HowWeWork";
import { ResearchAndTesting } from "@/components/sections/about/ResearchAndTesting";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";

export const metadata: Metadata = {
  title: { absolute: "About SUN-DRAM Technologies" },
  description:
    "SUN-DRAM Technologies, founded by Sharvesh Senthilkumar in Coimbatore, builds FLINT: software for reporting and planning with your organisation's data.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeader />
      <HowWeWork />
      <ResearchAndTesting />
      <ClosingCta
        heading="What takes your team an afternoon to prepare?"
        body="Bring one recurring question, spreadsheet report or planning task. We’ll use it to shape a FLINT demo for your team."
        ctaLabel="Request a demo"
        ctaHref="/contact"
      />
    </>
  );
}
