/**
 * Local landing pages — one per area we want to be found for.
 *
 * Search engines (and the AI answer engines that sit on top of them) recommend
 * an event company by place: "gra terenowa Warszawa", "integracja firmowa
 * Serock". A single home page that says "Polska" ranks for none of those, so
 * each area gets its own URL with its own copy.
 *
 * Every entry has to say something the others do not — places, venues, local
 * questions. Pages that differ only by the town name are what Google calls
 * doorway pages and they get demoted, so do not add an area here by copying an
 * entry and swapping the name.
 *
 * Only state venues we actually worked at. Everything else is phrased as what
 * we can do there, not as past events.
 */

export type LocationFaq = { question: string; answer: string };

export type LocationArea = {
  /** URL segment at the site root: `/<slug>`. ASCII only, never renamed once indexed. */
  slug: string;
  /** Short name used in links between areas and in the footer. */
  name: string;
  /** H1. Carries the main phrase for the area. */
  title: string;
  /** Under ~60 characters including the brand suffix. */
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** Places listed in schema.org `areaServed` for this page. */
  areaServed: readonly { type: "City" | "AdministrativeArea" | "Place"; name: string }[];
  /** Body paragraphs, plain text. */
  body: readonly string[];
  placesHeading: string;
  places: readonly string[];
  faq: readonly LocationFaq[];
  /** Optional real screenshot from a game played in this area. */
  screenshot?: { src: string; alt: string; caption: string };
};

export const LOCATION_AREAS: readonly LocationArea[] = [
  {
    slug: "gry-terenowe-warszawa",
    name: "Warszawa",
    title: "Gry terenowe i integracje firmowe w Warszawie",
    metaTitle: "Gry terenowe dla firm w Warszawie | SQ-Events",
    metaDescription:
      "Gra terenowa, gra miejska, gra hotelowa lub quiz drużynowy dla firm w Warszawie. Przyjeżdżamy z tabletami i prowadzącymi, trasę układamy pod Wasze miejsce.",
    lead: "Organizujemy gry terenowe, gry miejskie, gry hotelowe i quiz drużynowy Ryzykanci dla firm z Warszawy. Przyjeżdżamy do Was z tabletami, prowadzącymi i scenariuszem — Wy wybieracie miejsce, my układamy pod nie grę.",
    areaServed: [
      { type: "City", name: "Warszawa" },
      { type: "AdministrativeArea", name: "województwo mazowieckie" },
    ],
    body: [
      "Gra miejska w Warszawie może prowadzić przez Stare i Nowe Miasto, bulwary wiślane albo jeden z dużych parków — trasę wyznaczamy na mapie w aplikacji, a zadania odblokowują się, kiedy drużyna dotrze na punkt. Dzięki temu cała grupa rusza o tej samej porze, a ranking na żywo pokazuje, kto prowadzi.",
      "Jeśli integracja odbywa się w hotelu lub centrum konferencyjnym w Warszawie, gramy w budynku: gra hotelowa nie zależy od pogody i mieści się między sesjami konferencji. Wieczorem możemy dołożyć Ryzykantów — quiz drużynowy na około 90 minut.",
      "Zadania piszemy pod Waszą firmę: historię, produkty, ludzi. Gra działa na naszych tabletach, więc nikt nie instaluje niczego na prywatnym telefonie.",
    ],
    placesHeading: "Gdzie możemy zagrać w Warszawie",
    places: [
      "Stare Miasto, Nowe Miasto i Trakt Królewski — gra miejska z historią w tle",
      "Bulwary wiślane i parki — trasa terenowa z mapą i kodami QR",
      "Hotele i centra konferencyjne — gra hotelowa w budynku, niezależna od pogody",
      "Sala na wieczór — quiz drużynowy Ryzykanci na finał dnia",
    ],
    faq: [
      {
        question: "Czy gra miejska w Warszawie wymaga zgody na teren?",
        answer:
          "W przestrzeni publicznej, na ulicach i w ogólnodostępnych parkach, gra nie wymaga osobnej zgody, bo drużyny poruszają się jak zwykli przechodnie. Jeśli trasa ma wejść na teren prywatny lub do obiektu, ustalamy to z jego zarządcą przed eventem.",
      },
      {
        question: "Ile trwa gra terenowa w Warszawie?",
        answer:
          "Zwykle od 1,5 do 3 godzin. Długość trasy i liczbę zadań dopasowujemy do programu dnia, tak żeby gra zmieściła się między innymi punktami integracji.",
      },
      {
        question: "Ile kosztuje gra terenowa dla firmy w Warszawie?",
        answer:
          "Cena zależy od liczby uczestników, długości gry i miejsca. Podaj nam te trzy rzeczy, a wrócimy z wyceną zwykle w ten sam dzień roboczy.",
      },
      {
        question: "Czy gra może odbyć się w naszym hotelu lub centrum konferencyjnym w Warszawie?",
        answer:
          "Tak. Wtedy prowadzimy grę hotelową: zadania rozmieszczamy w salach, korytarzach i lobby, a punkty oznaczamy kodami QR. Gra nie zależy od pogody i mieści się między sesjami konferencji.",
      },
      {
        question: "Czy uczestnicy z zagranicy mogą grać razem z polskim zespołem?",
        answer:
          "Tak. Aplikacja prowadzi zadania po polsku, angielsku, ukraińsku i rosyjsku — każda drużyna gra w swoim języku w tej samej grze.",
      },
    ],
  },
  {
    slug: "integracja-firmowa-serock-zalew-zegrzynski",
    name: "Serock i Zalew Zegrzyński",
    title: "Integracja firmowa w Serocku i nad Zalewem Zegrzyńskim",
    metaTitle: "Integracja firmowa Serock, Zalew Zegrzyński | SQ-Events",
    metaDescription:
      "Gry hotelowe i terenowe dla firm w hotelach w Serocku, Jachrance i nad Zalewem Zegrzyńskim. Przyjeżdżamy z tabletami, prowadzącymi i scenariuszem.",
    lead: "Zalew Zegrzyński to jedno z ulubionych miejsc firm z Warszawy na wyjazd integracyjny: blisko, nad wodą, z dużymi hotelami konferencyjnymi. Przyjeżdżamy do hotelu, w którym macie wyjazd, i prowadzimy grę na miejscu.",
    areaServed: [
      { type: "City", name: "Serock" },
      { type: "Place", name: "Zalew Zegrzyński" },
      { type: "Place", name: "Jachranka" },
      { type: "Place", name: "Zegrze" },
      { type: "AdministrativeArea", name: "powiat legionowski" },
    ],
    body: [
      "Prowadziliśmy już gry w Hotelu Narvil w Serocku. Hotele nad zalewem mają duże tereny — plaże, pomosty, alejki, ogrody — więc gra terenowa może zacząć się w lobby i przenieść na zewnątrz, a przy złej pogodzie zostać w środku jako gra hotelowa.",
      "Trasę i zadania układamy pod konkretny obiekt: korzystamy z jego sal, korytarzy i terenu, a punkty zaznaczamy kodami QR. Na wieczór, po kolacji, dobrze sprawdza się quiz drużynowy Ryzykanci.",
      "Hotel konferencyjny może też zamówić u nas grę jako gotową atrakcję dla grup — przyjeżdżamy z całym sprzętem, więc po stronie hotelu zostaje tylko termin i sala.",
    ],
    placesHeading: "Gdzie gramy nad Zalewem Zegrzyńskim",
    places: [
      "Hotele konferencyjne w Serocku i okolicy, m.in. Hotel Narvil",
      "Jachranka, Zegrze i Białobrzegi — hotele i ośrodki nad wodą",
      "Teren hotelu: plaża, pomosty, ogrody — gra terenowa bez wyjeżdżania z obiektu",
      "Sale konferencyjne — gra hotelowa i wieczorny quiz Ryzykanci",
    ],
    faq: [
      {
        question: "Czy przyjedziecie do hotelu w Serocku lub Jachrance?",
        answer:
          "Tak. To nasz stały obszar — z Warszawy to niecała godzina drogi. Przywozimy tablety, prowadzących i scenariusz ułożony pod ten konkretny hotel.",
      },
      {
        question: "Co jeśli w dniu wyjazdu pada?",
        answer:
          "Grę planujemy tak, żeby dało się ją przenieść do budynku. Gra hotelowa korzysta z sal i korytarzy hotelu, więc pogoda nie odwołuje integracji.",
      },
      {
        question: "Czy hotel może zamówić grę dla swoich gości konferencyjnych?",
        answer:
          "Tak. Hotel może oferować naszą grę jako atrakcję dla grup firmowych — ustalamy z nim scenariusz pod obiekt, a potem przyjeżdżamy na każdy zamówiony termin.",
      },
      {
        question: "Jak połączyć grę z programem konferencji w hotelu?",
        answer:
          "Najczęściej gra terenowa lub hotelowa odbywa się po południu, między sesjami a kolacją, a Ryzykanci wieczorem. Punkty z obu części można zsumować w jeden ranking.",
      },
      {
        question: "Dla ilu osób jest gra w hotelu nad Zalewem?",
        answer:
          "Od kilkunastu do kilkuset uczestników. Każda drużyna dostaje swój tablet, a liczbę stanowisk dobieramy tak, żeby nikt nie czekał w kolejce.",
      },
    ],
    screenshot: {
      src: "/aplikacja/mapa-gry-hotel-narvil.webp",
      alt: "Mapa gry terenowej na tablecie: teren Hotelu Narvil w Serocku z punktami zadań i listą postępu drużyny",
      caption: "Tak wyglądała mapa naszej gry „4 Żywioły” na terenie Hotelu Narvil w Serocku.",
    },
  },
  {
    slug: "gry-integracyjne-mazowsze",
    name: "Mazowsze",
    title: "Gry integracyjne dla firm na Mazowszu",
    metaTitle: "Gry integracyjne dla firm na Mazowszu | SQ-Events",
    metaDescription:
      "Gry terenowe, gry hotelowe i quiz drużynowy dla firm w całym województwie mazowieckim — w hotelach pod Warszawą, w Legionowie, Pułtusku, Konstancinie i okolicy.",
    lead: "Działamy w całym województwie mazowieckim. Wyjazd integracyjny w hotelu pod Warszawą, piknik firmowy w lesie czy wieczór w sali konferencyjnej — przyjeżdżamy tam, gdzie jesteście, i prowadzimy grę na miejscu.",
    areaServed: [
      { type: "AdministrativeArea", name: "województwo mazowieckie" },
      { type: "City", name: "Warszawa" },
      { type: "City", name: "Legionowo" },
      { type: "City", name: "Jabłonna" },
      { type: "City", name: "Pułtusk" },
      { type: "City", name: "Konstancin-Jeziorna" },
      { type: "City", name: "Otwock" },
    ],
    body: [
      "Większość wyjazdów integracyjnych firm z Warszawy odbywa się w promieniu godziny jazdy od miasta: w hotelach konferencyjnych nad Zalewem Zegrzyńskim, w Konstancinie, w okolicach Pułtuska czy w lasach pod Otwockiem. To nasz codzienny obszar pracy.",
      "W hotelu prowadzimy grę hotelową, w terenie — grę terenową z mapą i kodami QR, a wieczorem quiz drużynowy Ryzykanci. Każdą grę układamy pod konkretne miejsce i pod Waszą firmę.",
      "Na życzenie dojeżdżamy też dalej w Polsce.",
    ],
    placesHeading: "Gdzie gramy na Mazowszu",
    places: [
      "Warszawa — gry miejskie, hotele i centra konferencyjne",
      "Serock, Jachranka, Zegrze — hotele nad Zalewem Zegrzyńskim",
      "Legionowo i Jabłonna — tereny zielone i obiekty pod Warszawą",
      "Pułtusk, Konstancin-Jeziorna, Otwock — hotele i ośrodki konferencyjne",
    ],
    faq: [
      {
        question: "Jak daleko od Warszawy dojeżdżacie?",
        answer:
          "Na całe Mazowsze, a na życzenie także dalej w Polsce. Wycenę podajemy po rozmowie o liczbie osób, terminie i miejscu.",
      },
      {
        question: "Dla ilu osób jest gra integracyjna?",
        answer:
          "Od kilkunastu do kilkuset osób. Uczestników dzielimy na drużyny, a każda dostaje swój tablet.",
      },
      {
        question: "Czy możecie poprowadzić grę w lesie lub na terenie ośrodka?",
        answer:
          "Tak. Gra terenowa działa wszędzie, gdzie da się wyznaczyć trasę — w lesie, w parku, na terenie ośrodka. Trasę i punkty z kodami QR rozstawiamy przed startem gry.",
      },
      {
        question: "Ile trwa gra integracyjna?",
        answer:
          "Zwykle od 1,5 do kilku godzin. Długość dopasowujemy do programu wyjazdu, a Ryzykanci jako wieczorny quiz trwają około 90 minut.",
      },
      {
        question: "Co musimy przygotować po naszej stronie?",
        answer:
          "Termin, miejsce i listę uczestników. Tablety, oznaczenia punktów, prowadzących i scenariusz przywozimy sami.",
      },
    ],
  },
  {
    slug: "integracja-firmowa-mazury",
    name: "Mazury",
    title: "Integracja firmowa na Mazurach: gry oparte na legendach mazurskich",
    metaTitle: "Integracja firmowa na Mazurach | SQ-Events",
    metaDescription:
      "Gry terenowe i hotelowe dla firm na Mazurach, ze scenariuszami opartymi na legendach mazurskich. Przyjeżdżamy z tabletami, prowadzącymi i scenariuszem do hotelu nad jeziorem.",
    lead: "Mazury to jeden z najczęstszych kierunków wyjazdów integracyjnych firm z Warszawy: jeziora, lasy i hotele konferencyjne nad wodą. Przyjeżdżamy tam z tabletami, prowadzącymi i scenariuszem — a gra opowiada o miejscu, w którym jesteście.",
    areaServed: [
      { type: "Place", name: "Mazury" },
      { type: "AdministrativeArea", name: "województwo warmińsko-mazurskie" },
      { type: "City", name: "Giżycko" },
      { type: "City", name: "Mikołajki" },
      { type: "City", name: "Mrągowo" },
    ],
    body: [
      "Mamy scenariusze oparte na legendach mazurskich. Zamiast przypadkowej fabuły drużyny poznają lokalne podania, miejsca i historię regionu — rozwiązują zagadki i zadania, które z nich wyrastają. Dbamy o to, żeby gra szanowała lokalną kulturę i pokazywała Mazury z innej strony niż tylko jezioro za oknem hotelu.",
      "Gra terenowa może prowadzić brzegiem jeziora, przez las albo po terenie ośrodka, z punktami oznaczonymi kodami QR. Przy złej pogodzie przenosimy ją do budynku jako grę hotelową, a wieczorem możemy dołożyć quiz drużynowy Ryzykanci.",
      "Zadania o Waszej firmie wplatamy w scenariusz tak samo jak w innych grach, a zespoły międzynarodowe grają w swoim języku: po polsku, angielsku, ukraińsku lub rosyjsku.",
    ],
    placesHeading: "Gdzie możemy zagrać na Mazurach",
    places: [
      "Hotele i ośrodki konferencyjne nad jeziorami — m.in. w okolicach Giżycka, Mikołajek i Mrągowa",
      "Brzegi jezior, lasy i szlaki wokół obiektu — gra terenowa z mapą i kodami QR",
      "Sale konferencyjne i części wspólne hotelu — gra hotelowa niezależna od pogody",
      "Wieczór po kolacji — quiz drużynowy Ryzykanci",
    ],
    faq: [
      {
        question: "Czy przyjeżdżacie na Mazury?",
        answer:
          "Tak. Przyjeżdżamy z tabletami, prowadzącymi i scenariuszem do hotelu lub ośrodka, w którym macie wyjazd. Wycenę podajemy po rozmowie o liczbie osób, terminie i miejscu.",
      },
      {
        question: "Na czym polegają gry oparte na legendach mazurskich?",
        answer:
          "Fabuła gry wyrasta z lokalnych podań i historii regionu. Drużyny poznają je, rozwiązując zadania na trasie lub w hotelu, więc integracja jest jednocześnie spotkaniem z miejscem, w którym jesteście.",
      },
      {
        question: "Czy scenariusz z legendami sprawdzi się w zespole międzynarodowym?",
        answer:
          "Tak. Aplikacja prowadzi zadania po polsku, angielsku, ukraińsku i rosyjsku, więc każda drużyna poznaje legendy w swoim języku.",
      },
      {
        question: "Co jeśli na Mazurach będzie padać?",
        answer:
          "Grę planujemy z wariantem w budynku. Gra hotelowa korzysta z sal i części wspólnych obiektu, więc pogoda nie odwołuje integracji.",
      },
      {
        question: "Dla ilu osób jest gra na Mazurach?",
        answer:
          "Od kilkunastu do kilkuset uczestników. Każda drużyna dostaje swój tablet, a trasy mogą startować równolegle.",
      },
    ],
  },
];

export function findLocationArea(slug: string): LocationArea | undefined {
  return LOCATION_AREAS.find((area) => area.slug === slug);
}

export function toLocationPath(area: LocationArea) {
  return `/${area.slug}`;
}

/** Last content change of the local pages, for the sitemap. */
export const LOCATIONS_LAST_MODIFIED = new Date("2026-12-04");
