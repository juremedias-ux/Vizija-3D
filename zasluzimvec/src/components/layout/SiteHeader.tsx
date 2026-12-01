"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { MAIN_NAV } from "@/lib/site";
import { buttonSmall, cx } from "@/lib/ui";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigation.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  return (
    <header className="border-b border-line-soft bg-surface">
      <div className="container-page flex h-14 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-sm">
            {MAIN_NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "transition-colors hover:text-fg",
                      active ? "font-semibold text-fg" : "text-fg-muted",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Link href="/oceni/" className={buttonSmall}>
              Oceni delodajalca
            </Link>
          </span>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-pill text-fg hover:bg-surface-alt lg:hidden"
            aria-expanded={open}
            aria-controls="mobilni-meni"
            aria-label={open ? "Zapri meni" : "Odpri meni"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </div>
      <nav
        id="mobilni-meni"
        aria-label="Mobilna navigacija"
        hidden={!open}
        className="border-t border-line-soft lg:hidden"
      >
        <ul className="container-page flex flex-col py-2">
          {MAIN_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className="flex min-h-12 items-center text-lg font-medium text-fg"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="py-3 sm:hidden">
            <Link href="/oceni/" className={buttonSmall}>
              Oceni delodajalca
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
