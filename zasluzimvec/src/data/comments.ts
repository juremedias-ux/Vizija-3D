import type { Comment } from "@/lib/types";

/**
 * Anonymized, structured demo comments (invented).
 * Written in gender-neutral present tense so the wording does not reveal the author.
 * Companies below the minimum sample size have no published comments.
 */
export const comments: Comment[] = [
  { id: "c01", slug: "oblacni-polz", quarter: "2026-Q3", department: "Razvoj", tenure: "1-3", positive: "Delovni čas je res prilagodljiv, sestanki so kratki in imajo jasen namen.", negative: "Pred večjimi izdajami je pritisk visok, takrat se nadure nabirajo.", recommends: true },
  { id: "c02", slug: "oblacni-polz", quarter: "2026-Q2", department: "Podpora uporabnikom", tenure: "6-12", positive: "Vodja si vzame čas za pogovor in hitro reši težave.", negative: "Napredovanje v podpori je počasnejše kot v razvoju.", recommends: true },
  { id: "c03", slug: "oblacni-polz", quarter: "2026-Q2", department: "Razvoj", tenure: "3-plus", positive: "Plača je bila letos usklajena brez posebnega pregovarjanja.", negative: "Dokumentacija notranjih orodij je pomanjkljiva.", recommends: true },
  { id: "c04", slug: "bistri-jezek", quarter: "2026-Q3", department: "Razvoj", tenure: "1-3", positive: "Majhna ekipa, hitre odločitve in veliko samostojnosti.", negative: "Ob novih projektih ocene časa pogosto niso realne.", recommends: true },
  { id: "c05", slug: "bistri-jezek", quarter: "2026-Q1", department: "Oblikovanje", tenure: "6-12", positive: "Delo od doma je mogoče večino tedna.", negative: "Ob zaposlitvi omenjeno izobraževanje se še ni zgodilo.", recommends: false },
  { id: "c06", slug: "jeklena-sova", quarter: "2026-Q3", department: "Proizvodnja", tenure: "3-plus", positive: "Plača je redna, malica in prevoz sta urejena.", negative: "Izmene se spreminjajo z zelo kratkim rokom.", recommends: false },
  { id: "c07", slug: "jeklena-sova", quarter: "2026-Q2", department: "Vzdrževanje", tenure: "1-3", positive: "Dobri sodelavci, varnost pri delu se jemlje resno.", negative: "Na liniji primanjkuje ljudi, zato je težko dobiti dopust poleti.", recommends: true },
  { id: "c08", slug: "modri-hrosc", quarter: "2026-Q3", department: "Livarna", tenure: "3-plus", positive: "Stabilna zaposlitev in dolgoletni sodelavci.", negative: "Plača že dlje časa ne sledi rasti cen.", recommends: false },
  { id: "c09", slug: "modri-hrosc", quarter: "2026-Q1", department: "Kontrola kakovosti", tenure: "1-3", positive: "Neposreden vodja je pošten in dostopen.", negative: "Nadure so pogoste, izplačilo pa pride z zamikom.", recommends: false },
  { id: "c10", slug: "zeleni-kos", quarter: "2026-Q3", department: "Logistika", tenure: "1-3", positive: "Urnik je znan mesec vnaprej.", negative: "Odločitve pridejo iz tujine in jih lokalno vodstvo težko pojasni.", recommends: true },
  { id: "c11", slug: "zeleni-kos", quarter: "2026-Q2", department: "Proizvodnja", tenure: "6-12", positive: "Uvajanje je dobro organizirano.", negative: "Obljubljeni stimulativni del plače je bil ob zaposlitvi predstavljen višje.", recommends: true },
  { id: "c12", slug: "pisani-metulj", quarter: "2026-Q3", department: "Prodajalna", tenure: "1-3", positive: "Sodelavci v poslovalnici si pomagajo.", negative: "V izmeni je premalo ljudi, odmor pogosto odpade.", recommends: false },
  { id: "c13", slug: "pisani-metulj", quarter: "2026-Q3", department: "Skladišče", tenure: "do-6", positive: "Plača je izplačana točno na dan.", negative: "Urnik izveš šele nekaj dni prej, zato je težko načrtovati življenje.", recommends: false },
  { id: "c14", slug: "pisani-metulj", quarter: "2026-Q2", department: "Prodajalna", tenure: "3-plus", positive: "Možnost premestitve v drugo poslovalnico.", negative: "Ob zaposlitvi je bilo obljubljeno napredovanje, ki ga po treh letih še ni.", recommends: false },
  { id: "c15", slug: "soncnica", quarter: "2026-Q2", department: "Prodajalna", tenure: "1-3", positive: "Domače okolje in razumevanje za družinske obveznosti.", negative: "Plača komaj pokrije stroške najemnine in hrane.", recommends: true },
  { id: "c16", slug: "soncnica", quarter: "2026-Q1", department: "Nabava", tenure: "3-plus", positive: "Jasne naloge in odgovornosti.", negative: "Zastarela informacijska podpora podaljšuje delo.", recommends: true },
  { id: "c17", slug: "rdeca-lisica", quarter: "2026-Q3", department: "Prodaja", tenure: "6-12", positive: "Dober odnos z vodjo in prijazno vzdušje.", negative: "Sobotno delo je obvezno in ni dodatno nagrajeno.", recommends: true },
  { id: "c18", slug: "rdeca-lisica", quarter: "2026-Q1", department: "Skladišče", tenure: "1-3", positive: "Delo je raznoliko.", negative: "Uskladitve plače v zadnjem letu ni bilo.", recommends: false },
  { id: "c19", slug: "tiha-caplja", quarter: "2026-Q3", department: "Zdravstvena nega", tenure: "3-plus", positive: "Smiselno delo s pacienti in strokovni kolegi.", negative: "Kadra je premalo, dežurstva se nabirajo.", recommends: false },
  { id: "c20", slug: "tiha-caplja", quarter: "2026-Q2", department: "Administracija", tenure: "1-3", positive: "Plača je primerljiva z drugimi v regiji.", negative: "Po koncu delovnika pogosto dobimo klice in sporočila.", recommends: false },
  { id: "c21", slug: "srebrna-vidra", quarter: "2026-Q3", department: "Oskrba", tenure: "1-3", positive: "Stanovalci in sodelavci so prijazni.", negative: "Obremenitev je prevelika za število zaposlenih v izmeni.", recommends: false },
  { id: "c22", slug: "srebrna-vidra", quarter: "2026-Q2", department: "Kuhinja", tenure: "3-plus", positive: "Bližina doma in stalna zaposlitev.", negative: "Priznanja za dodatno delo skoraj ni.", recommends: false },
  { id: "c23", slug: "trmasti-bober", quarter: "2026-Q3", department: "Gradbišče", tenure: "3-plus", positive: "Plača je dobra in letos usklajena dvakrat.", negative: "Dolgi dnevi v sezoni in pogosta potovanja.", recommends: true },
  { id: "c24", slug: "trmasti-bober", quarter: "2026-Q1", department: "Projektiva", tenure: "1-3", positive: "Zanimivi projekti in možnost učenja.", negative: "Roki so pogosto nerealni, kar se pozna pri prostem času.", recommends: true },
  { id: "c25", slug: "zlati-krt", quarter: "2026-Q3", department: "Gradbišče", tenure: "1-3", positive: "Ekipa drži skupaj, vodja dela z nami.", negative: "Pozimi je dela manj in s tem tudi plačila.", recommends: true },
  { id: "c26", slug: "zlati-krt", quarter: "2026-Q2", department: "Gradbišče", tenure: "6-12", positive: "Obljube ob zaposlitvi so se uresničile.", negative: "Oprema bi lahko bila novejša.", recommends: true },
  { id: "c27", slug: "hitri-jelen", quarter: "2026-Q3", department: "Skladišče", tenure: "6-12", positive: "Redno plačilo in jasna navodila.", negative: "Izmene se podaljšujejo brez vnaprejšnjega dogovora.", recommends: false },
  { id: "c28", slug: "hitri-jelen", quarter: "2026-Q2", department: "Dispečerstvo", tenure: "1-3", positive: "Dinamično delo in dobri sodelavci.", negative: "Telefon mora biti vklopljen tudi med vikendom.", recommends: false },
  { id: "c29", slug: "vztrajna-mravlja", quarter: "2026-Q3", department: "Vozniki", tenure: "3-plus", positive: "Vozila so vzdrževana, dnevnice so izplačane redno.", negative: "Doma sem le ob koncih tedna.", recommends: true },
  { id: "c30", slug: "vztrajna-mravlja", quarter: "2026-Q1", department: "Administracija", tenure: "1-3", positive: "Prijazno vodstvo.", negative: "Ob zaposlitvi omenjena uskladitev plače je bila manjša od pričakovane.", recommends: false },
  { id: "c31", slug: "varcna-veverica", quarter: "2026-Q3", department: "Informatika", tenure: "1-3", positive: "Plača je bila usklajena z rastjo cen, delo od doma je urejeno.", negative: "Veliko notranjih postopkov upočasni delo.", recommends: true },
  { id: "c32", slug: "varcna-veverica", quarter: "2026-Q2", department: "Poslovalnica", tenure: "3-plus", positive: "Stabilno podjetje z dobrimi ugodnostmi.", negative: "Prodajni cilji so vsako leto višji.", recommends: true },
  { id: "c33", slug: "modra-zelva", quarter: "2026-Q3", department: "Škode", tenure: "1-3", positive: "Urejen delovni čas, nadur skoraj ni.", negative: "Napredovanje je odvisno od odločitev v matični družbi.", recommends: true },
  { id: "c34", slug: "modra-zelva", quarter: "2026-Q1", department: "Prodaja", tenure: "6-12", positive: "Dober program uvajanja.", negative: "Variabilni del plače je težko doseči.", recommends: true },
  { id: "c35", slug: "lacni-medved", quarter: "2026-Q3", department: "Kuhinja", tenure: "1-3", positive: "Lastnik je pošten in pomaga, ko je gužva.", negative: "Delo ob vikendih in praznikih je stalnica.", recommends: true },
  { id: "c36", slug: "lacni-medved", quarter: "2026-Q2", department: "Strežba", tenure: "do-6", positive: "Dobra ekipa.", negative: "Plača brez napitnin ne zadošča za osnovne stroške.", recommends: false },
  { id: "c37", slug: "zaspani-svizec", quarter: "2026-Q3", department: "Recepcija", tenure: "1-3", positive: "Lepo delovno okolje in prijazni gostje.", negative: "Razpored se spreminja iz tedna v teden.", recommends: false },
  { id: "c38", slug: "zaspani-svizec", quarter: "2026-Q2", department: "Strežba", tenure: "6-12", positive: "Brezplačni obroki med izmeno.", negative: "Med sezono je premalo ljudi, dopust ni mogoč.", recommends: false },
];
