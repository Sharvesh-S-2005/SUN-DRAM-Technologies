import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/motion/FadeIn";

const JUMP_LINKS = [
  { label: "What you can ask", href: "#ask" },
  { label: "Data connections", href: "#data" },
  { label: "How checks work", href: "#checks" },
  { label: "ERP design preview", href: "#erp" },
];

export function FlintHeader() {
  return (
    <Section className="pb-12 pt-20">
      <Container size="xl">
        <FadeIn className="max-w-4xl">
          <Eyebrow>FLINT</Eyebrow>
          <h1 className="mt-4 text-5xl font-semibold tracking-[-0.04em] text-white sm:text-6xl">
            From a plain-language instruction to a report you can use.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            FLINT works with the records your organisation supplies. Ask it to find, compare, group, assign, schedule
            or forecast. Each result includes a short explanation of how FLINT understood the request.
          </p>
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-2">
            {JUMP_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/10 px-5 py-2 text-sm text-zinc-300 transition hover:border-cyan-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </FadeIn>
      </Container>
    </Section>
  );
}
