import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const qa = [
  ["What is CocoSnow?","Premium base material for longevity formulations. Pure, tested, and built for serious scientists."],
  ["Why $1,000+?","Quality assurance, rigorous testing, scientist vetting, and premium fulfillment."],
  ["How do I become a scientist?","Buy CocoSnow, create your mix, submit for validation, then start earning 50% commission."],
  ["How does the 50% commission work?","You create and submit. We validate, sell, and operate. You receive 50% of every sale."],
  ["When do I get paid?","7 days after sale (when the customer refund window closes), then in weekly or monthly payouts."],
  ["Is there a refund period?","Yes — 7 days for customers. Commission is paid only after that window closes."],
  ["What if my mix is not validated?","We provide detailed feedback so you can refine and resubmit."],
];

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — CocoSnow" }, { name: "description", content: "Answers about CocoSnow base material, the scientist program, and payouts." }] }),
  component: () => (
    <Section eyebrow="FAQ" title="Frequently asked.">
      <Accordion type="single" collapsible className="max-w-3xl">
        {qa.map(([q,a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="text-left font-display text-lg">{q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  ),
});