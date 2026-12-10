import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { IndustryPage } from "@/components/sections/shared/IndustryPage";
import { Card } from "@/components/ui/Card";
import { CapacityBar } from "@/components/ui/CapacityBar";
import { DataTable } from "@/components/ui/DataTable";
import { SampleOutput } from "@/components/ui/SampleOutput";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { LAB_ALLOCATION } from "@/content/plans";
import { SAMPLES } from "@/content/samples";

export const metadata: Metadata = seo({
  title: "FLINT for Colleges — Lab Allocation and Faculty Reports",
  description:
    "Allocate a cohort across labs with different capacities, and answer recurring faculty questions from the same student records, with FLINT.",
  path: "/industries/colleges",
});

export default function CollegesPage() {
  const plan = LAB_ALLOCATION;

  return (
    <IndustryPage
      industry="Colleges"
      heading="Allocate an entire cohort across labs with different capacities."
      situation="A coordinator has 126 students and four labs with 24, 30, 36 and 40 seats. The allocation must preserve roll-number order, respect every room limit and produce a register each tutor can use."
      instruction={plan.instruction}
      result="A student-to-lab register and room occupancy summary. Faculty can use the same workspace for recurring questions such as who attended the most distinct hackathons or used the most approved on-duty days this semester."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <FadeIn className="min-w-0">
          <Card className="h-full !p-6 sm:!p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-white">Room occupancy</h2>
              <SampleTag />
            </div>
            <p className="mt-4 text-2xl font-semibold tabular-nums text-white">
              {plan.labs.map((lab) => `${lab.used}/${lab.seats}`).join(" · ")}
            </p>
            <div className="mt-6 flex flex-col gap-4">
              {plan.labs.map((lab) => (
                <CapacityBar key={lab.lab} label={`${lab.lab} (${lab.free} free)`} used={lab.used} limit={lab.seats} unit="seats" />
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-cyan-300">{plan.check}</p>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1} className="min-w-0">
          <Card className="h-full !p-6 sm:!p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-white">Student-to-lab register</h2>
              <SampleTag />
            </div>
            <p className="mt-4 text-sm leading-6 text-zinc-300">
              <span className="text-zinc-500">Read as:</span> {plan.readAs}
            </p>
            <div className="mt-4">
              <DataTable columns={plan.register.columns} rows={plan.register.rows} more={plan.register.more} caption="Student-to-lab register" />
            </div>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              The rows shown are the first three students and the point where Lab A fills and Lab B begins.
            </p>
          </Card>
        </FadeIn>
      </div>

      <FadeIn className="mt-16 max-w-4xl">
        <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white">The same workspace for everyday faculty questions</h2>
        <SampleOutput sample={SAMPLES.hackathons} showNeeds className="mt-6" />
      </FadeIn>
    </IndustryPage>
  );
}
