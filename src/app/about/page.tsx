import type { Metadata } from "next";
import { AboutHeader } from "@/components/sections/about/AboutHeader";
import { HowWeWork } from "@/components/sections/about/HowWeWork";
import { RecognitionAndRegistration } from "@/components/sections/about/RecognitionAndRegistration";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";

export const metadata: Metadata = {
  title: { absolute: "About SUN-DRAM Technologies" },
  description:
    "SUN-DRAM Technologies, founded by Sharvesh Senthilkumar, builds FLINT and FLINT AI DB in Coimbatore: software for operational reporting, allocation and scheduling.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHeader />
      <HowWeWork />
      <RecognitionAndRegistration />
      <ClosingCta
        heading="Which report or plan does your team rebuild every week?"
        body="We are seeking pilot teams to compare FLINT’s results with their own working records."
        ctaLabel="Request a demo"
        ctaHref="/contact"
      />
    </>
  );
}
