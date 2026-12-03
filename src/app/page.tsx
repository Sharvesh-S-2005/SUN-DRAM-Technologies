import { Hero } from "@/components/sections/home/Hero";
import { Problem } from "@/components/sections/home/Problem";
import { Approach } from "@/components/sections/home/Approach";
import { Examples } from "@/components/sections/home/Examples";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";
import { OrganizationJsonLd } from "@/components/sections/home/OrganizationJsonLd";

export default function Home() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <Problem />
      <Approach />
      <Examples />
      <ClosingCta
        heading="What takes your team an afternoon to prepare?"
        body="Bring one recurring question, spreadsheet report or planning task. We’ll use it to shape a FLINT demo for your team."
        ctaLabel="Request a demo"
        ctaHref="/contact"
      />
    </>
  );
}
