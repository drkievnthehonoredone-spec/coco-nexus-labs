import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Section } from "@/components/site/Section";

export const Route = createFileRoute("/scientist")({
  head: () => ({
    meta: [
      { title: "Become a Scientist — CocoSnow" },
      { name: "description", content: "Design a CocoSnow formula. Submit. Earn 50% commission on every sale." },
    ],
  }),
  component: Page,
});

function Page() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!f.get("agree")) { toast.error("Please accept the partnership terms."); return; }
    setLoading(true);
    const { error } = await supabase.from("scientist_submissions").insert({
      scientist_name: String(f.get("name")),
      email: String(f.get("email")),
      mix_name: String(f.get("mix_name")),
      benefit_type: String(f.get("benefit_type")),
      description: String(f.get("description")),
      ingredients: String(f.get("ingredients")),
      base_usage: String(f.get("base_usage")),
      target_price: Number(f.get("target_price")),
    });
    setLoading(false);
    if (error) { toast.error("Could not submit. Please try again."); return; }
    setDone(true);
  }

  if (done) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-32 text-center">
        <div className="text-[11px] tracking-luxe text-[var(--ice-700)]">Submitted</div>
        <h1 className="mt-4 font-display text-5xl">Your formula is in review.</h1>
        <p className="mt-4 text-muted-foreground">Validation within 5–7 business days. Check your email for updates.</p>
        <Link to="/marketplace" className="mt-10 inline-block rounded-sm border border-border px-7 py-3.5 text-[11px] tracking-luxe">Browse Other Mixes</Link>
      </section>
    );
  }

  return (
    <>
      <section className="bg-[var(--ice-50)]">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:py-32">
          <div className="text-[11px] tracking-luxe text-[var(--ice-700)]">Become a Scientist</div>
          <h1 className="mt-4 font-display text-5xl text-foreground md:text-6xl">Create Your Formula.</h1>
          <p className="mt-5 text-lg text-muted-foreground">Design. Submit. Earn 50%.</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-4">
            {[["01","Create"],["02","Submit"],["03","Validate"],["04","Sell & Earn"]].map(([n,t]) => (
              <div key={n} className="bg-background p-6 text-left">
                <div className="text-[11px] tracking-luxe text-[var(--ice-700)]">{n}</div>
                <div className="mt-2 font-display text-xl text-foreground">{t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Section eyebrow="Submission" title="Submit your formula.">
        <form onSubmit={onSubmit} className="grid gap-5 md:grid-cols-2">
          <input name="name" required placeholder="Your name" className="rounded-sm border border-border bg-background px-4 py-3 text-sm" />
          <input name="email" type="email" required placeholder="Email" className="rounded-sm border border-border bg-background px-4 py-3 text-sm" />
          <input name="mix_name" required placeholder="Mix name" className="md:col-span-2 rounded-sm border border-border bg-background px-4 py-3 text-sm" />
          <select name="benefit_type" required defaultValue="" className="rounded-sm border border-border bg-background px-4 py-3 text-sm">
            <option value="" disabled>What does it do?</option>
            {["Immortal","Speed","Power","Custom","Other"].map(o => <option key={o}>{o}</option>)}
          </select>
          <input name="target_price" type="number" min="1" step="1" required placeholder="Target price ($)" className="rounded-sm border border-border bg-background px-4 py-3 text-sm" />
          <textarea name="description" required rows={4} placeholder="Description of effects / benefits" className="md:col-span-2 rounded-sm border border-border bg-background px-4 py-3 text-sm" />
          <textarea name="ingredients" required rows={3} placeholder="Ingredients list" className="md:col-span-2 rounded-sm border border-border bg-background px-4 py-3 text-sm" />
          <textarea name="base_usage" required rows={3} placeholder="How you used CocoSnow base material" className="md:col-span-2 rounded-sm border border-border bg-background px-4 py-3 text-sm" />
          <label className="md:col-span-2 flex items-start gap-3 text-sm text-muted-foreground">
            <input type="checkbox" name="agree" className="mt-1" />
            I accept the 50% commission model and the 7-day refund terms.
          </label>
          <button disabled={loading} className="md:col-span-2 rounded-sm bg-primary px-7 py-3.5 text-[11px] tracking-luxe text-primary-foreground disabled:opacity-60">{loading?"Submitting…":"Submit Formula"}</button>
        </form>
      </Section>
    </>
  );
}