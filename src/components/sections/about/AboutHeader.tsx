import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Gantt } from "@/components/ui/Gantt";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { PUMP_SCHEDULE } from "@/content/plans";

export function AboutHeader() {
  return (
    <Section className="pb-8 pt-20">
      <Container size="xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <Eyebrow>ABOUT SUN-DRAM</Eyebrow>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              SUN-DRAM Technologies builds FLINT and FLINT AI DB in Coimbatore.
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Founded by Sharvesh Senthilkumar, SUN-DRAM develops software for people responsible for operational
              decisions. We start with the records a team already holds, the rules it works under and the report or
              plan someone must act on.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="min-w-0">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="text-lg leading-7 text-white">A FLINT machine schedule</p>
                <SampleTag />
              </div>
              <div className="mt-5">
                <Gantt lanes={PUMP_SCHEDULE.machines} blocks={PUMP_SCHEDULE.blocks} finish={PUMP_SCHEDULE.finish} caption="A FLINT machine schedule on sample data" />
              </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
