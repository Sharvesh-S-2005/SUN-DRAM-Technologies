import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { IndustryPage } from "@/components/sections/shared/IndustryPage";
import { Card } from "@/components/ui/Card";
import { Gantt } from "@/components/ui/Gantt";
import { DataTable } from "@/components/ui/DataTable";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { PUMP_SCHEDULE } from "@/content/plans";

export const metadata: Metadata = seo({
  title: "FLINT for Manufacturing — Machine Schedules from Work Orders",
  description:
    "Sequence work orders across shared machines: a machine-wise schedule, start and finish times for each operation, and the batch completion time.",
  path: "/industries/manufacturing",
});

export default function ManufacturingPage() {
  const plan = PUMP_SCHEDULE;

  return (
    <IndustryPage
      industry="Manufacturing"
      heading="Find the production sequence when several orders compete for the same machine."
      situation="A pump unit has shaft and casing orders at different stages. Each has its own operation sequence and run times. The planner needs to decide which job runs next on each shared machine and when the complete batch can finish."
      instruction="Schedule the remaining operations on their assigned machines. Preserve each work order’s sequence and finish the batch as early as possible."
      result="A machine-wise sequence, start and finish times for each operation, and the batch completion time."
    >
      <FadeIn className="min-w-0">
        <Card className="!p-6 sm:!p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-white">By machine, for the shop-floor supervisor</h2>
            <SampleTag />
          </div>
          <div className="mt-5">
            <Gantt lanes={plan.machines} blocks={plan.blocks} finish={plan.finish} followable={plan.orders} followLabel="Follow a work order" caption="Schedule by machine" />
          </div>
        </Card>
      </FadeIn>

      <FadeIn className="mt-6 min-w-0">
        <Card className="!p-6 sm:!p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-white">By work order, for the production planner</h2>
            <SampleTag />
          </div>
          <div className="mt-5">
            <Gantt lanes={plan.orders} blocks={plan.blocks} finish={plan.finish} laneKey="job" caption="Schedule by work order" />
          </div>
          <div className="mt-6 border-t border-white/10 pt-4">
            <DataTable columns={plan.byOrder.columns} rows={plan.byOrder.rows} caption="Start and finish time of every operation" />
          </div>
        </Card>
      </FadeIn>

      <FadeIn className="mt-6">
        <dl className="grid gap-4 text-sm sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
            <dt className="text-zinc-500">Batch completion time</dt>
            <dd className="mt-1 text-lg text-white">minute {plan.finish}</dd>
          </div>
          {plan.checks.map((check) => (
            <div key={check} className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
              <dt className="text-zinc-500">Check</dt>
              <dd className="mt-1 text-cyan-300">{check}: passed</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-zinc-400">
          FLINT searches for an early finish; it does not prove the earliest. For these records no schedule can finish
          before minute {plan.cannotFinishBefore}, so a shorter one may exist. Both views show the same schedule and the
          same order numbers.
        </p>
      </FadeIn>
    </IndustryPage>
  );
}
