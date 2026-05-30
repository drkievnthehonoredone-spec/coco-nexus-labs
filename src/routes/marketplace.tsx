import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "Marketplace — Validated Mixes | CocoSnow" },
      { name: "description", content: "Browse validated CocoSnow formulations from longevity scientists." },
    ],
  }),
  component: Marketplace,
});

type Mix = {
  id: string;
  mix_name: string;
  scientist_name: string;
  benefit_type: string;
  short_description: string;
  price: number;
};

const filters = ["All", "Immortal", "Speed", "Power", "Custom"] as const;

function Marketplace() {
  const [mixes, setMixes] = useState<Mix[]>([]);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [q, setQ] = useState("");

  useEffect(() => {
    supabase
      .from("approved_mixes")
      .select("id,mix_name,scientist_name,benefit_type,short_description,price")
      .order("sales_count", { ascending: false })
      .then(({ data, error }) => {
        if (error) toast.error("Could not load mixes.");
        else setMixes((data as Mix[]) ?? []);
      });
  }, []);

  const filtered = useMemo(
    () =>
      mixes.filter(
        (m) =>
          (filter === "All" || m.benefit_type === filter) &&
          (q === "" || m.mix_name.toLowerCase().includes(q.toLowerCase())),
      ),
    [mixes, filter, q],
  );

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <div className="text-[11px] tracking-luxe text-[var(--ice-700)]">Marketplace</div>
      <h1 className="mt-3 font-display text-5xl text-foreground">Validated Mixes.</h1>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Every formulation here is built on CocoSnow base material and verified by our team.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-sm border px-4 py-2 text-[11px] tracking-luxe transition-colors ${
              filter === f
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            {f}
          </button>
        ))}
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search mixes…"
          className="ml-auto w-full rounded-sm border border-border bg-background px-4 py-2 text-sm md:w-64"
        />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => (
          <article
            key={m.id}
            className="group flex flex-col rounded-sm border border-border bg-background p-7 transition-shadow hover:shadow-[var(--shadow-card)]"
          >
            <div className="text-[10px] tracking-luxe text-[var(--ice-700)]">{m.benefit_type}</div>
            <h2 className="mt-3 font-display text-2xl text-foreground">{m.mix_name}</h2>
            <div className="mt-1 text-xs text-muted-foreground">by {m.scientist_name}</div>
            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {m.short_description}
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
              <div className="font-display text-xl">${Number(m.price).toLocaleString()}</div>
              <button className="rounded-sm bg-primary px-4 py-2 text-[10px] tracking-luxe text-primary-foreground hover:opacity-90">
                Add to Cart
              </button>
            </div>
          </article>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full py-20 text-center text-muted-foreground">No mixes match.</div>
        )}
      </div>
    </section>
  );
}