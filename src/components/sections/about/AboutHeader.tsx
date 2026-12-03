import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SampleOutput } from "@/components/ui/SampleOutput";
import { FadeIn } from "@/components/motion/FadeIn";
import { SAMPLES } from "@/content/samples";

export function AboutHeader() {
  return (
    <Section className="pb-8 pt-20">
      <Container size="xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <Eyebrow>ABOUT SUN-DRAM</Eyebrow>
            <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              SUN-DRAM Technologies builds FLINT.
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Founded by Sharvesh Senthilkumar in Coimbatore, SUN-DRAM develops software that helps people answer
              questions and make plans using their organisation&apos;s data. FLINT brings that work directly to the
              tutor, planner or operations manager who needs the result.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="min-w-0">
            <SampleOutput sample={SAMPLES.onDuty} />
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
