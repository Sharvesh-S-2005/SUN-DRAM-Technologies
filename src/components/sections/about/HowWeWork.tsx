import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { DataTable } from "@/components/ui/DataTable";
import { FadeIn } from "@/components/motion/FadeIn";
import { HAND_TALLY, SAMPLES } from "@/content/samples";

export function HowWeWork() {
  const ranking = SAMPLES.hackathons;

  return (
    <Section>
      <Container size="xl">
        <FadeIn className="max-w-3xl">
          <Eyebrow>HOW WE WORK</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            How we work with a pilot team.
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            We start with one recurring task and agree on what a useful result looks like. Together we identify the
            records it needs, run it in FLINT and compare the output with the team&apos;s own answer. That comparison
            tells us what works and what needs improving. So far FLINT has been evaluated on sample operational data
            and public benchmarks; work with pilot teams is the next step.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FadeIn className="min-w-0">
            <Card className="h-full !p-6 sm:!p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">A tutor&apos;s hand-checked list</h3>
                <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-400">Sample data</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">Distinct hackathons per student, counted from the entry sheet.</p>
              <div className="mt-4">
                <DataTable columns={HAND_TALLY.columns} rows={HAND_TALLY.rows} caption="Hand-checked hackathon participation" />
              </div>
            </Card>
          </FadeIn>
          <FadeIn delay={0.1} className="min-w-0">
            <Card className="h-full !p-6 sm:!p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">FLINT&apos;s ranking</h3>
                <span className="shrink-0 rounded-full border border-white/15 px-3 py-1 text-xs text-zinc-400">Sample data</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                <span className="text-zinc-500">Read as:</span> {ranking.readAs}
              </p>
              <div className="mt-4">
                <DataTable columns={ranking.columns} rows={ranking.rows} caption="FLINT's hackathon ranking" />
              </div>
            </Card>
          </FadeIn>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-500">
          In this demonstration the two lists agree. With a pilot team&apos;s real records, any row where they differ is
          what we look at first.
        </p>
      </Container>
    </Section>
  );
}
