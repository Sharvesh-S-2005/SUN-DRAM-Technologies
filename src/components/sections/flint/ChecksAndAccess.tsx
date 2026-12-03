import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SampleOutput } from "@/components/ui/SampleOutput";
import { FadeIn } from "@/components/motion/FadeIn";
import { SAMPLES } from "@/content/samples";

export function ChecksAndAccess() {
  return (
    <Section id="checks" className="scroll-mt-24">
      <Container size="xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <Eyebrow>HOW CHECKS WORK</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              See how FLINT reached its result.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              The language model interprets the question using table names, column names and selected status values.
              Code performs the calculation. For a seating plan, load, assignment, route or schedule, separate code
              checks the result against its constraints. FLINT withholds a plan that fails those checks. Connected
              sources are read-only.
            </p>
            <p className="mt-4 text-lg leading-8 text-zinc-400">
              The sentence that begins &ldquo;Read as&rdquo; is FLINT&apos;s interpretation of the instruction. Read it
              first: if it is not what you meant, the table below it answers a different question.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="min-w-0">
            <SampleOutput sample={SAMPLES.labGroups} />
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
