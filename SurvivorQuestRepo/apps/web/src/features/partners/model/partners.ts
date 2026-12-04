/**
 * Copy for `/dla-hoteli-i-agencji` — the B2B2B page.
 *
 * Targets searches made by the people who buy an attraction on behalf of
 * someone else: a conference hotel looking for something to add to its group
 * packages, and an event agency looking for a game to put in a client's
 * programme. Nobody in our market describes this offer properly, which is the
 * point of having the page.
 *
 * Only claims we can back up. White-label delivery under the agency's brand
 * was confirmed by the owner on 2026-12-04.
 */

export const PARTNERS_PAGE_PATH = "/dla-hoteli-i-agencji";
export const PARTNERS_PAGE_LAST_MODIFIED = new Date("2026-12-04");

export type PartnerAudience = {
  id: string;
  title: string;
  lead: string;
  points: readonly string[];
};

export const PARTNER_AUDIENCES: readonly PartnerAudience[] = [
  {
    id: "hotele",
    title: "Dla hoteli konferencyjnych",
    lead: "Gra hotelowa jako gotowa atrakcja dla grup firmowych, które przyjeżdżają do Was na konferencję lub wyjazd integracyjny. Wy sprzedajecie pakiet, my przyjeżdżamy i prowadzimy grę.",
    points: [
      "Scenariusz układamy pod Wasz obiekt — gra wykorzystuje sale, korytarze, lobby i teren wokół hotelu, a nie tylko salę konferencyjną.",
      "Gra hotelowa nie zależy od pogody, więc możecie ją proponować grupom przez cały rok, także zimą.",
      "Przywozimy tablety, oznaczenia punktów i prowadzących. Po stronie hotelu zostaje termin, sala na start i finał oraz informacja o liczbie uczestników.",
      "Gra mieści się między sesjami konferencji, a wieczorem możemy dołożyć quiz drużynowy Ryzykanci w sali bankietowej.",
    ],
  },
  {
    id: "agencje",
    title: "Dla agencji eventowych",
    lead: "Gra integracyjna jako element programu, który przygotowujecie dla swojego klienta. Przejmujemy całą część gry: scenariusz, sprzęt i prowadzenie na miejscu.",
    points: [
      "Możemy poprowadzić grę pod Waszą marką — Wasz klient widzi agencję, a my jesteśmy jej zespołem na miejscu.",
      "Zadania piszemy pod firmę Waszego klienta — jego historię, produkty i ludzi — a scenariusz dostajecie do akceptacji przed eventem.",
      "Dopasowujemy się do Waszego harmonogramu i miejsca: hotel, centrum konferencyjne, miasto, park albo teren ośrodka.",
      "Prowadzimy grupy od kilkunastu do kilkuset osób, a każda drużyna może grać w swoim języku: po polsku, angielsku, ukraińsku lub rosyjsku.",
      "Po evencie przekazujemy ranking i zdjęcia z zadań, które możecie dołączyć do podsumowania dla klienta.",
    ],
  },
];

export const PARTNER_STEPS = [
  {
    title: "1. Rozmowa",
    description:
      "Opowiadacie o obiekcie lub o kliencie: jakie grupy przyjeżdżają, ile osób, w jakich terminach. Odpowiadamy zwykle w ten sam dzień roboczy.",
  },
  {
    title: "2. Scenariusz pod miejsce",
    description:
      "Poznajemy obiekt — na miejscu albo na podstawie planu i zdjęć — i układamy trasę oraz zadania. Punkty gry zaznaczamy na mapie w aplikacji.",
  },
  {
    title: "3. Termin i wycena",
    description:
      "Ustalamy format i cenę dla danej grupy. Hotel może mieć gotowy scenariusz do proponowania kolejnym grupom, agencja — propozycję do swojej oferty.",
  },
  {
    title: "4. Dzień eventu",
    description:
      "Przyjeżdżamy ze sprzętem, rozstawiamy grę, prowadzimy drużyny i ogłaszamy wyniki. Po finale zabieramy wszystko ze sobą.",
  },
] as const;

export const PARTNER_FAQ = [
  {
    question: "Czy hotel może mieć stały scenariusz gry dla swoich gości?",
    answer:
      "Tak. Raz układamy grę pod Wasz obiekt, a potem przyjeżdżamy z nią na kolejne terminy zamówione przez grupy. Zadania o firmie danej grupy możemy dopisać za każdym razem.",
  },
  {
    question: "Ile miejsca potrzebuje gra hotelowa?",
    answer:
      "Wystarczy sala na start i finał oraz dostęp do części wspólnych — korytarzy, lobby, ewentualnie terenu wokół hotelu. Stanowiska rozmieszczamy tak, żeby nie przeszkadzać innym gościom.",
  },
  {
    question: "Czy możecie poprowadzić grę pod marką naszej agencji?",
    answer:
      "Tak. Prowadzimy grę jako zespół agencji — Wasz klient widzi Waszą markę, a my przygotowujemy scenariusz pod niego, przyjeżdżamy w ustalone miejsce i prowadzimy całą grę.",
  },
  {
    question: "Jak szybko dostaniemy wycenę?",
    answer:
      "Zwykle w ten sam dzień roboczy. Potrzebujemy liczby uczestników, terminu, miejsca i orientacyjnej długości gry.",
  },
  {
    question: "Czy macie doświadczenie z hotelami konferencyjnymi?",
    answer:
      "Tak. Prowadziliśmy gry m.in. w Hotelu Narvil w Serocku, a założyciel SQ-Events przez 12 lat realizował eventy firmowe, pracując bezpośrednio z hotelami konferencyjnymi jako instruktor i prowadzący.",
  },
  {
    question: "Dla ilu osób jest gra?",
    answer:
      "Od kilkunastu do kilkuset uczestników. Grupę dzielimy na drużyny, a każda dostaje swój tablet.",
  },
] as const;
