export const SITE_NAME = "ZaslužimVeč";
/** Placeholder production URL – replace before deployment. */
export const SITE_URL = "https://zasluzimvec.example";

export const MAIN_NAV = [
  { href: "/lestvica/", label: "Lestvica" },
  { href: "/primerjava/", label: "Primerjava" },
  { href: "/metodologija/", label: "Metodologija" },
  { href: "/za-podjetja/", label: "Za podjetja" },
  { href: "/o-nas/", label: "O nas" },
] as const;

export const LEGAL_NAV = [
  { href: "/pogoji-uporabe/", label: "Pogoji uporabe" },
  { href: "/zasebnost/", label: "Zasebnost" },
  { href: "/piskotki/", label: "Piškotki" },
] as const;

export const SOURCE_PLACEHOLDER = "[VIR – dopolniti]";

/**
 * Search-engine indexing. Off by default because the site shows demo data.
 * Enable at build time with `ALLOW_INDEXING=true npm run build` once real data exists.
 */
export const INDEXING_ENABLED = process.env.ALLOW_INDEXING === "true";
