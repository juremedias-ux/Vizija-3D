import Link from "next/link";
import { buttonSmall } from "@/lib/ui";

export interface LocalNavLink {
  href: string;
  label: string;
}

/** Sticky glass secondary navigation: page title, section links, primary CTA. */
export function LocalNav({
  title,
  links = [],
  showCta = true,
}: {
  title: string;
  links?: LocalNavLink[];
  showCta?: boolean;
}) {
  return (
    <div className="glass sticky top-0 z-40 border-b border-line-soft">
      <div className="container-page flex h-13 items-center gap-4">
        <p
          className={`${links.length > 0 ? "hidden sm:block" : ""} min-w-0 shrink-0 truncate text-[1.05rem] font-semibold tracking-tight`}
        >{title}</p>
        {links.length > 0 && (
          <nav aria-label={`Razdelki strani: ${title}`} className="min-w-0 flex-1">
            <ul className="flex items-center gap-5 overflow-x-auto md:justify-end whitespace-nowrap text-[0.8rem] text-fg-muted [scrollbar-width:none]">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-flex min-h-11 items-center hover:text-fg">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {links.length === 0 && <span className="flex-1" />}
        {showCta && (
          <span className="hidden shrink-0 md:block">
            <Link href="/oceni/" className={buttonSmall}>
              Oceni delodajalca
            </Link>
          </span>
        )}
      </div>
    </div>
  );
}
