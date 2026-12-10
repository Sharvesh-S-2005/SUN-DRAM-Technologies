import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/motion/FadeIn";
import { JsonLd } from "@/components/ui/JsonLd";
import { FAQ, STEPS } from "@/content/faq";

/** How a request becomes a report, in three steps, and the questions people ask before a demo. */
export function HowAndFaq() {
  const facts = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
  return (
    <>
      <Section>
        <Container size="xl">
          <FadeIn className="max-w-3xl">
            <Eyebrow>HOW FLINT WORKS</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              From work orders and records to a schedule or report, in three steps
            </h2>
          </FadeIn>
          <ol className="mt-12 grid gap-6 lg:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="min-w-0">
                <Card className="h-full">
                  <p className="text-sm text-gold">Step {index + 1}</p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white">{step.title}</h3>
                  <p className="mt-4 text-base leading-7 text-zinc-400">{step.body}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container size="xl">
          <FadeIn className="max-w-3xl">
            <Eyebrow>QUESTIONS</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              What people ask about FLINT and FLINT AI DB
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {FAQ.map((item) => (
              <Card key={item.q} className="h-full">
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">{item.q}</h3>
                <p className="mt-4 text-base leading-7 text-zinc-400">{item.a}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
      <JsonLd data={facts} />
    </>
  );
}
