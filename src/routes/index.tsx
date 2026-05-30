import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import heroImg from "@/assets/can_you_make_that_colone_202605292201.jpeg";
import { Section } from "@/components/site/Section";
import { FlaskConical, TestTube, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CocoSnow — Base Material for Longevity Scientists" },
      { name: "description", content: "The foundation for Immortal, Speed, Power, and unlimited custom longevity formulations. Engineered for scientists who demand precision." },
      { property: "og:title", content: "CocoSnow — Base Material for Longevity Scientists" },
      { property: "og:description", content: "Pure extract base material. Engineered. Validated. Timeless." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-28">
          <div>
            <div className="mb-6 text-[11px] tracking-luxe text-[var(--ice-700)]">
              Pure Extract · Est. for Longevity
            </div>
            <h1 className="font-display text-5xl leading-[1.05] text-foreground md:text-7xl">
              CocoSnow
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Base material for longevity scientists. The foundation for
              Immortal, Speed, Power, and unlimited custom formulations.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/shop"
                className="rounded-sm bg-primary px-7 py-3.5 text-[11px] tracking-luxe text-primary-foreground transition-opacity hover:opacity-90"
              >
                Shop Base Material — $1,000+
              </Link>
              <Link
                to="/scientist"
                className="rounded-sm border border-border bg-background px-7 py-3.5 text-[11px] tracking-luxe text-foreground transition-colors hover:bg-[var(--ice-50)]"
              >
                Become a Scientist
              </Link>
              <Link
                to="/marketplace"
                className="text-[11px] tracking-luxe text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Browse Mixes →
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-full bg-[var(--ice-100)] blur-3xl" />
            <img
              src={heroImg}
              alt="CocoSnow base material bottle on ice"
              width={1536}
              height={1152}
              className="w-full rounded-sm shadow-[var(--shadow-luxe)]"
            />
          </div>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <Section
        eyebrow="Why CocoSnow"
        title="A foundation, not a formula."
        intro="We make the base. Scientists make the science. Together, longevity becomes engineered."
      >
        <div className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {[
            {
              icon: FlaskConical,
              title: "Premium Base Material",
              body: "Pure CocoSnow extract. From $1,000. The starting point scientists trust.",
            },
            {
              icon: TestTube,
              title: "Scientist Partnership",
              body: "Create. Submit. Earn 50% commission on every validated formulation.",
            },
            {
              icon: ShieldCheck,
              title: "Validated & Scaled",
              body: "Rigorous vetting. Premium fulfillment. From laboratory to marketplace.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="bg-background p-10">
              <Icon className="h-6 w-6 stroke-[1.25] text-[var(--ice-700)]" />
              <h3 className="mt-6 font-display text-2xl text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <section className="bg-[var(--ice-50)]">
        <Section eyebrow="From the Lab" title="Scientists choose CocoSnow." centered>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "The cleanest base I have measured. CocoSnow lets the formulation speak for itself.",
                name: "Dr. Lena Aoki",
                mix: "Aether-9",
              },
              {
                quote:
                  "Velox Pure would not exist without this base. It is the only material I trust at scale.",
                name: "Marcus Holloway",
                mix: "Velox Pure",
              },
              {
                quote:
                  "Consistent batch after batch. That alone justifies the price several times over.",
                name: "Dr. Sana Reyes",
                mix: "Iron Halo",
              },
            ].map((t) => (
              <figure
                key={t.name}
                className="rounded-sm border border-border bg-background p-8 text-left shadow-[var(--shadow-card)]"
              >
                <blockquote className="font-display text-xl leading-snug text-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6">
                  <div className="text-sm font-medium text-foreground">{t.name}</div>
                  <div className="text-xs tracking-luxe text-muted-foreground">{t.mix}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      </section>

      {/* CTA STRIP */}
      <Section className="text-center" centered>
        <h2 className="font-display text-4xl text-foreground md:text-5xl">
          Begin your formulation.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
          Acquire the base material, design your formula, and let CocoSnow take it to market.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/shop"
            className="rounded-sm bg-primary px-7 py-3.5 text-[11px] tracking-luxe text-primary-foreground hover:opacity-90"
          >
            Shop Base Material
          </Link>
          <Link
            to="/how-it-works"
            className="rounded-sm border border-border px-7 py-3.5 text-[11px] tracking-luxe text-foreground hover:bg-[var(--ice-50)]"
          >
            How it works
          </Link>
        </div>
      </Section>
    </>
  );
}
