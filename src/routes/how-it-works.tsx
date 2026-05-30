import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";

const steps = [
  ["01","Buy CocoSnow","Acquire the pure extract base material from $1,000."],
  ["02","Create your formula","Design your custom mix using CocoSnow as the foundation."],
  ["03","Submit for validation","We verify the formulation works and meets our standards."],
  ["04","Go live","Your mix appears on the CocoSnow marketplace."],
  ["05","Customers buy","Real demand from a vetted longevity audience."],
  ["06","Earn commission","50% after the 7-day customer refund window."],
];

export const Route = createFileRoute("/how-it-works")({
  head: () => ({ meta: [{ title: "How it works — CocoSnow" }, { name: "description", content: "From base material to marketplace earnings in six steps." }] }),
  component: () => (
    <Section eyebrow="Process" title="From base material to commission." intro="Six steps from acquiring CocoSnow to earning on every sale of your validated formulation.">
      <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
        {steps.map(([n,t,b]) => (
          <div key={n} className="bg-background p-8">
            <div className="font-display text-3xl text-[var(--ice-300)]">{n}</div>
            <div className="mt-3 font-display text-xl text-foreground">{t}</div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b}</p>
          </div>
        ))}
      </div>
    </Section>
  ),
});