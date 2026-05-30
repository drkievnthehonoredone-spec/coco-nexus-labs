import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/shop", label: "Shop" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/scientist", label: "Become a Scientist" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link to="/" className="font-display text-2xl tracking-tight text-foreground">
          CocoSnow
        </Link>
        <nav className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-[12px] tracking-luxe text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/shop"
          className="hidden rounded-sm bg-primary px-5 py-2.5 text-[11px] tracking-luxe text-primary-foreground transition-opacity hover:opacity-90 md:inline-block"
        >
          Shop $1,000+
        </Link>
        <button
          aria-label="Menu"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-border/60 bg-background md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm tracking-wide text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/shop"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-sm bg-primary px-4 py-3 text-center text-[11px] tracking-luxe text-primary-foreground"
            >
              Shop $1,000+
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}