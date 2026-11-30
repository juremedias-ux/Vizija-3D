import type { MetadataRoute } from "next";
import { getCompanySlugs } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const STATIC_ROUTES = [
  "",
  "lestvica/",
  "primerjava/",
  "oceni/",
  "metodologija/",
  "za-podjetja/",
  "o-nas/",
  "pogoji-uporabe/",
  "zasebnost/",
  "piskotki/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_ROUTES.map((path) => ({ url: `${SITE_URL}/${path}` })),
    ...getCompanySlugs().map((slug) => ({ url: `${SITE_URL}/podjetje/${slug}/` })),
  ];
}
