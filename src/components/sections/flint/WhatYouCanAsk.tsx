import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { ExamplePicker } from "@/components/sections/shared/ExamplePicker";
import { SAMPLES } from "@/content/samples";

const COLLEGE = [SAMPLES.hackathons, SAMPLES.onDuty, SAMPLES.labGroups, SAMPLES.seating];
const COLLEGE_LABELS = ["Hackathons attended", "On-duty days", "Lab groups", "Exam seating"];

const INDUSTRY = [SAMPLES.schedule, SAMPLES.assign, SAMPLES.route, SAMPLES.loans, SAMPLES.forecast];
const INDUSTRY_SUMMARIES = [
  { sector: "Manufacturing", body: "Give each operation a start time on its assigned machine." },
  { sector: "Quick commerce", body: "Assign pending orders to stores by distance and available capacity." },
  { sector: "Logistics", body: "Plan rounds from one depot within vehicle capacity." },
  { sector: "Reporting", body: "Filter and group records across tables, from branch loan totals to weekly order volumes." },
  { sector: "Forecasting", body: "Estimate future volumes from historical figures and review recent forecast error." },
];

export function WhatYouCanAsk() {
  return (
    <>
      <Section id="ask" className="scroll-mt-24">
        <Container size="xl">
          <FadeIn className="max-w-3xl">
            <Eyebrow>WHAT YOU CAN ASK</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              FLINT for tutors, faculty and department heads.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Choose a question to see the records it needs and a sample of what comes back. If you keep a similar
              spreadsheet, you could try the same question on it.
            </p>
          </FadeIn>
          <FadeIn className="mt-10 min-w-0 max-w-4xl">
            <ExamplePicker samples={COLLEGE} labels={COLLEGE_LABELS} showNeeds askAboutThis groupLabel="Choose a college question" />
          </FadeIn>
        </Container>
      </Section>

      <Section>
        <Container size="xl">
          <FadeIn className="max-w-3xl">
            <Eyebrow>ACROSS INDUSTRIES</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Planning across industries
            </h2>
          </FadeIn>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <FadeIn>
              <dl className="flex flex-col">
                {INDUSTRY_SUMMARIES.map((item) => (
                  <div key={item.sector} className="border-t border-white/10 py-4">
                    <dt className="text-lg font-semibold text-white">{item.sector}</dt>
                    <dd className="mt-1 text-base leading-7 text-zinc-400">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
            <FadeIn delay={0.1} className="min-w-0">
              <ExamplePicker samples={INDUSTRY} showNeeds askAboutThis groupLabel="Choose an industry example" />
            </FadeIn>
          </div>
        </Container>
      </Section>
    </>
  );
}
