export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: "Ali je moja ocena res anonimna?",
    answer:
      "V produkcijski različici bo preverjanje zaposlitve popolnoma ločeno od ocene: sistem bo vedel, da si upravičen do ocene, ne pa tudi, katera ocena je tvoja. Ocene bodo objavljene z zamikom in v paketih, besedila pa pred objavo pregledana, da ne razkrivajo identitete. V tem prototipu se ocene sploh ne shranjujejo.",
  },
  {
    question: "Kdo lahko odda oceno?",
    answer:
      "Predvideno je, da lahko oceno oddajo trenutni zaposleni in nekdanji zaposleni, katerih zaposlitev se je končala v zadnjih 24 mesecih. Vsak lahko posamezno podjetje oceni enkrat na leto.",
  },
  {
    question: "Zakaj pri nekaterih podjetjih ni prikazana ocena?",
    answer:
      "Rezultat objavimo šele, ko podjetje prejme vsaj 5 ocen. Pri manjšem številu bi bilo mogoče sklepati, kdo je oceno oddal, poleg tega rezultat ne bi bil zanesljiv. Takšna podjetja imajo oznako »Premalo ocen za prikaz«.",
  },
  {
    question: "Kako se izračuna skupni indeks zadovoljstva?",
    answer:
      "Skupni indeks je utežena povprečna vrednost štirih podindeksov: finančna varnost (30 %), časovna svoboda (25 %), vodenje in podpora (25 %) ter obljuba proti resničnosti (20 %). Podrobnosti so opisane na strani Metodologija.",
  },
  {
    question: "Ali lahko podjetje izbriše ali spremeni ocene?",
    answer:
      "Ne. Podjetje lahko prevzame svoj profil in objavi uradni odziv, ki je prikazan ob ocenah. Ocen ne more urejati, skrivati ali brisati.",
  },
  {
    question: "Kaj pomeni oznaka »Delodajalec registriran izven Slovenije«?",
    answer:
      "Oznaka pove samo to, da je delodajalec pravno registriran v drugi državi. Ob oznaki sta navedena vir podatka in datum preverjanja. Oznaka ne vsebuje nobene presoje o ravnanju podjetja.",
  },
  {
    question: "Ali so podatki na tej strani resnični?",
    answer:
      "Ne. To je prototip. Vsa podjetja, ocene, komentarji in grafi so izmišljeni in služijo le prikazu delovanja platforme.",
  },
  {
    question: "Koliko časa vzame ocenjevanje?",
    answer:
      "Do 5 minut. Vprašalnik ima 6 kratkih korakov z lestvicami strinjanja in nekaj neobveznimi polji za komentar.",
  },
];
