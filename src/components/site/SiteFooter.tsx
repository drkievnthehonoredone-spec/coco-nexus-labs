import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-[var(--ice-50)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4 lg:px-10">
        <div className="md:col-span-2">
          <div className="font-display text-2xl text-foreground">CocoSnow</div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Premium base material for the world&apos;s most ambitious longevity scientists.
            Engineered. Validated. Timeless.
          </p>
        </div>
        <div>
          <div className="mb-4 text-[11px] tracking-luxe text-muted-foreground">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop" className="hover:text-foreground text-muted-foreground">Shop</Link></li>
            <li><Link to="/marketplace" className="hover:text-foreground text-muted-foreground">Marketplace</Link></li>
            <li><Link to="/scientist" className="hover:text-foreground text-muted-foreground">Become a Scientist</Link></li>
            <li><Link to="/how-it-works" className="hover:text-foreground text-muted-foreground">How it works</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-4 text-[11px] tracking-luxe text-muted-foreground">Company</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-foreground text-muted-foreground">About</Link></li>
            <li><Link to="/faq" className="hover:text-foreground text-muted-foreground">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-foreground text-muted-foreground">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted-foreground md:flex-row lg:px-10">
          <div>© {new Date().getFullYear()} CocoSnow. All rights reserved.</div>
          <div className="tracking-luxe">Engineered for Longevity</div>
        </div>
      </div>
    </footer>
  );
}