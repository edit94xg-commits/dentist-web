"use client";

import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type NavLink = { href: string; label: string };

export function SiteNav({
  brand,
  links,
  action,
  className,
}: {
  brand: ReactNode;
  links: NavLink[];
  action?: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <header
      className={cn("sticky top-0 z-30 border-b bg-background", className)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto flex min-h-18 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="min-w-0">{brand}</div>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-6 text-sm font-semibold">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-3 hover:underline hover:underline-offset-8">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">{action}</div>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-(--radius-control) border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t lg:hidden">
          <ul className="flex flex-col px-5 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="block py-3 font-semibold" onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
