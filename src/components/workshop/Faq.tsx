import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Does my child need prior coding experience?",
    a: "No experience needed. The curriculum starts from absolute basics and ramps up gradually — perfect for first-time learners aged 9–14.",
  },
  {
    q: "What hardware or software is required?",
    a: "A laptop or desktop with a stable internet connection and a webcam is enough. All robotics simulations and AI tools run in the browser; optional hardware kits are recommended but not mandatory.",
  },
  {
    q: "How are the live sessions scheduled?",
    a: "Sessions run on weekends in 90-minute blocks, with all recordings, slides, and project assets shared after class. Doubt-clearing happens daily over a private Discord channel.",
  },
  {
    q: "Will my child receive a certificate?",
    a: "Yes. Every student who completes the capstone project receives a verifiable certificate of completion along with personalised feedback.",
  },
];

export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold sm:text-4xl">Frequently asked</h2>
        <p className="mt-3 text-muted-foreground">Quick answers for parents and guardians.</p>
      </div>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="rounded-2xl border border-border/70 bg-card px-5 shadow-[var(--shadow-soft)]"
          >
            <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
