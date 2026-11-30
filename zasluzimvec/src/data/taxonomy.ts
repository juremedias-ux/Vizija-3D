import type { IndexId, IndustryId, RegionId, SizeId, Tenure } from "@/lib/types";

export const INDUSTRIES: Record<IndustryId, string> = {
  it: "Informacijske tehnologije",
  proizvodnja: "Proizvodnja",
  trgovina: "Trgovina",
  zdravstvo: "Zdravstvo in socialno varstvo",
  gradbenistvo: "Gradbeništvo",
  logistika: "Logistika in promet",
  finance: "Finance in zavarovalništvo",
  gostinstvo: "Gostinstvo in turizem",
};

export const REGIONS: Record<RegionId, string> = {
  pomurska: "Pomurska",
  podravska: "Podravska",
  koroska: "Koroška",
  savinjska: "Savinjska",
  zasavska: "Zasavska",
  posavska: "Posavska",
  jugovzhodna: "Jugovzhodna Slovenija",
  osrednjeslovenska: "Osrednjeslovenska",
  gorenjska: "Gorenjska",
  "primorsko-notranjska": "Primorsko-notranjska",
  goriska: "Goriška",
  "obalno-kraska": "Obalno-kraška",
};

export const SIZES: Record<SizeId, { label: string; range: string }> = {
  mikro: { label: "Mikro", range: "do 9 zaposlenih" },
  malo: { label: "Malo", range: "10–49 zaposlenih" },
  srednje: { label: "Srednje", range: "50–249 zaposlenih" },
  veliko: { label: "Veliko", range: "250 ali več zaposlenih" },
};

export interface IndexMeta {
  id: IndexId;
  name: string;
  shortName: string;
  description: string;
  measures: string[];
}

export const INDICES: Record<IndexId, IndexMeta> = {
  composite: {
    id: "composite",
    name: "Indeks zadovoljstva zaposlenih",
    shortName: "Skupni indeks",
    description:
      "Skupna ocena, izračunana kot utežena povprečna vrednost štirih podindeksov.",
    measures: [
      "Časovna svoboda",
      "Finančna varnost",
      "Obljuba proti resničnosti",
      "Vodenje in podpora",
    ],
  },
  timeFreedom: {
    id: "timeFreedom",
    name: "Indeks časovne svobode",
    shortName: "Časovna svoboda",
    description: "Ali vam delo pusti čas za življenje.",
    measures: [
      "Predvidljiv delovni čas",
      "Nadure in njihovo plačilo",
      "Možnost odklopa po službi",
      "Prilagodljivost",
      "Izraba dopusta",
    ],
  },
  financialSecurity: {
    id: "financialSecurity",
    name: "Indeks finančne varnosti",
    shortName: "Finančna varnost",
    description: "Ali plača zadošča za normalno življenje.",
    measures: [
      "Plača pokrije običajne življenjske stroške",
      "Usklajevanje plač z inflacijo v zadnjih 12 in 24 mesecih",
      "Občutek ekonomske negotovosti",
    ],
  },
  promiseReality: {
    id: "promiseReality",
    name: "Indeks obljube proti resničnosti",
    shortName: "Obljuba proti resničnosti",
    description: "Ali se obljube ob zaposlitvi ujemajo s tem, kar sledi.",
    measures: [
      "Plača",
      "Vloga in naloge",
      "Delovni pogoji",
      "Možnosti razvoja",
    ],
  },
  leadership: {
    id: "leadership",
    name: "Vodenje in podpora",
    shortName: "Vodenje in podpora",
    description: "Ali imate dovolj ljudi, podpore in priznanja.",
    measures: [
      "Obremenjenost",
      "Kadrovska zasedenost",
      "Podpora vodstva",
      "Priznanje za opravljeno delo",
    ],
  },
};

export const TENURES: Record<Tenure, string> = {
  "do-6": "manj kot 6 mesecev",
  "6-12": "6–12 mesecev",
  "1-3": "1–3 leta",
  "3-plus": "več kot 3 leta",
};
