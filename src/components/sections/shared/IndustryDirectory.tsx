import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";
import { INDUSTRIES } from "@/content/plans";

/** What each industry's output looks like, in two short lines taken from the sample plans. */
const THUMBNAILS: Record<(typeof INDUSTRIES)[number]["slug"], { title: string; lines: string[] }> = {
  colleges: { title: "Room register", lines: ["Lab A 24/24 · Lab B 30/30", "Lab C 36/36 · Lab D 36/40"] },
  manufacturing: { title: "Machine schedule", lines: ["Lathe: SH-102, CS-203, SH-101, SH-103", "Finished at minute 200"] },
  logistics: { title: "Stop sheet", lines: ["Van 1: RS Puram, Vadavalli, Saibaba Colony", "550 of 600 kg"] },
  "it-planning": { title: "Environment timeline", lines: ["Staging: R-5.0, R-4.2, R-4.3", "Proposed pilot workflow"] },
  "e-commerce": { title: "Van manifest", lines: ["Van 1: O-5001, O-5003", "3 vans used, 20 kg spare"] },
};

export function IndustryDirectory({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;

  return (
    <Section>
      <Container size="xl">
        <FadeIn className="max-w-3xl">
          <Eyebrow>INDUSTRIES</Eyebrow>
          <Heading className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Explore FLINT for your industry
          </Heading>
        </FadeIn>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES.map((industry) => {
            const thumbnail = THUMBNAILS[industry.slug];
            return (
              <li key={industry.slug} className="min-w-0">
                <Link
                  href={`/industries/${industry.slug}`}
                  className="flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/5 p-6 transition hover:border-cyan-400/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
                >
                  <span className="text-xl font-semibold text-white">{industry.name}</span>
                  <span className="mt-3 text-sm leading-6 text-zinc-400">{industry.line}</span>
                  <span className="mt-auto block pt-5">
                    <span className="block rounded-xl border border-white/10 bg-black/30 p-3 text-xs leading-5 text-zinc-300">
                      <span className="block text-zinc-500">{thumbnail.title}</span>
                      {thumbnail.lines.map((line) => (
                        <span key={line} className="block truncate">
                          {line}
                        </span>
                      ))}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-sm text-zinc-500">The figures in each preview come from sample data.</p>
      </Container>
    </Section>
  );
}
