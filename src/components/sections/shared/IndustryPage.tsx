import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";
import { contactHref } from "@/content/plans";
import { Answers } from "@/components/sections/shared/Answers";
import { INDUSTRY_ANSWERS } from "@/content/answers";

type IndustryPageProps = {
  industry: string;
  heading: string;
  situation: string;
  /** "Ask FLINT" where the example has been run; "Example instruction" where it is still a proposal. */
  instructionLabel?: string;
  instruction: string;
  resultLabel?: string;
  result: string;
  /** The worked output for this industry. */
  children: ReactNode;
  ctaLabel?: string;
};

/** The shared shape of an industry page: the situation, the instruction, the result, then the worked output. */
export function IndustryPage({
  industry,
  heading,
  situation,
  instructionLabel = "Ask FLINT",
  instruction,
  resultLabel = "The result",
  result,
  children,
  ctaLabel = "Request a demo",
}: IndustryPageProps) {
  const questions = INDUSTRY_ANSWERS[industry] ?? [];

  return (
    <>
      <Section className="pb-10 pt-20">
        <Container size="xl">
          <FadeIn className="max-w-4xl">
            <Eyebrow>FLINT FOR {industry.toUpperCase()}</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">{heading}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">{situation}</p>
          </FadeIn>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <FadeIn>
              <p className="text-sm text-zinc-500">{instructionLabel}</p>
              <p className="mt-2 text-lg leading-7 text-cyan-100">&ldquo;{instruction}&rdquo;</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-sm text-zinc-500">{resultLabel}</p>
              <p className="mt-2 text-lg leading-7 text-zinc-300">{result}</p>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section className="pt-6">
        <Container size="xl">{children}</Container>
      </Section>

      {questions.length > 0 && <Answers heading={`What people ask about FLINT for ${industry === "IT planning" ? industry : industry.toLowerCase()}`} items={questions} />}

      <ClosingCta
        heading="Which report or plan does your team rebuild every week?"
        body="Tell us what records you start with, what rules you follow and what the finished result needs to show."
        ctaLabel={ctaLabel}
        ctaHref={contactHref({ interest: "A FLINT demo", industry, topic: instruction })}
      />
    </>
  );
}
