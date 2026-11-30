# ZaslužimVeč – prototip

Frontend prototip platforme, ki meri in javno primerja **zadovoljstvo zaposlenih** po podjetjih. Vsi podatki so izmišljeni (demo). Prototip nima zaledja, baze, prijave, analitike ali omrežnih klicev.

## Zagon

Zahteve: Node.js 22 ali novejši. Vsi ukazi se izvajajo v mapi `zasluzimvec/`.

```bash
cd zasluzimvec
```

```bash
npm install
```

```bash
npm run dev
```

Razvojni strežnik: http://localhost:3000

### Skripte

| Ukaz | Namen |
| --- | --- |
| `npm run dev` | razvojni strežnik |
| `npm run lint` | ESLint, brez dovoljenih opozoril (`--max-warnings=0`) |
| `npm run typecheck` | preverjanje tipov (`tsc --noEmit`) |
| `npm run build` | statični izvoz v mapo `out/` (`output: "export"`) |
| `npm start` | lokalni ogled mape `out/` (`npx serve out`) |

Mapo `out/` je mogoče objaviti na katerem koli statičnem gostovanju.

Gradnja prenese pisavo Inter z Google Fonts (`next/font`) in jo vključi v izvoz; obiskovalčev brskalnik nato ne pošilja zahtev Googlu. Next.js med gradnjo pošilja anonimno telemetrijo; izklop: `npx next telemetry disable`.

Indeksiranje v iskalnikih je privzeto izklopljeno (`noindex`, `robots.txt` z `Disallow: /`), ker stran prikazuje demo podatke. Vklop ob gradnji:

```bash
ALLOW_INDEXING=true npm run build
```

## Struktura

```
zasluzimvec/
├─ CLAUDE.md                 konvencije projekta (sklad, jezik, oblikovni žetoni)
├─ src/app/                  strani (App Router), ena mapa na slovenski URL
│  ├─ page.tsx               /             prva stran (scrollytelling)
│  ├─ lestvica/              /lestvica     lestvica s filtri, iskanjem, razvrščanjem
│  ├─ podjetje/[slug]/       /podjetje/…   profil podjetja (20 statičnih strani)
│  ├─ primerjava/            /primerjava   primerjava do 3 podjetij (?p=a,b,c)
│  ├─ oceni/                 /oceni        vprašalnik v 6 korakih
│  ├─ metodologija/, za-podjetja/, o-nas/, pogoji-uporabe/, zasebnost/, piskotki/
│  ├─ not-found.tsx          stran 404
│  ├─ sitemap.ts, robots.ts, icon.svg
│  └─ globals.css            oblikovni žetoni (Tailwind v4 @theme)
├─ src/components/           komponente za večkratno uporabo
│  ├─ layout/                glava, lokalna navigacija, noga, pasica DEMO
│  ├─ landing/               razdelki prve strani
│  ├─ charts/                grafi (Recharts, naložijo se šele ob prikazu)
│  ├─ company/, compare/, rankings/, survey/
│  └─ ScoreRing, ScoreBadge, IndexCard, CompanyCard, FilterBar, StickySection,
│     CountUpNumber, Reveal, DemoBadge, ForeignEmployerBadge, Accordion …
├─ src/content/              besedila (pogosta vprašanja, vprašalnik)
├─ src/data/                 demo podatki (tipizirani)
│  ├─ companies.ts           20 izmišljenih podjetij
│  ├─ aggregates.ts          združene ocene, porazdelitve, razčlenitve
│  ├─ trends.ts              24-mesečni trendi in NADOMESTNA inflacijska črta
│  ├─ comments.ts, responses.ts, taxonomy.ts, seed.ts
└─ src/lib/
   ├─ types.ts               domenski tipi
   ├─ scoring.ts             skupni indeks, uteži, prag 5 ocen
   ├─ data.ts                plast za dostop do podatkov
   ├─ format.ts              Intl sl-SI (1.234,56 €; 30. 11. 2026)
   └─ ui.ts, site.ts, usePrefersReducedMotion.ts
```

## Zamenjava demo podatkov

1. Strani in komponente berejo podatke **samo** prek `src/lib/data.ts` (`getCompanies`, `getCompany`, `getRanking`, `getTrend`, `getComments`, `getCompanyResponse`, `getInflationPlaceholder`).
2. Za pravi API zamenjajte statične uvoze v `data.ts` s klici `fetch` in ohranite vrnjene tipe iz `src/lib/types.ts`. Ker morajo strani ob statičnem izvozu podatke dobiti med gradnjo, funkcije postanejo `async`, strani pa jih pokličejo z `await` (strežniške komponente to podpirajo).
3. Izračun skupnega indeksa (`computeCompositeIndex` v `src/lib/scoring.ts`) je čista funkcija brez odvisnosti in jo je mogoče prenesti v zaledje nespremenjeno.
4. `inflationPlaceholder` v `src/data/trends.ts` zamenjajte z uradno serijo in posodobite oznako vira.
5. Za podjetja, registrirana izven Slovenije, izpolnite `registration.source` in `registration.verifiedAt`; dokler sta `null`, se prikaže »[VIR – dopolniti]« in »[datum – dopolniti]«.
6. `SITE_URL` v `src/lib/site.ts` nastavite na produkcijski naslov.
7. Odstranite pasico `DemoBanner` iz `src/app/layout.tsx` in oznake `DemoBadge`, ko podatki niso več demo.

## Preverjanje kakovosti (stanje ob oddaji)

- `npm run lint`: 0 napak, 0 opozoril. `tsc --noEmit`: 0 napak. `npm run build`: uspešen statični izvoz (35 strani).
- axe-core (WCAG 2.0/2.1/2.2 A in AA ter best-practice) na 13 straneh: brez kršitev.
- Lighthouse (mobilna emulacija, lokalni statični strežnik, gradnja z `ALLOW_INDEXING=true`) na `/`, `/lestvica`, `/podjetje/oblacni-polz`, `/oceni`, `/primerjava`, `/metodologija`: zmogljivost 92–96, dostopnost 100, najboljše prakse 100, SEO 100. Pri privzeti gradnji (`noindex`) je SEO 66, ker Lighthouse kaznuje prepoved indeksiranja.
- Brez vodoravnega drsenja pri 375, 768, 1280 in 1920 px.

## Zahteva pravni pregled

- Oznaka **»Delodajalec registriran izven Slovenije«**: besedilo, vir podatka, postopek preverjanja in popravkov. Oznaka je zgolj dejstvena in ne sme nakazovati izogibanja davkom ali nezakonitega ravnanja.
- Strani `/pogoji-uporabe`, `/zasebnost`, `/piskotki` in `/o-nas` (označene kot osnutek).
- Pravila objave ocen in komentarjev, moderacija, postopek prijave nezakonite vsebine.
- Pravica podjetij do odziva (`/za-podjetja`) in prevzem profila.
- Objava imen podjetij ob ocenah zaposlenih (varstvo poslovnega ugleda) in navajanje uradne inflacije.

## Odločitve

- **Lokacija:** repozitorij že vsebuje drugo aplikacijo (Vizija 3D), zato je prototip v ločeni mapi `zasluzimvec/` z lastnimi odvisnostmi. Korenski `tsconfig.json` in `eslint.config.mjs` to mapo izključujeta.
- **Skupni indeks** je uteženo povprečje štirih podindeksov: finančna varnost 30 %, časovna svoboda 25 %, vodenje in podpora 25 %, obljuba proti resničnosti 20 %. Uteži so začetni predlog.
- **Prag 5 ocen:** pod pragom se ne prikažejo rezultat, porazdelitev, trend in komentarji. Demo podjetji pod pragom: Kodni Galeb (3 ocene) in Laboratorij Bela Štorklja (4 ocene).
- **Demo podatki:** razčlenitve, porazdelitve in trendi so izpeljani iz ročno vnesenih vrednosti z determinističnim generatorjem (`src/data/seed.ts`), zato so ob vsaki gradnji enaki.
- **Inflacija:** nadomestna izmišljena krivulja z oznako »Inflacija (DEMO – vir: SURS, dopolniti)«; prikazana na isti osi (%) kot usklajevanje plač, nikoli na drugi osi.
- **Velike številke na prvi strani** prikazujejo samo lastnosti izdelka (5 indeksov, 0–100, 5 ocen, 24 mesecev), nikoli statistik. Trditve o problemih imajo oznako »Vir: [VIR – dopolniti]«. Vizualizacije problemov so označene kot »ILUSTRACIJA«.
- **Imena podjetij** so namerno nenavadna (živalska imena), da je očitno, da so izmišljena.
- **Barve ocen:** razhajajoča lestvica oranžna ↔ modra (varna za barvno slepoto), vedno skupaj s številko, besedno oznako in številom stolpcev. Barve serij v grafih so preverjene z validatorjem palete.
- **Komentarji** so zapisani v spolno nevtralni obliki in prikazani le s četrtletjem objave (anonimnost).
- **Vprašalnik** uporablja tikanje (kot CTA »Oceni delodajalca«); odgovori ostanejo le v pomnilniku strani.
- **Filtri lestvice** se ne shranjujejo v URL (preprostejše); primerjava se shranjuje v `?p=`.
- **Glavna navigacija** ni lepljiva; lepljiva je lokalna navigacija posamezne strani (steklen učinek, povezave na razdelke, gumb »Oceni delodajalca«).
- **Animacije** na prvi strani (lepljivi razdelki, merilo, napredek vizualizacij) upoštevajo `prefers-reduced-motion`; v tem primeru se prikaže končno, statično stanje.
- **Pisava Inter** prek `next/font/google` (samostojno gostovana po gradnji).
- **Open Graph slike** niso izdelane; meta oznake (naslov, opis, `sl_SI`) so nastavljene na vseh straneh.

## Znane omejitve

- Ni zaledja: ocene se ne shranjujejo, prevzem profila in odziv podjetja nista mogoča.
- Ni preverjanja zaposlitve in ni dejanske anonimizacije – opisani sta le kot načrt za produkcijo.
- Uteži, vprašanja in prag 5 ocen niso strokovno potrjeni.
- Inflacijska serija je nadomestna in ne vsebuje uradnih podatkov.
- Pri statičnem izvozu se `/primerjava?p=…` in `/oceni?podjetje=…` dopolnita šele v brskalniku (začetni HTML vsebuje prazno izbiro).
- Brez Open Graph slik; `SITE_URL` je nadomestni naslov `https://zasluzimvec.example`.
- Lighthouse je bil izmerjen lokalno; rezultati na drugem gostovanju se lahko razlikujejo.
- Ni avtomatiziranih testov (enotskih ali E2E) v repozitoriju; preverjanje je bilo opravljeno ročno s Playwright, axe-core in Lighthouse.
