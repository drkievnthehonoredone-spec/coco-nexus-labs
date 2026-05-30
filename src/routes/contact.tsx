import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Section } from "@/components/site/Section";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — CocoSnow" }, { name: "description", content: "Reach the CocoSnow team for partnership, support, or other inquiries." }] }),
  component: Contact,
});

function Contact() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setLoading(true);
    const { error } = await supabase.from("contact_messages").insert({
      name: String(f.get("name")),
      email: String(f.get("email")),
      topic: String(f.get("topic") || ""),
      message: String(f.get("message")),
    });
    setLoading(false);
    if (error) { toast.error("Could not send. Please try again."); return; }
    setDone(true);
  }
  if (done) return (
    <section className="mx-auto max-w-2xl px-6 py-32 text-center">
      <div className="text-[11px] tracking-luxe text-[var(--ice-700)]">Received</div>
      <h1 className="mt-4 font-display text-5xl">We will be in touch.</h1>
    </section>
  );
  return (
    <Section eyebrow="Contact" title="Reach the team.">
      <form onSubmit={onSubmit} className="grid max-w-2xl gap-4">
        <input name="name" required placeholder="Name" className="rounded-sm border border-border bg-background px-4 py-3 text-sm" />
        <input name="email" type="email" required placeholder="Email" className="rounded-sm border border-border bg-background px-4 py-3 text-sm" />
        <select name="topic" defaultValue="" className="rounded-sm border border-border bg-background px-4 py-3 text-sm">
          <option value="">Topic (optional)</option>
          <option>Partner Inquiry</option>
          <option>Customer Support</option>
          <option>Other</option>
        </select>
        <textarea name="message" required rows={6} placeholder="Message" className="rounded-sm border border-border bg-background px-4 py-3 text-sm" />
        <button disabled={loading} className="rounded-sm bg-primary px-7 py-3.5 text-[11px] tracking-luxe text-primary-foreground disabled:opacity-60 justify-self-start">{loading?"Sending…":"Send Message"}</button>
      </form>
    </Section>
  );
}