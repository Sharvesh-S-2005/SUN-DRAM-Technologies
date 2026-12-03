import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/motion/FadeIn";

// Wording here must match the underlying records: the funding sanction and the MSME registration certificate.
const ITEMS = [
  {
    label: "Recognition",
    title: "Tamil Nadu Government funded startup",
    body: "SUN-DRAM Technologies has received funding from the Government of Tamil Nadu. That support at an early stage lets us keep building in Coimbatore and put our software in front of the colleges and businesses around us.",
  },
  {
    label: "Registration",
    title: "MSME registered company",
    body: "SUN-DRAM Technologies is registered with the Ministry of Micro, Small and Medium Enterprises, Government of India. Customers and partners deal with a registered Indian enterprise, and we share our registration details on request.",
  },
];

export function RecognitionAndRegistration() {
  return (
    <Section>
      <Container size="xl">
        <FadeIn className="max-w-3xl">
          <Eyebrow>RECOGNITION AND REGISTRATION</Eyebrow>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">Recognition and registration.</h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {ITEMS.map((item, index) => (
            <FadeIn key={item.label} delay={index * 0.1}>
              <Card className="h-full !border-gold/35">
                <p className="text-sm text-gold">{item.label}</p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">{item.title}</h3>
                <p className="mt-4 text-base leading-7 text-zinc-400">{item.body}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </Section>
  );
}
