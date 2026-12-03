import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { ExamplePicker } from "@/components/sections/shared/ExamplePicker";
import { SAMPLES } from "@/content/samples";

export function Examples() {
  return (
    <Section>
      <Container size="xl">
        <FadeIn className="max-w-2xl">
          <Eyebrow>EXAMPLES</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            What would you ask FLINT?
          </h2>
        </FadeIn>

        <FadeIn className="mt-10 min-w-0 max-w-4xl">
          <ExamplePicker samples={[SAMPLES.hackathons, SAMPLES.schedule, SAMPLES.vanLoads]} groupLabel="Choose an example" />
        </FadeIn>

        <div className="mt-10 flex justify-start">
          <Button href="/flint" variant="secondary">
            Explore FLINT
          </Button>
        </div>
      </Container>
    </Section>
  );
}
