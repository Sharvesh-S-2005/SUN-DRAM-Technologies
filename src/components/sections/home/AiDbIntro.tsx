import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

const BOX = "rounded-2xl border border-white/10 bg-white/5 px-5 py-4";

export function AiDbIntro() {
  return (
    <Section>
      <Container size="xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <Eyebrow>FLINT AI DB</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              You can keep your existing database and still use FLINT AI DB.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Upload operational records into a private FLINT space, connect an existing source with read-only access,
              or use both. Your team can then ask questions in its own working language. A production planner can ask,
              &ldquo;Which work orders still need drilling?&rdquo; and use the same operation records to request a
              machine schedule.
            </p>
            <div className="mt-8">
              <Button href="/flint/ai-db" variant="secondary">
                Explore FLINT AI DB
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="min-w-0">
            <div className="flex flex-col gap-3 text-sm" role="img" aria-label="Two ways in, a file upload and a read-only connection, lead to one FLINT space, which produces a work-order report and a machine schedule">
              <div className="grid grid-cols-2 gap-3">
                <div className={BOX}>
                  <p className="text-white">Upload a file</p>
                  <p className="mt-1 text-zinc-400">CSV or Excel</p>
                </div>
                <div className={BOX}>
                  <p className="text-white">Connect an existing system</p>
                  <p className="mt-1 text-zinc-400">Read-only access</p>
                </div>
              </div>
              <p className="text-center text-zinc-500" aria-hidden="true">↓</p>
              <div className="rounded-2xl border border-cyan-400/30 bg-white/[0.04] px-5 py-5 text-center">
                <p className="text-lg text-white">Your FLINT space</p>
                <p className="mt-1 text-zinc-400">Work-order operations: order, step, operation, machine, minutes, status</p>
              </div>
              <p className="text-center text-zinc-500" aria-hidden="true">↓</p>
              <div className="grid grid-cols-2 gap-3">
                <div className={BOX}>
                  <p className="text-white">Work-order report</p>
                  <p className="mt-1 text-zinc-400">6 orders still need drilling</p>
                </div>
                <div className={BOX}>
                  <p className="text-white">Machine schedule</p>
                  <p className="mt-1 text-zinc-400">14 operations, finished at minute 200</p>
                </div>
              </div>
              <p className="text-zinc-500">Figures from sample data.</p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
