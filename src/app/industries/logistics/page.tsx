import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { IndustryPage } from "@/components/sections/shared/IndustryPage";
import { Card } from "@/components/ui/Card";
import { RouteSketch } from "@/components/ui/RouteSketch";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { DELIVERY_ROUNDS } from "@/content/plans";

export const metadata: Metadata = seo({
  title: "FLINT for Logistics — Delivery Rounds within Van Capacity",
  description:
    "Choose which stops belong on each delivery round and in what order, within each van's weight limit. Distances are straight-line estimates.",
  path: "/industries/logistics",
});

export default function LogisticsPage() {
  const plan = DELIVERY_ROUNDS;

  return (
    <IndustryPage
      industry="Logistics"
      heading="Choose which stops belong on each delivery round, and in what order."
      situation="A depot has delivery coordinates, shipment weights and equal-capacity vans. A nearby stop may look like the natural next visit even when its shipment would exceed the van’s remaining capacity."
      instruction={plan.instruction}
      result="A stop sequence, assigned load and estimated distance for each round. The current planner uses straight-line distances."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeIn className="min-w-0">
          <Card className="h-full !p-6 sm:!p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-white">The rounds</h2>
              <SampleTag />
            </div>
            <div className="mt-5">
              <RouteSketch />
            </div>
          </Card>
        </FadeIn>

        <FadeIn delay={0.1} className="min-w-0">
          <Card className="h-full !p-6 sm:!p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-white">Dispatcher&apos;s stop sheet</h2>
              <SampleTag />
            </div>
            <p className="mt-4 text-sm leading-6 text-zinc-300">
              <span className="text-zinc-500">Read as:</span> {plan.readAs}
            </p>
            <div className="mt-5 flex flex-col gap-5">
              {plan.rounds.map((round) => (
                <div key={round.van} className="border-t border-white/10 pt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-lg font-semibold text-white">{round.van}</h3>
                    <p className="text-sm tabular-nums text-zinc-300">
                      Load {round.load} of {round.limit} kg · {round.km} km straight-line
                    </p>
                  </div>
                  <ol className="mt-2 flex flex-col gap-1 text-sm text-zinc-300">
                    {plan.stops
                      .filter((stop) => stop.van === round.van)
                      .map((stop) => (
                        <li key={stop.stop} className="flex justify-between gap-4">
                          <span>
                            {stop.n}. {stop.stop}
                          </span>
                          <span className="tabular-nums text-zinc-400">{stop.kg} kg</span>
                        </li>
                      ))}
                    <li className="text-zinc-500">Return to depot</li>
                  </ol>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-cyan-300">{plan.check}</p>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              Total {plan.totalKm} km, measured in straight lines between coordinates, including each return to the
              depot. Road distances, traffic and delivery time windows are not planned yet.
            </p>
          </Card>
        </FadeIn>
      </div>
    </IndustryPage>
  );
}
