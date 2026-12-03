import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/motion/FadeIn";
import { SAMPLES } from "@/content/samples";

const SOURCES = ["PostgreSQL", "MySQL", "MariaDB", "SQL Server", "Oracle", "MongoDB", "SQLite", "Rows as JSON over HTTPS"];

export function DataConnections() {
  const example = SAMPLES.onDuty;

  return (
    <Section id="data" className="scroll-mt-24">
      <Container size="xl">
        <FadeIn className="max-w-3xl">
          <Eyebrow>DATA CONNECTIONS</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Use the data you already have.
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Upload CSV or Excel files, connect a database with read-only access, or combine both in your FLINT space.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <Card className="h-full">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">Upload a file</h3>
              <p className="mt-4 text-base leading-7 text-zinc-400">
                A CSV or Excel sheet with a header row. Each sheet becomes a table FLINT can read.
              </p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm text-zinc-500">
                  Columns that make &ldquo;{example.question}&rdquo; answerable
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {example.needs[0].columns.map((column) => (
                    <li key={column} className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-zinc-200">
                      {column}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  The question needs who, how many days, and whether the request was approved. Without a status column,
                  FLINT could not tell approved requests from the rest.
                </p>
              </div>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1}>
            <Card className="h-full">
              <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">Connect a source</h3>
              <p className="mt-4 text-base leading-7 text-zinc-400">
                FLINT reads from your system and never writes to it. Supported sources include:
              </p>
              <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {SOURCES.map((source) => (
                  <li key={source} className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-zinc-200">
                    {source}
                  </li>
                ))}
              </ul>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
