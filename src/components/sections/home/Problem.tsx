import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { DataTable } from "@/components/ui/DataTable";
import { FadeIn } from "@/components/motion/FadeIn";
import { ON_DUTY_ENTRIES, SAMPLES } from "@/content/samples";

export function Problem() {
  const report = SAMPLES.onDuty;

  return (
    <Section>
      <Container size="xl">
        <FadeIn className="max-w-3xl">
          <Eyebrow>THE PROBLEM</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            The records are there. The answer still takes work.
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            A tutor wants to know who used the most on-duty days this semester. The register records each absence, but
            someone still has to filter approved entries, add the days per student and check the ranking. FLINT lets
            the tutor ask that question directly.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FadeIn className="min-w-0">
            <Card className="h-full !p-6 sm:!p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">Before: the on-duty register</h3>
                <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-400">Sample data</span>
              </div>
              <div className="mt-5">
                <DataTable columns={ON_DUTY_ENTRIES.columns} rows={ON_DUTY_ENTRIES.rows} more="8 more entries in the register" caption="Entries in the on-duty register" />
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                One entry can cover two days, and one entry is still pending.
              </p>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1} className="min-w-0">
            <Card className="h-full !p-6 sm:!p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">After: the ranked report</h3>
                <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-400">Sample data</span>
              </div>
              <div className="mt-5">
                <DataTable columns={report.columns} rows={report.rows} more={report.more} caption="Students ranked by approved on-duty days" />
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                Bhavana R and Divya M each made three approved requests, but Bhavana used five days and Divya three.
                Counting requests and counting days give different answers.
              </p>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
