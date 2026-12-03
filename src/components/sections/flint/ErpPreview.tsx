import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { demoHref } from "@/content/samples";

const PAGES = ["Admissions", "Fee collection", "Attendance", "Exam cell", "Faculty"];

export function ErpPreview() {
  return (
    <Section id="erp" className="scroll-mt-24">
      <Container size="xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <Eyebrow>ERP DESIGN PREVIEW</Eyebrow>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Preview an ERP built around your organisation.
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Describe your organisation, the people who will use the system and the pages they need. FLINT produces
              a visual design for your review. After you approve the design, our team discusses changes, scope,
              hosting, cost and delivery with you.
            </p>
            <div className="mt-8">
              <Button href={demoHref("I would like to discuss an ERP design for my organisation.")} variant="primary">
                Discuss an ERP design
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="min-w-0">
            <Card className="!p-6 sm:!p-8">
              <p className="text-sm text-zinc-500">An example description</p>
              <p className="mt-3 text-lg leading-7 text-cyan-100">
                &ldquo;Example College of Engineering has 1,800 students. The office, class tutors and the exam cell
                will use the system. We need pages for admissions, fee collection, attendance, the exam cell and
                faculty.&rdquo;
              </p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm text-zinc-500">Pages the design preview would show for Example College of Engineering</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {PAGES.map((page) => (
                    <li key={page} className="rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 text-sm text-zinc-200">
                      {page}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-6 text-zinc-400">
                  The college here is a made-up example. A design preview is a drawing for review, not a
                  working system.
                </p>
              </div>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
