import type { Metadata } from "next";
import { FLINT_PRODUCT, breadcrumbs, seo } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FlintLogo } from "@/components/ui/FlintLogo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CapacityBar } from "@/components/ui/CapacityBar";
import { DataTable } from "@/components/ui/DataTable";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { ClosingCta } from "@/components/sections/shared/ClosingCta";
import { DISPATCH_MANIFEST, DRILLING_REPORT } from "@/content/plans";
import { Answers } from "@/components/sections/shared/Answers";
import { FLINT_ANSWERS } from "@/content/answers";

export const metadata: Metadata = seo({
  title: "FLINT by SUN-DRAM — Reports and Planning from Your Data",
  description:
    "One workspace for operational reporting and planning. Ask for a list, total or comparison, or for a loading plan, assignment, route, schedule or forecast.",
  path: "/flint",
});

const STEPS = [
  { id: "1", title: "Bring your records.", body: "A space owner uploads files or connects a supported source." },
  {
    id: "2",
    title: "Describe the task.",
    body: "Tell FLINT what you want to know or plan. It shows its interpretation and asks a short question when the instruction could mean more than one thing.",
  },
  {
    id: "3",
    title: "Review the result.",
    body: "Read the answer and any warnings. Download the report as PDF or Excel. For plans, FLINT checks the calculated result against the supplied constraints before showing it.",
  },
];

function ManifestSummary() {
  return (
    <div className="flex flex-col gap-4">
      {DISPATCH_MANIFEST.vans.map((van) => (
        <CapacityBar key={van.van} label={`${van.van}: ${van.orders.map((order) => order.id).join(", ")}`} used={van.used} limit={van.limit} unit="kg" />
      ))}
    </div>
  );
}

export default function FlintPage() {
  const manifest = DISPATCH_MANIFEST;

  return (
    <>
      <JsonLd data={FLINT_PRODUCT} />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "FLINT", path: "/flint" }])} />
      <Section className="pb-12 pt-20">
        <Container size="xl">
          <FadeIn className="max-w-4xl">
            <FlintLogo size={64} className="mb-6" />
            <Eyebrow>FLINT</Eyebrow>
            <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              One workspace for operational reporting and planning.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
              FLINT helps the person responsible for a decision work directly with the records behind it. Ask for a
              list, count, total or comparison. Give FLINT capacities, locations or operation sequences and ask for a
              loading plan, assignment, route or schedule. For a figure tracked over time, request a forecast and see
              how the method performed on recent history.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row">
              <Button href="/industries" variant="primary">
                Explore industry examples
              </Button>
              <Button href="/flint/ai-db" variant="secondary">
                See how FLINT AI DB works
              </Button>
            </div>
          </FadeIn>
        </Container>
      </Section>

      <Section className="pt-10">
        <Container size="xl">
          <div className="grid gap-6 lg:grid-cols-2">
            <FadeIn className="min-w-0">
              <Card className="h-full !p-6 sm:!p-8">
                <Eyebrow>UNDERSTAND WHAT HAPPENED</Eyebrow>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <h2 className="text-xl leading-7 text-cyan-100">&ldquo;{DRILLING_REPORT.question}&rdquo;</h2>
                  <SampleTag />
                </div>
                <p className="mt-4 text-sm leading-6 text-zinc-300">
                  <span className="text-zinc-500">Read as:</span> {DRILLING_REPORT.readAs}
                </p>
                <div className="mt-4">
                  <DataTable columns={DRILLING_REPORT.columns} rows={DRILLING_REPORT.rows} caption="Work orders that still need drilling" />
                </div>
              </Card>
            </FadeIn>
            <FadeIn delay={0.1} className="min-w-0">
              <Card className="h-full !p-6 sm:!p-8">
                <Eyebrow>PLAN WHAT HAPPENS NEXT</Eyebrow>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <h2 className="text-xl leading-7 text-cyan-100">&ldquo;{manifest.instruction}&rdquo;</h2>
                  <SampleTag />
                </div>
                <p className="mt-4 text-sm leading-6 text-zinc-300">
                  <span className="text-zinc-500">Read as:</span> {manifest.readAs}
                </p>
                <div className="mt-5">
                  <ManifestSummary />
                </div>
                <p className="mt-5 text-sm leading-6 text-cyan-300">{manifest.check}</p>
              </Card>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section id="how">
        <Container size="xl">
          <FadeIn className="max-w-2xl">
            <Eyebrow>HOW IT WORKS</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">From instruction to result</h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {STEPS.map((step, index) => (
              <FadeIn key={step.id} delay={index * 0.1} className="min-w-0">
                <Card className="flex h-full flex-col">
                  <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">{step.id}</p>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-white">{step.title}</h3>
                  <p className="mt-4 text-base leading-7 text-zinc-400">{step.body}</p>
                  <div className="mt-6 border-t border-white/10 pt-5">
                    {index === 0 && (
                      <>
                        <p className="text-sm text-zinc-500">dispatch-manifest.xlsx and vans.xlsx</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {["Order ID", "Packed at", "Weight (kg)", "Van", "Max kg"].map((column) => (
                            <li key={column} className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-zinc-200">
                              {column}
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {index === 1 && <p className="text-lg leading-7 text-cyan-100">&ldquo;{manifest.instruction}&rdquo;</p>}
                    {index === 2 && (
                      <>
                        <p className="mb-4 text-sm leading-6 text-zinc-300">
                          <span className="text-zinc-500">Read as:</span> {manifest.readAs}
                        </p>
                        <ManifestSummary />
                      </>
                    )}
                  </div>
                </Card>
              </FadeIn>
            ))}
          </div>
          <p className="mt-4 text-sm text-zinc-500">The same instruction is carried through all three steps, on sample data.</p>
        </Container>
      </Section>

      <Answers heading="What people ask about using FLINT" items={FLINT_ANSWERS} />

      <ClosingCta
        heading="Which report or plan does your team rebuild every week?"
        body="Tell us what records you start with, what rules you follow and what the finished result needs to show. We’ll use that task to shape your FLINT demo."
        ctaLabel="Request a demo"
        ctaHref="/contact"
      />
    </>
  );
}
