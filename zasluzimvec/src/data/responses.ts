import type { CompanyResponse } from "@/lib/types";

/** Official company responses (demo). Companies can reply, never edit or delete ratings. */
export const responses: CompanyResponse[] = [
  {
    slug: "oblacni-polz",
    author: "Kadrovska služba",
    publishedAt: "2026-10-12",
    text: "Hvala za odkrite ocene. Pred večjimi izdajami bomo v prihodnjem letu načrtovali dodatne kadrovske okrepitve, da zmanjšamo nadure. Napredovanje v podpori uporabnikom bomo uredili s preglednim kariernim načrtom.",
  },
  {
    slug: "jeklena-sova",
    author: "Uprava",
    publishedAt: "2026-09-30",
    text: "Spremembe izmen so bile letos posledica nepredvidenih naročil. Od januarja bomo razpored objavljali najmanj dva tedna vnaprej. Za poletne mesece zaposlujemo dodatne sodelavce v proizvodnji.",
  },
  {
    slug: "zeleni-kos",
    author: "Vodstvo slovenske enote",
    publishedAt: "2026-10-05",
    text: "Pripombe o komunikaciji odločitev jemljemo resno. Uvedli smo mesečna srečanja, na katerih lokalno vodstvo pojasni ključne odločitve skupine. Pogoje stimulacije bomo v pogodbah opisali natančneje.",
  },
  {
    slug: "pisani-metulj",
    author: "Služba za odnose z zaposlenimi",
    publishedAt: "2026-11-02",
    text: "Zavedamo se kadrovske stiske v poslovalnicah. V letu 2027 načrtujemo zaposlovanje in objavo urnikov tri tedne vnaprej. Vabimo zaposlene, da predloge posredujejo prek notranjega anonimnega kanala.",
  },
  {
    slug: "varcna-veverica",
    author: "Kadrovska služba",
    publishedAt: "2026-10-20",
    text: "Veseli nas, da zaposleni prepoznavajo usklajevanje plač. Notranje postopke bomo poenostavili v okviru projekta digitalizacije, ki se začne v prvem četrtletju 2027.",
  },
];
