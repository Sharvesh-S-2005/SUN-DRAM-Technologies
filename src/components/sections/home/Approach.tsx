import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { DataTable } from "@/components/ui/DataTable";
import { FadeIn } from "@/components/motion/FadeIn";
import { SAMPLES } from "@/content/samples";

const report = SAMPLES.onDuty;

const STEPS = [
  {
    id: "01",
    title: "Bring your data.",
    body: "Upload a CSV or Excel file, or connect a supported system with read-only access.",
  },
  {
    id: "02",
    title: "Ask in your own words.",
    body: "Say what you want to find or plan. FLINT asks for clarification when it needs more detail.",
  },
  {
    id: "03",
    title: "Review the result.",
    body: "See how FLINT read your instruction, then download the report or plan.",
  },
];

/** The same example at each step: the register's columns, the question, the first rows of the report. */
function StepExample({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div>
        <p className="text-sm text-zinc-500">on-duty-register.xlsx</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {report.needs[0].columns.map((column) => (
            <li key={column} className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-zinc-200">
              {column}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (index === 1) {
    return <p className="text-lg leading-7 text-cyan-100">&ldquo;{report.question}&rdquo;</p>;
  }
  return (
    <div>
      <p className="text-sm leading-6 text-zinc-300">
        <span className="text-zinc-500">Read as:</span> {report.readAs}
      </p>
      <div className="mt-3">
        <DataTable columns={report.columns.slice(0, 4)} rows={report.rows.slice(0, 3).map((row) => row.slice(0, 4))} caption="First rows of the report" />
      </div>
    </div>
  );
}

export function Approach() {
  return (
    <Section>
      <Container size="xl">
        <FadeIn className="max-w-2xl">
          <Eyebrow>HOW FLINT WORKS</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            How FLINT works
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {STEPS.map((step, index) => (
            <FadeIn key={step.id} delay={index * 0.1} className="min-w-0">
              <Card className="flex h-full flex-col">
                <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">{step.id}</p>
                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-white">{step.title}</h3>
                <p className="mt-4 text-base leading-7 text-zinc-400">{step.body}</p>
                <div className="mt-6 border-t border-white/10 pt-5">
                  <StepExample index={index} />
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
        <p className="mt-4 text-sm text-zinc-500">The example in all three steps uses sample data.</p>
      </Container>
    </Section>
  );
}
