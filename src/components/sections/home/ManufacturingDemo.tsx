import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/DataTable";
import { Gantt } from "@/components/ui/Gantt";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { PUMP_SCHEDULE } from "@/content/plans";

export function ManufacturingDemo() {
  const plan = PUMP_SCHEDULE;

  return (
    <Section>
      <Container size="xl">
        <FadeIn className="max-w-3xl">
          <Eyebrow>A WORKED EXAMPLE: A MACHINE SCHEDULE FROM WORK ORDERS</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Six pump orders share one lathe, one mill and one drill. What should run next?
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            A shaft needs turning before drilling. A casing needs milling before drilling. Starting either job first
            changes when the drill becomes available for the other orders.
          </p>
          <p className="mt-6 text-sm text-zinc-500">Planner&apos;s instruction</p>
          <p className="mt-2 text-lg leading-7 text-cyan-100">&ldquo;{plan.instruction}&rdquo;</p>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <FadeIn className="min-w-0">
            <Card className="h-full !p-6 sm:!p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">The records FLINT starts from</h3>
                <SampleTag />
              </div>
              <div className="mt-5">
                <DataTable columns={plan.inputColumns} rows={plan.inputRows.slice(0, 7)} more="7 more operations" caption="Work order operations" />
              </div>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1} className="min-w-0">
            <Card className="h-full !p-6 sm:!p-8">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold text-white">The machine schedule</h3>
                <SampleTag />
              </div>
              <p className="mt-4 text-sm leading-6 text-zinc-300">
                <span className="text-zinc-500">Read as:</span> {plan.readAs}
              </p>
              <div className="mt-5">
                <Gantt
                  lanes={plan.machines}
                  blocks={plan.blocks}
                  finish={plan.finish}
                  followable={plan.orders}
                  followLabel="Follow a work order"
                  caption="Machine schedule with one lane per machine"
                />
              </div>
              <dl className="mt-5 grid gap-3 border-t border-white/10 pt-4 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-zinc-500">All orders finish at</dt>
                  <dd className="mt-1 text-lg text-white">minute {plan.finish}</dd>
                </div>
                {plan.checks.map((check) => (
                  <div key={check}>
                    <dt className="text-zinc-500">Check</dt>
                    <dd className="mt-1 text-cyan-300">{check}: passed</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                FLINT searches for an early finish; it does not prove the earliest. For these records no schedule can
                finish before minute {plan.cannotFinishBefore}, so a shorter one may exist.
              </p>
            </Card>
          </FadeIn>
        </div>

        <div className="mt-10">
          <Button href="/industries/manufacturing" variant="secondary">
            View the machine schedule
          </Button>
        </div>
      </Container>
    </Section>
  );
}
