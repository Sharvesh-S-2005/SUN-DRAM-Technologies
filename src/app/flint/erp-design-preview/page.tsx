import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { contactHref } from "@/content/plans";

export const metadata: Metadata = seo({
  title: "ERP Design Preview — Prompt-Based ERP from FLINT by SUN-DRAM",
  description:
    "Describe your organisation in plain words and review a visual design of the ERP you would receive from FLINT, before any build is agreed.",
  path: "/flint/erp-design-preview",
});

const ORGANISATION = "Example Pumps Pvt Ltd";
const PAGES = [
  { name: "Work orders", who: "Production planner" },
  { name: "Machine schedule", who: "Shop-floor supervisor" },
  { name: "Stores and stock", who: "Stores in-charge" },
  { name: "Dispatch", who: "Dispatch clerk" },
];

const STAGES = [
  { title: "Preview and approval", body: "You describe the organisation. FLINT produces the design preview. You review it and say what to change." },
  { title: "Build, after approval", body: "SUN-DRAM reviews your changes, implementation scope, hosting, charges and delivery schedule with you before any build begins." },
];

export default function ErpDesignPreviewPage() {
  return (
    <>
      <Section className="pb-10 pt-20">
        <Container size="xl">
          <FadeIn className="max-w-4xl">
            <Eyebrow>ERP DESIGN PREVIEW</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
              Describe your organisation. Review the ERP you would receive.
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
              Tell us the organisation name, who will use the system, which records they handle and what each person
              needs to do. FLINT produces a visual design showing the proposed pages and workflows. After you approve
              the preview, SUN-DRAM reviews your changes, implementation scope, hosting, charges and delivery schedule
              with you.
            </p>
            <div className="mt-8">
              <Button href={contactHref({ interest: "An ERP design preview" })} variant="primary">
                Discuss an ERP design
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
                <p className="text-sm text-zinc-500">The customer&apos;s description</p>
                <p className="mt-3 text-lg leading-7 text-cyan-100">
                  &ldquo;{ORGANISATION} makes pump shafts and casings. The production planner raises work orders, the
                  shop-floor supervisor runs the machines, the stores in-charge issues material and the dispatch clerk
                  sends finished pumps. We need pages for work orders, the machine schedule, stores and stock, and
                  dispatch.&rdquo;
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={0.1} className="min-w-0">
              <Card className="h-full !p-6 sm:!p-8">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-zinc-500">Design preview</p>
                  <span className="shrink-0 rounded-full border border-gold/80 px-3 py-1 text-xs text-white">Illustration</span>
                </div>
                <p className="mt-3 text-lg text-white">{ORGANISATION}</p>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {PAGES.map((page) => (
                    <li key={page.name} className="rounded-xl border border-white/10 bg-black/30 p-4">
                      <p className="text-white">{page.name}</p>
                      <p className="mt-1 text-sm text-zinc-400">{page.who}</p>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-6 text-zinc-400">
                  This panel illustrates what a design preview contains: the organisation&apos;s name, the pages asked
                  for and who uses each. The company is a made-up example. A preview is a drawing for review, not a
                  working system.
                </p>
              </Card>
            </FadeIn>
          </div>

          <ol className="mt-12 grid gap-6 lg:grid-cols-2">
            {STAGES.map((stage, index) => (
              <li key={stage.title} className="min-w-0">
                <FadeIn delay={index * 0.1}>
                  <div className="border-t border-white/10 pt-5">
                    <p className="text-sm uppercase tracking-[0.4em] text-zinc-500">Stage {index + 1}</p>
                    <h2 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-white">{stage.title}</h2>
                    <p className="mt-3 text-base leading-7 text-zinc-400">{stage.body}</p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  );
}
