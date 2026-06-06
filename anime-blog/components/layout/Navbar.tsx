"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { navigation, siteConfig } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-navbar fixed inset-x-0 top-0 z-50 border-b border-archive">
      <div className="site-container flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="site-brand font-display shrink-0 text-lg tracking-[0.12em] sm:text-xl"
          onClick={() => setOpen(false)}
        >
          {siteConfig.title}
        </Link>

        <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="主导航">
          {navigation.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link relative py-6 text-sm tracking-[0.1em] transition-colors ${
                  active ? "text-accent" : "text-[color:var(--muted)] hover:text-[color:var(--foreground)]"
                }`}
              >
                {item.label}
                {active ? (
                  <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[color:var(--accent)]" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <button
            type="button"
            className="nav-menu-button grid size-10 place-items-center lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-label={open ? "关闭菜单" : "打开菜单"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="archive-panel-strong site-container mb-3 grid gap-1 rounded-lg p-3 lg:hidden">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-4 py-3 text-sm tracking-wider hover:bg-[color:var(--accent-soft)] hover:text-[color:var(--accent)]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
