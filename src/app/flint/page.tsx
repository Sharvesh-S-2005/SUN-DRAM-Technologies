import type { Metadata } from "next";
import { FlintHeader } from "@/components/sections/flint/FlintHeader";
import { WhatYouCanAsk } from "@/components/sections/flint/WhatYouCanAsk";
import { DataConnections } from "@/components/sections/flint/DataConnections";
import { ChecksAndAccess } from "@/components/sections/flint/ChecksAndAccess";
import { ErpPreview } from "@/components/sections/flint/ErpPreview";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";

export const metadata: Metadata = {
  title: { absolute: "FLINT — Reports and Planning from Your Data" },
  description:
    "Ask FLINT to find, compare, group, assign, schedule or forecast from your organisation's records. Each result explains how the request was understood.",
};

export default function FlintPage() {
  return (
    <>
      <FlintHeader />
      <WhatYouCanAsk />
      <DataConnections />
      <ChecksAndAccess />
      <ErpPreview />
      <ClosingCta
        heading="Have a question you would like FLINT to answer?"
        body="Tell us what result you need and where the records live today."
        ctaLabel="Request a FLINT demo"
        ctaHref="/contact"
      />
    </>
  );
}
