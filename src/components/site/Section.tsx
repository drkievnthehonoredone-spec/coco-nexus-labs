import type { ReactNode } from "react";

export function Section({
  children,
  className = "",
  eyebrow,
  title,
  intro,
  centered = false,
}: {
  children?: ReactNode;
  className?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  centered?: boolean;
}) {
  return (
    <section className={`mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28 ${className}`}>
      {(eyebrow || title || intro) && (
        <div className={`mb-14 max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
          {eyebrow && (
            <div className="mb-4 text-[11px] tracking-luxe text-[var(--ice-700)]">{eyebrow}</div>
          )}
          {title && (
            <h2 className="font-display text-4xl text-foreground md:text-5xl">{title}</h2>
          )}
          {intro && (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">{intro}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}