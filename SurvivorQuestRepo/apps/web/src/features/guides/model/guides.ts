/**
 * Guides (`/poradniki/<slug>`) — articles that answer the questions people put
 * to Google and AI assistants before they book a team-building event.
 *
 * Each guide is plain data: sections of paragraphs and lists, an FAQ and links
 * to the pages it should send readers to. Adding a guide is one entry here; the
 * index, the article page, the sitemap and the JSON-LD all read from this
 * array. Do not rename a published slug.
 *
 * Write from experience and only claim what we do. A guide that reads like an
 * advert is ignored by AI answers; one that actually helps gets quoted.
 */

export type GuideSection = {
  heading: string;
  paragraphs?: readonly string[];
  list?: readonly string[];
};

export type GuideLink = { href: string; label: string };

export type Guide = {
  slug: string;
  title: string;
  /** Under ~60 characters with the brand suffix. */
  metaTitle: string;
  metaDescription: string;
  lead: string;
  /** ISO dates. */
  datePublished: string;
  dateModified: string;
  /** Matches a `TEAM` member id on /o-nas. */
  authorId: string;
  authorName: string;
  sections: readonly GuideSection[];
  faq: readonly { question: string; answer: string }[];
  related: readonly GuideLink[];
};

export const GUIDES_PATH = "/poradniki";

export const GUIDES: readonly Guide[] = [
  {
    slug: "integracja-w-hotelu-zima",
    title: "Integracja w hotelu zimą: pomysły na grę bez wychodzenia na mróz",
    metaTitle: "Integracja w hotelu zimą — pomysły na grę | SQ-Events",
    metaDescription:
      "Jak zorganizować integrację firmową w hotelu zimą: gra hotelowa, gra detektywistyczna, świąteczna gra na wigilię i wieczorny quiz. Praktyczne wskazówki od organizatora.",
    lead: "Zimą wyjazd integracyjny prawie zawsze odbywa się w hotelu: o 16:00 robi się ciemno, na zewnątrz jest zimno i mokro, a program i tak kręci się wokół sali konferencyjnej i kolacji. To nie znaczy, że integracja musi się ograniczyć do stołu i parkietu. Hotel konferencyjny to świetna plansza do gry — pod warunkiem, że wykorzysta się cały obiekt, a nie tylko jedną salę.",
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
    authorId: "michal-rutkowski",
    authorName: "Michał Rutkowski",
    sections: [
      {
        heading: "Dlaczego zimą najlepiej sprawdza się gra w budynku",
        paragraphs: [
          "Gra terenowa w grudniu czy styczniu to loteria: deszcz, śnieg albo mróz potrafią w godzinę zamienić świetny plan w spacer, z którego wszyscy chcą jak najszybciej wrócić. Do tego dzień jest krótki — jeśli część konferencyjna kończy się o 15:00, na grę w terenie zostaje godzina światła.",
          "Gra rozegrana w hotelu omija oba problemy. Drużyny poruszają się po salach, korytarzach, lobby i częściach wspólnych, więc pogoda nie ma znaczenia, a start można zaplanować na dowolną godzinę — także po zmroku, między sesjami a kolacją.",
        ],
      },
      {
        heading: "Pomysł 1: gra hotelowa po całym obiekcie",
        paragraphs: [
          "Drużyny dostają tablety z mapą hotelu i ruszają na stanowiska rozmieszczone w różnych częściach budynku. Na każdym czeka zadanie: quiz, szyfr, zagadka słowna, zadanie zręcznościowe albo fotograficzne. Punkty od razu trafiają do rankingu, który drużyny widzą na tabletach, a prowadzący — na dużym ekranie w sali.",
          "To najbardziej uniwersalny format: krótka wersja trwa około godziny i sprawdza się jako przerywnik między blokami konferencji, dłuższa może być główną atrakcją popołudnia. Najlepiej działa, gdy zadania dotyczą firmy uczestników — jej historii, produktów i ludzi.",
        ],
      },
      {
        heading: "Pomysł 2: gra detektywistyczna",
        paragraphs: [
          "Zimowy wieczór aż prosi się o kryminał. W grze detektywistycznej drużyny dostają teczkę sprawy, szukają poszlak w różnych miejscach hotelu, odblokowują dowody, łamią szyfry i łączą fakty. Wygrywa zespół, który jako pierwszy wskaże sprawcę i obroni swoją teorię.",
          "Ten format dobrze angażuje osoby, które nie przepadają za rywalizacją sportową — liczy się spostrzegawczość, logika i współpraca, a nie kondycja.",
        ],
      },
      {
        heading: "Pomysł 3: świąteczna gra na wigilię firmową",
        paragraphs: [
          "W grudniu dobrze sprawdza się gra w świątecznym klimacie: drużyny szukają zagubionych prezentów, rozwiązują zimowe zagadki i zbierają punkty przed kolacją. Jest lekka i nie wymaga wiedzy ani sprawności, więc wciąga nawet tych, którzy na integracje zwykle nie chodzą.",
          "Grudzień to szczyt sezonu wigilii firmowych — terminy w hotelach i u organizatorów atrakcji znikają wcześnie, więc warto rezerwować z wyprzedzeniem.",
        ],
      },
      {
        heading: "Pomysł 4: wieczorny quiz drużynowy",
        paragraphs: [
          "Po kolacji, zamiast kolejnej godziny przy stołach, można zorganizować quiz drużynowy. U nas to Ryzykanci: drużyny losują karty z kategorii i poziomu trudności, odpowiadają na tabletach i decydują, ile punktów stawiają. Ranking na ekranie zmienia się po każdej karcie, a wynik może się odwrócić do ostatniej rundy.",
          "Quiz trwa około 90 minut, mieści się w sali bankietowej i dobrze łączy się z grą rozegraną wcześniej w ciągu dnia — punkty z obu części można zsumować w jeden ranking.",
        ],
      },
      {
        heading: "Jak to zaplanować — praktyczne wskazówki",
        list: [
          "Zaplanuj grę między częścią merytoryczną a kolacją — wtedy energia grupy jest najlepsza, a gra naturalnie kończy się finałem przy stołach.",
          "Ustal z hotelem, z których przestrzeni możecie korzystać: sala na start i finał, korytarze, lobby, ewentualnie zadaszony taras. Stanowiska rozmieszcza się tak, żeby nie przeszkadzać innym gościom.",
          "Dopasuj długość do programu: godzina jako przerywnik, 2–3 godziny jako główna atrakcja dnia.",
          "Podziel grupę na drużyny po 5–8 osób — tak, żeby każdy miał coś do zrobienia, a nikt nie stał z boku.",
          "Jeśli w grupie są osoby z zagranicy, sprawdź, czy gra może działać w kilku językach jednocześnie.",
          "Wpleć w zadania firmę uczestników. Pytania o własną historię i współpracowników budzą więcej emocji niż ogólna wiedza.",
          "Zarezerwuj termin wcześnie, zwłaszcza na grudzień.",
        ],
      },
      {
        heading: "Jak robimy to w SQ-Events",
        paragraphs: [
          "Prowadzimy gry hotelowe w Warszawie i na Mazowszu, m.in. w hotelach konferencyjnych w Serocku i nad Zalewem Zegrzyńskim. Przyjeżdżamy z tabletami, prowadzącymi i scenariuszem ułożonym pod konkretny obiekt — grę rozgrywa się w naszej własnej aplikacji, z mapą hotelu, kodami QR i rankingiem na żywo. Po stronie organizatora zostaje termin, miejsce i liczba uczestników.",
        ],
      },
    ],
    faq: [
      {
        question: "Ile trwa gra hotelowa?",
        answer:
          "Krótka wersja około godziny, dłuższa 2–3 godziny. Długość dopasowuje się do programu wyjazdu i godzin konferencji.",
      },
      {
        question: "Czy gra w hotelu przeszkadza innym gościom?",
        answer:
          "Nie powinna. Stanowiska ustala się z hotelem tak, żeby korzystać z sal i części wspólnych bez blokowania przejść i bez hałasu w strefach noclegowych.",
      },
      {
        question: "Dla ilu osób nadaje się integracja w hotelu?",
        answer:
          "Od kilkunastu do kilkuset osób. Przy dużej grupie drużyny startują z różnych miejsc albo w kilku równoległych trasach, żeby nie tworzyły się kolejki.",
      },
      {
        question: "Czy można połączyć grę z wigilią firmową?",
        answer:
          "Tak. Świąteczna gra przed kolacją i wieczorny quiz po niej to popularny układ grudniowych wyjazdów — gra rozkręca grupę, a wyniki ogłasza się przy stołach.",
      },
    ],
    related: [
      { href: "/#gra-hotelowa", label: "Gry hotelowe — formaty, które prowadzimy" },
      { href: "/integracja-firmowa-serock-zalew-zegrzynski", label: "Integracja firmowa w Serocku i nad Zalewem Zegrzyńskim" },
      { href: "/dla-hoteli-i-agencji", label: "Współpraca dla hoteli i agencji eventowych" },
      { href: "/aplikacja", label: "Jak wygląda nasza aplikacja na tablecie" },
    ],
  },
  {
    slug: "gra-terenowa-na-tabletach",
    title: "Gra terenowa na tabletach: dlaczego lepsza niż karta z długopisem i prywatne telefony",
    metaTitle: "Gra terenowa na tabletach — dlaczego warto | SQ-Events",
    metaDescription:
      "Czym gra terenowa na tabletach różni się od gry na papierowej karcie i na prywatnych telefonach uczestników: mapa, kody QR, ranking na żywo, bezpieczeństwo i podsumowanie po grze.",
    lead: "Klasyczna gra terenowa to mapa, karta zadań i długopis. Coraz częściej organizatorzy proponują też grę w aplikacji na telefonach uczestników. My prowadzimy gry terenowe na własnych tabletach — i poniżej wyjaśniamy, dlaczego, co to zmienia dla uczestników i organizatora oraz o czym warto pamiętać, wybierając taki format.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    authorId: "michal-rutkowski",
    authorName: "Michał Rutkowski",
    sections: [
      {
        heading: "Karta i długopis: klasyka z ograniczeniami",
        paragraphs: [
          "Gra na papierze jest prosta i nie wymaga sprzętu, ale ma kilka stałych słabości. Punkty liczy się ręcznie, zwykle dopiero po powrocie wszystkich drużyn, więc przez całą grę nikt nie wie, kto prowadzi. Odpowiedzi trzeba sprawdzać na mecie, co przy dużej grupie zamienia finał w kolejkę. Spory o to, czy zadanie zostało zaliczone, rozstrzyga się na słowo.",
          "Do tego organizator nie widzi drużyn w terenie: jeśli któraś zabłądzi albo utknie na trudnym zadaniu, dowiaduje się o tym dopiero wtedy, gdy nie wróci na czas.",
        ],
      },
      {
        heading: "Prywatne telefony uczestników: wygodne tylko na papierze",
        paragraphs: [
          "Gra w aplikacji na telefonach wydaje się naturalnym krokiem, ale w praktyce przenosi problemy na uczestników. Ktoś musi zainstalować aplikację i założyć konto, komuś kończy się bateria albo pakiet danych, ktoś ma stary telefon, na którym aplikacja działa źle. Powiadomienia z pracy i komunikatorów co chwilę wyciągają ludzi z gry.",
          "Jest też kwestia prywatności i komfortu: nie każdy chce instalować aplikację na prywatnym telefonie tylko po to, żeby wziąć udział w integracji.",
        ],
      },
      {
        heading: "Co zmieniają tablety od organizatora",
        list: [
          "Nikt nic nie instaluje. Każda drużyna dostaje przygotowany, naładowany tablet z gotową grą — od startu wszyscy grają na tym samym sprzęcie.",
          "Mapa z punktami zadań. Drużyna widzi, gdzie jest i dokąd iść, a zadania odblokowują się po dotarciu na punkt albo po zeskanowaniu kodu QR.",
          "Ranking na żywo. Każde zaliczone zadanie od razu zmienia wynik, więc rywalizacja trwa przez całą grę, a nie dopiero przy liczeniu punktów na mecie.",
          "Organizator widzi wszystkie drużyny. Pozycja na mapie, postęp zadań i czas są na bieżąco u prowadzącego — żadna grupa nie ginie w terenie.",
          "Więcej rodzajów zadań. Oprócz pytań są szyfry, zagadki słowne, zadania pamięciowe, nagrania audio i zadania fotograficzne — rzeczy, których nie da się zrobić na kartce.",
          "Kilka języków w jednej grze. Każda drużyna może grać w swoim języku, co ułatwia integrację zespołów międzynarodowych.",
          "Podsumowanie po grze. Wyniki, ranking i zdjęcia z zadań są gotowe od razu po finale, bez przepisywania kart.",
        ],
      },
      {
        heading: "Duże grupy i równoległe trasy",
        paragraphs: [
          "Przy kilkudziesięciu czy kilkuset uczestnikach papierowa gra wymaga wielu wolontariuszy na punktach i długiego liczenia wyników. Na tabletach trasy mogą startować równolegle z różnych miejsc, a punkty liczą się same. Prowadzący zajmuje się tym, co ważne: tempem gry, atmosferą i finałem.",
          "Gra może też łączyć oba światy: zadania na tablecie z zadaniami ruchowymi prowadzonymi przez instruktorów na stanowiskach. Instruktor zalicza takie zadanie kodem, a wynik trafia do tego samego rankingu.",
        ],
      },
      {
        heading: "O czym pamiętać przy grze na tabletach",
        list: [
          "Sprzęt musi zapewnić organizator — naładowany, z zapasem i w etui odpornym na teren. Tablety nie powinny być problemem uczestników.",
          "Trasę warto zaplanować tak, żeby zadania na ekranie przeplatały się z ruchem i rozmową. Gra terenowa nie może zamienić się we wpatrywanie w ekran.",
          "Przy mocnym słońcu ekrany są gorzej czytelne — pomaga dobór miejsc na punkty i przerwy w cieniu.",
          "Na wypadek deszczu dobrze mieć wariant zapasowy w budynku, który da się uruchomić na tych samych tabletach.",
        ],
      },
      {
        heading: "Jak robimy to w SQ-Events",
        paragraphs: [
          "Prowadzimy gry terenowe w Warszawie i na Mazowszu — w mieście, w parkach, w lesie i na terenach hoteli. Gry działają w naszej własnej aplikacji SurvivorQuest, którą piszemy sami, więc trasę, zadania i mechanikę układamy pod konkretne miejsce i firmę. Przywozimy tablety, prowadzących i scenariusz; grę prowadzimy z instruktorami na stanowiskach albo jako samodzielną wyprawę drużyn.",
        ],
      },
    ],
    faq: [
      {
        question: "Czy uczestnicy muszą mieć własne telefony?",
        answer:
          "Nie. Każda drużyna dostaje tablet od organizatora z gotową grą. Prywatne telefony mogą zostać w kieszeni.",
      },
      {
        question: "Ile osób gra na jednym tablecie?",
        answer:
          "Jeden tablet przypada na drużynę. Drużyna liczy zwykle kilka osób, tak żeby każdy miał co robić przy zadaniach i w terenie.",
      },
      {
        question: "Co jeśli tablet się rozładuje albo zepsuje?",
        answer:
          "Organizator powinien mieć sprzęt naładowany i zapasowy. Postęp drużyny jest zapisywany na bieżąco, więc po wymianie tabletu gra toczy się dalej.",
      },
      {
        question: "Czy gra na tabletach działa w lesie albo poza miastem?",
        answer:
          "Tak. Punkty oznacza się w terenie kodami QR, a trasę i zadania przygotowuje się pod konkretne miejsce przed startem gry.",
      },
    ],
    related: [
      { href: "/aplikacja", label: "Jak wygląda nasza aplikacja na tablecie" },
      { href: "/#gra-terenowa", label: "Gry terenowe — formaty, które prowadzimy" },
      { href: "/gry-terenowe-warszawa", label: "Gry terenowe i integracje firmowe w Warszawie" },
      { href: "/gry-integracyjne-mazowsze", label: "Gry integracyjne dla firm na Mazowszu" },
    ],
  },
];

export function findGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function toGuidePath(guide: Guide) {
  return `${GUIDES_PATH}/${guide.slug}`;
}

export function formatGuideDate(iso: string) {
  return new Date(iso).toLocaleDateString("pl-PL", { day: "numeric", month: "long", year: "numeric" });
}
