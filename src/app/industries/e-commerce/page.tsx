import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { IndustryPage } from "@/components/sections/shared/IndustryPage";
import { Card } from "@/components/ui/Card";
import { CapacityBar } from "@/components/ui/CapacityBar";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { DISPATCH_MANIFEST } from "@/content/plans";

export const metadata: Metadata = seo({
  title: "FLINT for E-commerce — Dispatch Manifests in Fewer Vans",
  description:
    "Assign packed orders to as few vans as possible within each van's weight limit: a loading manifest with assigned weight and remaining capacity.",
  path: "/industries/e-commerce",
});

export default function EcommercePage() {
  const plan = DISPATCH_MANIFEST;
  const spare = plan.vans.reduce((sum, van) => sum + van.free, 0);

  return (
    <IndustryPage
      industry="E-commerce"
      heading="Decide how many vans the dispatch manifest needs."
      situation="Orders are packed and weighed. Each order must travel in one piece. Loading them in the order they were packed can leave spare capacity across several vans and force the warehouse to open another vehicle."
      instruction={plan.instruction}
      result="A loading manifest with order IDs, assigned weight and remaining capacity for every van in the plan."
    >
      <FadeIn>
        <dl className="grid gap-4 text-sm sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
            <dt className="text-zinc-500">Vehicles used</dt>
            <dd className="mt-1 text-lg text-white">
              {plan.vans.length} of {plan.vansAvailable}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
            <dt className="text-zinc-500">Spare capacity in the vans used</dt>
            <dd className="mt-1 text-lg text-white">{spare} kg</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
            <dt className="text-zinc-500">Check</dt>
            <dd className="mt-1 text-cyan-300">{plan.check.replace("Checked: ", "")}</dd>
          </div>
        </dl>
      </FadeIn>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {plan.vans.map((van, index) => (
          <FadeIn key={van.van} delay={index * 0.1} className="min-w-0">
            <Card className="h-full !p-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="sr-only">{van.van}</h2>
                <div className="flex-1">
                  <CapacityBar label={van.van} used={van.used} limit={van.limit} unit="kg" />
                </div>
              </div>
              <ul className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4 text-sm">
                {van.orders.map((order) => (
                  <li key={order.id} className="flex justify-between gap-4 text-zinc-200">
                    <span>{order.id}</span>
                    <span className="tabular-nums text-zinc-400">{order.kg} kg</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-zinc-400">{van.free} kg remaining</p>
            </Card>
          </FadeIn>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <SampleTag />
        <p className="text-sm leading-6 text-zinc-400">
          <span className="text-zinc-500">Read as:</span> {plan.readAs} This plan groups by weight; it does not order the
          stops.
        </p>
      </div>
    </IndustryPage>
  );
}
