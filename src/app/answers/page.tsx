import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, breadcrumbs, seo } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";
import { GLOSSARY, QUICK_FACTS } from "@/content/answers";

export const metadata: Metadata = seo({
  title: "FLINT in Brief — Quick Facts, Answers and Glossary",
  description:
    "What FLINT and FLINT AI DB are, what they read, what they produce and what they do not claim, with a glossary of the terms SUN-DRAM uses.",
  path: "/answers",
});

const WHERE = [
  { href: "/#questions", label: "What FLINT is and how a result can be trusted" },
  { href: "/flint#answers", label: "What you can ask FLINT, and what it costs" },
  { href: "/flint/ai-db#answers", label: "FLINT AI DB, database connections and the PQC edition" },
  { href: "/industries/colleges#answers", label: "Colleges: lab allocation and faculty reports" },
  { href: "/industries/manufacturing#answers", label: "Manufacturing: machine schedules" },
  { href: "/industries/logistics#answers", label: "Logistics: delivery rounds" },
  { href: "/industries/e-commerce#answers", label: "E-commerce: dispatch manifests" },
  { href: "/about#answers", label: "The company behind FLINT" },
];

export default function AnswersPage() {
  const terms = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${SITE_URL}/answers#glossary`,
    name: "FLINT glossary",
    hasDefinedTerm: GLOSSARY.map((entry) => ({ "@type": "DefinedTerm", name: entry.term, description: entry.meaning, inDefinedTermSet: `${SITE_URL}/answers#glossary` })),
  };

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "FLINT in brief", path: "/answers" }])} />
      <JsonLd data={terms} />

      <Section className="pb-10 pt-20">
        <Container size="xl">
          <FadeIn className="max-w-4xl">
            <Eyebrow>FLINT IN BRIEF</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">What is FLINT?</h1>
            <p className="mt-6 max-w-3xl text-xl leading-9 text-zinc-200">
              FLINT is reporting and planning software from SUN-DRAM Technologies. You describe the work in plain
              language, and FLINT turns your own records into reports, allocations, schedules and delivery rounds,
              stating each time how the answer was worked out.
            </p>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
              A language model plans the steps; FLINT&apos;s own code does the computing; a person checks the result.
              The model is never sent your rows. Plans are good, checked arrangements and are not claimed to be the
              best possible.
            </p>
          </FadeIn>
        </Container>
      </Section>

      <Section id="facts" className="scroll-mt-24 pt-10">
        <Container size="xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">Quick facts about FLINT and SUN-DRAM</h2>
          <dl className="mt-8 max-w-4xl">
            {QUICK_FACTS.map(([name, value]) => (
              <div key={name} className="grid gap-1 border-t border-white/10 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="text-sm text-zinc-500">{name}</dt>
                <dd className="text-base leading-7 text-zinc-200">{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section id="where" className="scroll-mt-24">
        <Container size="xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">Where each question is answered</h2>
          <ul className="mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">
            {WHERE.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base text-zinc-200 transition hover:border-gold/60 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="glossary" className="scroll-mt-24">
        <Container size="xl">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">Glossary: the terms this site uses</h2>
          <dl className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-2">
            {GLOSSARY.map((entry) => (
              <div key={entry.term} className="min-w-0 border-t border-white/10 pt-5">
                <dt className="text-lg font-semibold text-white">{entry.term}</dt>
                <dd className="mt-2 text-base leading-7 text-zinc-400">{entry.meaning}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <ClosingCta
        heading="Is your question not here?"
        body="Tell us what records you start with and what you need to know or plan. We answer, and if it is a common question we add it to this page."
        ctaLabel="Ask us"
        ctaHref="/contact"
      />
    </>
  );
}
