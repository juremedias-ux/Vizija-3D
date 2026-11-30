import { formatCurrencyWhole } from "@/lib/format";

export type QuestionKind = "likert" | "choice" | "select" | "text" | "consent";

export interface Option {
  value: string;
  label: string;
}

export interface Question {
  id: string;
  kind: QuestionKind;
  label: string;
  hint?: string;
  required: boolean;
  options?: Option[];
  maxLength?: number;
}

export interface SurveyStep {
  id: string;
  title: string;
  intro: string;
  questions: Question[];
}

export const LIKERT_OPTIONS: Option[] = [
  { value: "1", label: "Sploh se ne strinjam" },
  { value: "2", label: "Se ne strinjam" },
  { value: "3", label: "Niti niti" },
  { value: "4", label: "Se strinjam" },
  { value: "5", label: "Popolnoma se strinjam" },
];

const likert = (id: string, label: string): Question => ({ id, kind: "likert", label, required: true });

const salaryRanges: Option[] = [
  { value: "", label: "Ne želim navesti" },
  { value: "0-1000", label: `do ${formatCurrencyWhole(1000)}` },
  { value: "1000-1500", label: `${formatCurrencyWhole(1000)} – ${formatCurrencyWhole(1500)}` },
  { value: "1500-2000", label: `${formatCurrencyWhole(1500)} – ${formatCurrencyWhole(2000)}` },
  { value: "2000-3000", label: `${formatCurrencyWhole(2000)} – ${formatCurrencyWhole(3000)}` },
  { value: "3000+", label: `več kot ${formatCurrencyWhole(3000)}` },
];

/** Company options are injected at runtime from the data layer. */
export function buildSurvey(companies: Option[]): SurveyStep[] {
  return [
    {
      id: "zaposlitev",
      title: "O tvoji zaposlitvi",
      intro: "Ti podatki služijo le za razvrščanje ocen. Nikoli jih ne prikažemo skupaj z imenom.",
      questions: [
        { id: "company", kind: "select", label: "Podjetje", required: true, options: [{ value: "", label: "Izberi podjetje …" }, ...companies] },
        {
          id: "status",
          kind: "choice",
          label: "Ali v tem podjetju delaš zdaj?",
          required: true,
          options: [
            { value: "current", label: "Da, delam tam zdaj" },
            { value: "former", label: "Ne več, zaposlitev se je končala v zadnjih 24 mesecih" },
          ],
        },
        {
          id: "tenure",
          kind: "choice",
          label: "Kako dolgo traja oziroma je trajala tvoja zaposlitev?",
          required: true,
          options: [
            { value: "do-6", label: "Manj kot 6 mesecev" },
            { value: "6-12", label: "6–12 mesecev" },
            { value: "1-3", label: "1–3 leta" },
            { value: "3-plus", label: "Več kot 3 leta" },
          ],
        },
        {
          id: "salary",
          kind: "select",
          label: "Okvirna neto mesečna plača",
          hint: "Neobvezno. Uporabimo jo le v združenih statistikah.",
          required: false,
          options: salaryRanges,
        },
      ],
    },
    {
      id: "cas",
      title: "Časovna svoboda",
      intro: "Koliko nadzora imaš nad svojim časom?",
      questions: [
        likert("tf1", "Moj delovni čas je predvidljiv."),
        likert("tf2", "Nadure so izjema in so ustrezno plačane."),
        likert("tf3", "Po koncu delovnika se lahko odklopim."),
        likert("tf4", "Začetek in konec dela lahko prilagodim svojim obveznostim."),
        likert("tf5", "Dopust lahko izkoristim, ko ga potrebujem."),
      ],
    },
    {
      id: "finance",
      title: "Finančna varnost",
      intro: "Ali plača zadošča za normalno življenje?",
      questions: [
        likert("fs1", "Moja plača pokrije običajne življenjske stroške."),
        likert("fs2", "Ob nepričakovanem strošku ne zaidem v finančne težave."),
        likert("fs3", "Glede svoje ekonomske prihodnosti v tem podjetju se počutim varno."),
        {
          id: "fs4",
          kind: "choice",
          label: "Ali je bila tvoja plača v zadnjih 12 mesecih usklajena z rastjo cen?",
          required: true,
          options: [
            { value: "yes", label: "Da, v celoti" },
            { value: "partly", label: "Delno" },
            { value: "no", label: "Ne" },
            { value: "unknown", label: "Ne vem" },
          ],
        },
      ],
    },
    {
      id: "obljube",
      title: "Obljuba proti resničnosti",
      intro: "Primerjaj, kar ti je bilo obljubljeno ob zaposlitvi, s tem, kar doživljaš zdaj.",
      questions: [
        likert("pr1", "Plača se ujema s tem, kar je bilo obljubljeno."),
        likert("pr2", "Moja vloga in naloge se ujemajo z opisom ob zaposlitvi."),
        likert("pr3", "Delovni pogoji so takšni, kot so bili predstavljeni."),
        likert("pr4", "Obljubljene možnosti razvoja in napredovanja se uresničujejo."),
      ],
    },
    {
      id: "vodenje",
      title: "Vodenje in podpora",
      intro: "Kako je organizirano delo okoli tebe?",
      questions: [
        likert("ld1", "Obremenitev je obvladljiva v rednem delovnem času."),
        likert("ld2", "V ekipi je dovolj ljudi za obseg dela."),
        likert("ld3", "Neposredni vodja me podpre, ko to potrebujem."),
        likert("ld4", "Dobro opravljeno delo je opaženo in priznano."),
      ],
    },
    {
      id: "komentar",
      title: "Skupna ocena in komentar",
      intro: "Še zadnji korak. Besedilna polja so neobvezna.",
      questions: [
        {
          id: "overall",
          kind: "choice",
          label: "Kako na splošno ocenjuješ podjetje kot delodajalca?",
          hint: "1 = zelo slabo, 5 = odlično",
          required: true,
          options: ["1", "2", "3", "4", "5"].map((v) => ({ value: v, label: v })),
        },
        {
          id: "recommend",
          kind: "choice",
          label: "Ali podjetje priporočaš prijateljem kot delodajalca?",
          required: true,
          options: [
            { value: "yes", label: "Da" },
            { value: "no", label: "Ne" },
          ],
        },
        { id: "positive", kind: "text", label: "Kaj v podjetju deluje dobro?", hint: "Neobvezno. Ne navajaj imen ali podatkov, ki bi te razkrili.", required: false, maxLength: 500 },
        { id: "negative", kind: "text", label: "Kaj bi bilo treba izboljšati?", hint: "Neobvezno. Ne navajaj imen ali podatkov, ki bi te razkrili.", required: false, maxLength: 500 },
        {
          id: "consent",
          kind: "consent",
          label: "Potrjujem, da ocena temelji na moji izkušnji in ne vsebuje osebnih podatkov.",
          required: true,
        },
      ],
    },
  ];
}
