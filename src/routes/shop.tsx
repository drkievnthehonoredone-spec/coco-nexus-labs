import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import productImg from "@/assets/cocosnow-product.jpg";
import { Check } from "lucide-react";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — CocoSnow Base Material" },
      { name: "description", content: "Acquire CocoSnow pure extract base material. From $1,000." },
    ],
  }),
  component: Shop,
});

const UNIT_PRICE = 1000;

function Shop() {
  const [qty, setQty] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState<"product" | "checkout">("product");
  const total = UNIT_PRICE * qty;

  async function onCheckout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setLoading(true);
    const { error } = await supabase.from("orders").insert({
      customer_name: String(f.get("name") || ""),
      customer_email: String(f.get("email") || ""),
      customer_phone: String(f.get("phone") || ""),
      delivery_address: String(f.get("address") || ""),
      product_type: "base_material",
      product_name: "CocoSnow Pure Extract Base Material",
      quantity: qty,
      unit_price: UNIT_PRICE,
      total_price: total,
    });
    setLoading(false);
    if (error) { toast.error("Could not place order. Please try again."); return; }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="mx-auto max-w-2xl px-6 py-32 text-center">
        <div className="text-[11px] tracking-luxe text-[var(--ice-700)]">Order Confirmed</div>
        <h1 className="mt-4 font-display text-5xl">Thank you.</h1>
        <p className="mt-4 text-muted-foreground">
          Confirmation sent to your email. Expected delivery within 5–7 business days.
        </p>
        <Link to="/" className="mt-10 inline-block rounded-sm bg-primary px-7 py-3.5 text-[11px] tracking-luxe text-primary-foreground">Return Home</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
      <div className="rounded-sm bg-[var(--ice-50)] p-10">
        <img src={productImg} alt="CocoSnow base material" width={1024} height={1280} loading="lazy" className="mx-auto w-full max-w-md" />
      </div>
      <div>
        <div className="text-[11px] tracking-luxe text-[var(--ice-700)]">Base Material</div>
        <h1 className="mt-3 font-display text-5xl text-foreground">CocoSnow</h1>
        <p className="mt-2 text-muted-foreground">Pure Extract — for longevity scientists.</p>
        <div className="mt-8 font-display text-4xl text-foreground">${UNIT_PRICE.toLocaleString()}<span className="text-lg text-muted-foreground">+</span></div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          The foundation for longevity formulations. Created for scientists who demand precision.
        </p>
        <ul className="mt-8 space-y-3 text-sm">
          {["For Immortal formulations","For Speed formulations","For Power formulations","For Custom formulations"].map((b) => (
            <li key={b} className="flex items-center gap-3 text-foreground"><Check className="h-4 w-4 text-[var(--ice-700)]" />{b}</li>
          ))}
        </ul>

        {stage === "product" ? (
          <div className="mt-10 flex items-center gap-4">
            <div className="flex items-center rounded-sm border border-border">
              <button type="button" className="px-4 py-3 text-lg" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <div className="w-10 text-center">{qty}</div>
              <button type="button" className="px-4 py-3 text-lg" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <button onClick={() => setStage("checkout")} className="rounded-sm bg-primary px-7 py-3.5 text-[11px] tracking-luxe text-primary-foreground hover:opacity-90">Add to Cart — ${total.toLocaleString()}</button>
          </div>
        ) : (
          <form onSubmit={onCheckout} className="mt-10 space-y-4">
            <div className="rounded-sm border border-border bg-[var(--ice-50)] p-4 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">CocoSnow × {qty}</span><span>${total.toLocaleString()}</span></div>
              <div className="mt-2 flex justify-between border-t border-border pt-2 font-display text-lg"><span>Total</span><span>${total.toLocaleString()}</span></div>
            </div>
            {["name","email","phone","address"].map((k) => (
              <input key={k} name={k} required={k!=="phone"} type={k==="email"?"email":"text"} placeholder={k[0].toUpperCase()+k.slice(1)} className="w-full rounded-sm border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none" />
            ))}
            <p className="text-xs text-muted-foreground">Delivery in 5–7 business days.</p>
            <button disabled={loading} className="w-full rounded-sm bg-primary px-7 py-3.5 text-[11px] tracking-luxe text-primary-foreground disabled:opacity-60">{loading?"Processing…":"Place Order"}</button>
          </form>
        )}
      </div>
    </section>
  );
}