import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import companyLogo from "@/assets/_CompanyLogo.png";

type Item = { label: string; to: string; children?: Item[] };

const nav: Array<{ label: string; to?: string; items?: Item[] }> = [
  { label: "Home", to: "/" },
  {
    label: "School Info",
    items: [
      { label: "About Us", to: "/about-us" },
      { label: "Our History", to: "/our-history" },
    ],
  },
  {
    label: "Our Community",
    items: [
      { label: "Events", to: "/events" },
      { label: "Expo 2026", to: "/expo-2026" },
      { label: "Our Calendar", to: "/our-calendar" },
      { label: "Marketing", to: "/marketing" },
      {
        label: "Charity",
        to: "/charity",
        children: [{ label: "Charity Event 1", to: "/charity/event-1" }],
      },
    ],
  },
  {
    label: "Services",
    items: [
      { label: "Tutoring", to: "/tutoring" },
      { label: "Venue Hire", to: "/venue-hire" },
    ],
  },
  {
    label: "Our Schools",
    items: [
      { label: "Schools", to: "/schools" },
      { label: "Extended Learning", to: "/extended-learning" },
    ],
  },
  { label: "ECD Seminar", to: "/ecd-seminar" },
  { label: "Contact Us", to: "/contact-us" },
];

function Dropdown({ label, items }: { label: string; items: Item[] }) {
  const [open, setOpen] = useState(false);
  const [subOpen, setSubOpen] = useState<string | null>(null);
  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => {
        setOpen(false);
        setSubOpen(null);
      }}
    >
      <button className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors">
        {label}
        <ChevronDown className="h-4 w-4" />
      </button>
      {open && (
        <ul className="absolute left-0 top-full min-w-[200px] rounded-xl border border-border bg-popover shadow-xl py-2 z-50">
          {items.map((it) => (
            <li
              key={it.label}
              className="relative"
              onMouseEnter={() => setSubOpen(it.label)}
              onMouseLeave={() => setSubOpen(null)}
            >
              <Link
                to={it.to}
                className="flex items-center justify-between px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
              >
                {it.label}
                {it.children && <ChevronDown className="h-3 w-3 -rotate-90" />}
              </Link>
              {it.children && subOpen === it.label && (
                <ul className="absolute left-full top-0 min-w-[200px] rounded-xl border border-border bg-popover shadow-xl py-2 ml-1">
                  {it.children.map((c) => (
                    <li key={c.label}>
                      <Link
                        to={c.to}
                        className="block px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src={companyLogo}
            alt="Company logo"
            className="h-10 w-10 rounded-full object-cover shadow-md"
          />
          <div className="leading-tight">
            <div className="text-xl font-bold text-primary" style={{ fontFamily: "var(--font-display)" }}>
              Baby Steps
            </div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Early Learning Centre
            </div>
          </div>
        </Link>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) =>
              n.items ? (
                <Dropdown key={n.label} label={n.label} items={n.items} />
              ) : (
                <li key={n.label}>
                  <Link
                    to={n.to!}
                    className="px-3 py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors"
                    activeProps={{ className: "px-3 py-2 text-sm font-semibold text-secondary" }}
                  >
                    {n.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <button
          className="lg:hidden rounded-md p-2 border border-border"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1">
            <div className="h-0.5 w-5 bg-foreground" />
            <div className="h-0.5 w-5 bg-foreground" />
            <div className="h-0.5 w-5 bg-foreground" />
          </div>
        </button>
      </div>

      <div className={cn("lg:hidden border-t border-border", mobileOpen ? "block" : "hidden")}>
        <ul className="px-4 py-2 space-y-1">
          {nav.map((n) => (
            <li key={n.label}>
              {n.to ? (
                <Link to={n.to} className="block py-2 font-semibold" onClick={() => setMobileOpen(false)}>
                  {n.label}
                </Link>
              ) : (
                <details>
                  <summary className="py-2 font-semibold cursor-pointer">{n.label}</summary>
                  <ul className="pl-4 pb-2 space-y-1">
                    {n.items!.map((it) => (
                      <li key={it.label}>
                        <Link to={it.to} className="block py-1 text-sm" onClick={() => setMobileOpen(false)}>
                          {it.label}
                        </Link>
                        {it.children && (
                          <ul className="pl-4 space-y-1">
                            {it.children.map((c) => (
                              <li key={c.label}>
                                <Link
                                  to={c.to}
                                  className="block py-1 text-sm text-muted-foreground"
                                  onClick={() => setMobileOpen(false)}
                                >
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
