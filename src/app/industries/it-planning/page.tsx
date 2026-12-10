import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { IndustryPage } from "@/components/sections/shared/IndustryPage";
import { Card } from "@/components/ui/Card";
import { Gantt } from "@/components/ui/Gantt";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { TEST_SCHEDULE } from "@/content/plans";

export const metadata: Metadata = seo({
  title: "FLINT for IT Planning — Release Tests on Shared Environments",
  description:
    "A proposed pilot: schedule dependent release tests across shared environments and produce a booking plan for the release manager to review.",
  path: "/industries/it-planning",
});

export default function ItPlanningPage() {
  const plan = TEST_SCHEDULE;

  return (
    <IndustryPage
      industry="IT planning"
      heading="Plan release testing around shared environments."
      situation="Three release candidates each need staging and performance tests. The tests have estimated durations, must run in a defined order and share environments that can handle one run at a time."
      instructionLabel="Example instruction"
      instruction={plan.instruction}
      resultLabel="Pilot objective"
      result="Use FLINT’s scheduling engine to produce an environment booking plan for the release manager to review."
      ctaLabel="Discuss an IT planning pilot"
    >
      <FadeIn className="min-w-0">
        <Card className="!p-6 sm:!p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-white">Environment booking plan</h2>
            <div className="flex gap-2">
              <SampleTag>Proposed pilot workflow</SampleTag>
              <SampleTag />
            </div>
          </div>
          <div className="mt-5">
            <Gantt
              lanes={plan.environments}
              blocks={plan.blocks}
              finish={plan.finish}
              followable={plan.releases}
              followLabel="Follow a release"
              caption="Test runs by environment"
            />
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-zinc-400">
            This timeline is the scheduling engine run on invented test records: nine tests finishing at minute{" "}
            {plan.finish}. It has not been tried on a real team&apos;s release data, and for these records a shorter
            plan may exist (none can finish before minute {plan.cannotFinishBefore}). That is what a pilot would
            examine.
          </p>
        </Card>
      </FadeIn>
    </IndustryPage>
  );
}
