import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/motion/FadeIn";

const ITEMS = [
  {
    title: "Research funding",
    body: "Founder Sharvesh Senthilkumar received Government of Tamil Nadu funding for a quantum research project. The funding is for that research project.",
  },
  {
    title: "Company registration",
    body: "SUN-DRAM Technologies is registered under India's Ministry of Micro, Small and Medium Enterprises.",
  },
  {
    title: "FLINT testing",
    body: "FLINT's reporting and planning have been tested on synthetic data and selected public benchmarks. Customer validation is the next step.",
  },
];

export function ResearchAndTesting() {
  return (
    <Section>
      <Container size="xl">
        <FadeIn className="max-w-3xl">
          <Eyebrow>RESEARCH AND TESTING</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Research and testing.
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {ITEMS.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.1}>
              <Card className="h-full">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-zinc-400">{item.body}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
