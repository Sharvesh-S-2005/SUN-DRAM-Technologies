import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqFacts, type Answer } from "@/content/answers";

/**
 * Questions with short, direct answers, written out on the page (not folded away) so that a person, a search engine
 * and an AI assistant all read the same words. The same questions are given as FAQ facts.
 */
export function Answers({ heading, items, id = "answers" }: { heading: string; items: Answer[]; id?: string }) {
  return (
    <Section id={id} className="scroll-mt-24">
      <Container size="xl">
        <FadeIn className="max-w-3xl">
          <Eyebrow>QUESTIONS AND ANSWERS</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">{heading}</h2>
        </FadeIn>
        <dl className="mt-12 grid gap-x-12 gap-y-10 lg:grid-cols-2">
          {items.map((item) => (
            <div key={item.q} className="min-w-0 border-t border-white/10 pt-6">
              <dt>
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-white">{item.q}</h3>
              </dt>
              <dd className="mt-3 text-base leading-7 text-zinc-400">{item.a}</dd>
            </div>
          ))}
        </dl>
      </Container>
      <JsonLd data={faqFacts(items)} />
    </Section>
  );
}
