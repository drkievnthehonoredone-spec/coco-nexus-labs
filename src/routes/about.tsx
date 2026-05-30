import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site/Section";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About — CocoSnow" }, { name: "description", content: "What CocoSnow is, why it is premium, and how the scientist partnership works." }] }),
  component: () => (
    <>
      <Section eyebrow="About" title="What is CocoSnow?" intro="A premium base material engineered for longevity scientists. Pure, consistent, and built to be the canvas of the world's most ambitious formulations.">
        <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">CocoSnow is priced from $1,000 because of what goes into it: rigorous extraction, batch-level consistency testing, premium fulfillment, and a vetted community of scientists who depend on its purity.</p>
      </Section>
      <section className="bg-[var(--ice-50)]"><Section eyebrow="Vision" title="Why we exist." intro="To enable scientists to create longevity formulations without operational friction. We handle the base material, the validation, the logistics — they handle the science." /></section>
      <Section eyebrow="Partnership" title="The 50% model." intro="Scientists earn 50% on every validated mix sold. We verify, fulfill, and scale. Payouts are released after the 7-day customer refund window closes." />
    </>
  ),
});