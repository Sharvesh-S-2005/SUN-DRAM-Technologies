import type { Metadata } from "next";
import { FLINT_AI_DB_PRODUCT, breadcrumbs, seo } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DataTable } from "@/components/ui/DataTable";
import { SampleTag } from "@/components/ui/SampleTag";
import { FadeIn } from "@/components/motion/FadeIn";
import { contactHref, DISPATCH_MANIFEST } from "@/content/plans";
import { Answers } from "@/components/sections/shared/Answers";
import { AI_DB_ANSWERS } from "@/content/answers";

export const metadata: Metadata = seo({
  title: "FLINT AI DB — PostgreSQL-Based Data and Query Layer",
  description:
    "FLINT AI DB by SUN-DRAM: private data spaces on PostgreSQL, connections to your databases, plain-language requests, and standard or PQC editions.",
  path: "/flint/ai-db",
});

const BOX = "rounded-2xl border border-white/10 bg-white/5 px-5 py-4";

const EDITION_STANDARD = [
  "Passwords kept only as salted hashes; repeated wrong attempts lock the name for a while.",
  "Each customer's space is separate from every other. The language model is never sent your rows.",
  "Tables and results are kept in the database as they are.",
  "Every instruction is recorded with who asked and when.",
];
const EDITION_PQC = [
  "Everything in the standard edition.",
  "Every stored row and result is encrypted with AES-256 before it reaches the database. Each customer has its own key, kept only in a form sealed with X25519 and ML-KEM-768.",
  "Each result is signed with ML-DSA-65, so it can be checked later that it came from FLINT and was not altered.",
  "Backups are sealed with X25519 and ML-KEM-768, then AES-256.",
];
const SOURCES = ["PostgreSQL", "MySQL", "MariaDB", "SQL Server", "Oracle", "MongoDB", "SQLite", "Rows as JSON over HTTPS"];

const CONNECTIONS = [
  {
    title: "Upload to FLINT.",
    body: "Bring CSV or Excel records into your organisation’s space.",
    facts: [
      ["Where records are stored", "In your organisation’s FLINT space, in PostgreSQL."],
      ["What access is needed", "None to your systems. You choose which files to upload."],
      ["Who sets it up", "The space owner."],
    ],
  },
  {
    title: "Read from an existing system.",
    body: "Connect a supported database, or a system that serves rows as JSON over HTTPS. Connected records are read from the source when a question is asked; FLINT does not import the table. Rows that appear in a report are kept with that report.",
    facts: [
      ["Where records are stored", "In your own system."],
      ["What access is needed", "A read-only account, limited to the tables or views you choose."],
      ["Who sets it up", "Your IT team creates the read-only account; SUN-DRAM adds the connection to your space."],
    ],
  },
  {
    title: "Use both together.",
    body: "Bring a planning spreadsheet alongside records from a connected system when the task needs both.",
    facts: [
      ["Where records are stored", "Uploads in your FLINT space; connected records in your own system."],
      ["What access is needed", "As for each part."],
      ["Who sets it up", "The space owner, with SUN-DRAM for the connection."],
    ],
  },
];

export default function AiDbPage() {
  const manifest = DISPATCH_MANIFEST;

  return (
    <>
      <JsonLd data={FLINT_AI_DB_PRODUCT} />
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "FLINT", path: "/flint" }, { name: "FLINT AI DB", path: "/flint/ai-db" }])} />
      <Section className="pb-12 pt-20">
        <Container size="xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn>
              <Eyebrow>FLINT AI DB</Eyebrow>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
                Ask operational questions across files and connected systems.
              </h1>
              <p className="mt-6 text-lg leading-8 text-zinc-400">
                Built by SUN-DRAM on PostgreSQL, FLINT AI DB brings together private data spaces, source connections,
                plain-language requests and a record of how each request was handled. It powers FLINT and can also be
                accessed through an API from software your team already uses.
              </p>
              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row">
                <Button href={contactHref({ interest: "Connecting my database" })} variant="primary">
                  Discuss an integration
                </Button>
                <Button href="#sources" variant="secondary">
                  View supported sources
                </Button>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="min-w-0">
              <div
                className="flex flex-col gap-3 text-sm"
                role="img"
                aria-label="Architecture: customer files and read-only sources feed FLINT AI DB, which is built on PostgreSQL and serves the FLINT workspace or your application"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div className={BOX}>
                    <p className="text-white">Customer files</p>
                    <p className="mt-1 text-zinc-400">CSV and Excel uploads</p>
                  </div>
                  <div className={BOX}>
                    <p className="text-white">Read-only sources</p>
                    <p className="mt-1 text-zinc-400">Your existing databases</p>
                  </div>
                </div>
                <p className="text-center text-zinc-500" aria-hidden="true">↓</p>
                <div className="rounded-2xl border border-cyan-400/30 bg-white/[0.04] p-5">
                  <p className="text-lg text-white">FLINT AI DB</p>
                  <p className="mt-1 text-zinc-400">Private spaces · source connections · plain-language requests · request record</p>
                  <div className="mt-4 rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-zinc-300">PostgreSQL</div>
                </div>
                <p className="text-center text-zinc-500" aria-hidden="true">↓</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className={BOX}>
                    <p className="text-white">FLINT workspace</p>
                    <p className="mt-1 text-zinc-400">Ask, review, download</p>
                  </div>
                  <div className={BOX}>
                    <p className="text-white">Your application</p>
                    <p className="mt-1 text-zinc-400">Through the API</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section id="sources" className="scroll-mt-24">
        <Container size="xl">
          <FadeIn className="max-w-3xl">
            <Eyebrow>DATA CONNECTIONS</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">Choose where your records live.</h2>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {CONNECTIONS.map((connection, index) => (
              <FadeIn key={connection.title} delay={index * 0.1} className="min-w-0">
                <Card className="flex h-full flex-col">
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">{connection.title}</h3>
                  <p className="mt-4 text-base leading-7 text-zinc-400">{connection.body}</p>
                  {index === 1 && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {SOURCES.map((source) => (
                        <li key={source} className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-zinc-200">
                          {source}
                        </li>
                      ))}
                    </ul>
                  )}
                  <dl className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-5 text-sm">
                    {connection.facts.map(([term, detail]) => (
                      <div key={term}>
                        <dt className="text-zinc-500">{term}</dt>
                        <dd className="mt-1 leading-6 text-zinc-200">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </Card>
              </FadeIn>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="checks" className="scroll-mt-24">
        <Container size="xl">
          <FadeIn className="max-w-3xl">
            <Eyebrow>INTERPRETATION AND VERIFICATION</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              See what the AI interprets and what the software checks.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              The language model receives table and column names and selected values from status-like fields. It
              proposes an interpretation of the instruction. FLINT&apos;s code validates that plan and performs the
              calculation. For seating, loading, assignment, routing and scheduling, separate code checks the result
              against the stated rules. FLINT withholds a plan that fails its checks. Each instruction, plan and
              outcome is recorded.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <FadeIn className="min-w-0">
              <Card className="h-full !p-6">
                <Eyebrow tone="muted">1 · INTERPRETATION</Eyebrow>
                <p className="mt-4 text-sm text-zinc-500">By the language model</p>
                <p className="mt-2 text-base leading-7 text-zinc-200">{manifest.readAs}</p>
              </Card>
            </FadeIn>
            <FadeIn delay={0.1} className="min-w-0">
              <Card className="h-full !p-6">
                <Eyebrow tone="muted">2 · CALCULATION</Eyebrow>
                <p className="mt-4 text-sm text-zinc-500">By FLINT&apos;s code</p>
                <ul className="mt-2 flex flex-col gap-2 text-base text-zinc-200">
                  {manifest.vans.map((van) => (
                    <li key={van.van}>
                      {van.van}: {van.orders.map((order) => order.id).join(", ")}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
            <FadeIn delay={0.2} className="min-w-0">
              <Card className="h-full !p-6">
                <div className="flex items-center justify-between gap-4">
                  <Eyebrow tone="muted">3 · VERIFICATION</Eyebrow>
                  <SampleTag />
                </div>
                <p className="mt-4 text-sm text-zinc-500">By separate checking code</p>
                <div className="mt-2">
                  <DataTable
                    columns={["Van", "Assigned weight", "Vehicle limit", "Capacity check"]}
                    rows={manifest.vans.map((van) => [van.van, `${van.used} kg`, `${van.limit} kg`, "Within limit"])}
                    caption="Capacity check for each van"
                  />
                </div>
              </Card>
            </FadeIn>
          </div>
        </Container>
      </Section>

      <Section id="api" className="scroll-mt-24">
        <Container size="xl">
          <FadeIn className="max-w-3xl">
            <Eyebrow>STANDALONE AND EMBEDDED USE</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Bring FLINT into the application your team already uses.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              An internal software team can use the FLINT API to submit instructions and retrieve reports. A software
              company can explore embedding the same capability in its own product. For example, a dispatch portal
              could offer a loading-plan request alongside the orders a supervisor is already reviewing.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <FadeIn className="min-w-0">
              <Card className="h-full">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">Use the FLINT workspace</h3>
                <p className="mt-4 text-base leading-7 text-zinc-400">
                  Members of a space sign in, ask in plain language, and download each result as PDF or Excel. Nothing
                  to build.
                </p>
              </Card>
            </FadeIn>
            <FadeIn delay={0.1} className="min-w-0">
              <Card className="h-full">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">Integrate through the API</h3>
                <p className="mt-4 text-base leading-7 text-zinc-400">
                  Your software sends an instruction with a key issued for your space and receives the result.
                </p>
                <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 p-5 text-sm">
                  <p className="text-zinc-500">Example portal (illustration)</p>
                  <p className="mt-3 text-white">Dispatch · 7 packed orders</p>
                  <p className="mt-3 inline-block rounded-full border border-cyan-400/40 px-4 py-1.5 text-cyan-100">Request a loading plan</p>
                  <p className="mt-4 text-zinc-500">Report received from FLINT</p>
                  <p className="mt-1 text-zinc-200">3 vans used · 20 kg spare · capacity check passed</p>
                </div>
              </Card>
            </FadeIn>
          </div>

          <div className="mt-10">
            <Button href={contactHref({ interest: "Embedding the API" })} variant="primary">
              Request an API walkthrough
            </Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <FadeIn className="max-w-3xl">
            <Eyebrow>Security</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white md:text-5xl">
              Two editions: standard, and PQC
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Every space gets the standard edition. The PQC edition is for organisations, such as banks, that must
              keep records safe for many years. PQC is post-quantum cryptography: methods chosen to stay sound even
              against a future large quantum computer.
            </p>
          </FadeIn>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <FadeIn className="min-w-0">
              <Card className="h-full">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">Standard edition</h3>
                <p className="mt-2 text-sm text-zinc-500">For schools, colleges and most businesses</p>
                <ul className="mt-6 space-y-4 text-base leading-7 text-zinc-300">
                  {EDITION_STANDARD.map((line) => (
                    <li key={line} className={BOX}>
                      {line}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
            <FadeIn delay={0.1} className="min-w-0">
              <Card className="h-full !border-iris/50">
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-white">PQC edition</h3>
                <p className="mt-2 text-sm text-zinc-500">On request, for banks and other long-retention records</p>
                <ul className="mt-6 space-y-4 text-base leading-7 text-zinc-300">
                  {EDITION_PQC.map((line) => (
                    <li key={line} className={BOX}>
                      {line}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-6 text-zinc-500">
            These are standard published algorithms (NIST FIPS 203 and FIPS 204) from an established library; we have
            not invented any. The PQC edition has not yet been reviewed by an outside security firm, and we hold no
            security certification.
          </p>

          <div className="mt-10">
            <Button href={contactHref({ interest: "The PQC edition" })} variant="primary">
              Ask about the PQC edition
            </Button>
          </div>
        </Container>
      </Section>
      <Answers heading="What people ask about FLINT AI DB and the PQC edition" items={AI_DB_ANSWERS} />
    </>
  );
}
