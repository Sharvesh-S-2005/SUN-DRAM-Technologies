import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { AboutHeader } from "@/components/sections/about/AboutHeader";
import { HowWeWork } from "@/components/sections/about/HowWeWork";
import { RecognitionAndRegistration } from "@/components/sections/about/RecognitionAndRegistration";
import { Answers } from "@/components/sections/shared/Answers";
import { COMPANY_ANSWERS } from "@/content/answers";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";

export const metadata: Metadata = seo({
  title: "About SUN-DRAM Technologies — The Company Behind FLINT",
  description:
    "SUN-DRAM Technologies, founded by Sharvesh Senthilkumar in Coimbatore, builds FLINT and FLINT AI DB for operational reporting, allocation and scheduling.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutHeader />
      <HowWeWork />
      <RecognitionAndRegistration />
      <Answers heading="What people ask about SUN-DRAM Technologies" items={COMPANY_ANSWERS} />
      <ClosingCta
        heading="Which report or plan does your team rebuild every week?"
        body="We are seeking pilot teams to compare FLINT’s results with their own working records."
        ctaLabel="Request a demo"
        ctaHref="/contact"
      />
    </>
  );
}
