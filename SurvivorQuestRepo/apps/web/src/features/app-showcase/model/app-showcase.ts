/**
 * Copy and screenshots for `/aplikacja`.
 *
 * The page exists for searches like "gra terenowa na tabletach" or "aplikacja
 * do gry miejskiej dla firm" — the one thing a young company can show that the
 * big agencies cannot: the app is ours. Screenshots are real captures from the
 * tablet (1200x1920, scaled to 600x960 WebP), taken from scenarios we run.
 */

export const APP_PAGE_PATH = "/aplikacja";
export const APP_PAGE_LAST_MODIFIED = new Date("2026-12-04");

export type AppScreenshot = {
  src: string;
  /** Alt text: what the screen shows, in words a search engine can index. */
  alt: string;
  caption: string;
};

export const APP_SCREENSHOTS: readonly AppScreenshot[] = [
  {
    src: "/aplikacja/mapa-gry-hotel-narvil.webp",
    alt: "Mapa gry terenowej na tablecie: teren Hotelu Narvil w Serocku z punktami zadań i listą postępu drużyny",
    caption: "Mapa gry terenowej na terenie Hotelu Narvil — punkty zadań, lista postępu i czas gry.",
  },
  {
    src: "/aplikacja/ekran-glowny-druzyny.webp",
    alt: "Ekran główny drużyny w grze hotelowej: nazwa drużyny, punkty, podium i skaner kodów QR",
    caption: "Ekran drużyny w grze hotelowej: punkty, miejsce na podium i skaner kodów QR.",
  },
  {
    src: "/aplikacja/quiz-ryzykanci.webp",
    alt: "Pytanie w quizie drużynowym Ryzykanci na tablecie, z odpowiedzią i przyznanymi punktami",
    caption: "Ryzykanci — pytanie z karty, odpowiedź drużyny i punkty od razu w rankingu.",
  },
  {
    src: "/aplikacja/poszlaki-gra-detektywistyczna.webp",
    alt: "Odblokowana poszlaka w grze detektywistycznej: dokument przeglądany przez drużynę na tablecie",
    caption: "Gra detektywistyczna — drużyny odblokowują poszlaki i przeglądają dowody w sprawie.",
  },
  {
    src: "/aplikacja/laczenie-par.webp",
    alt: "Zadanie łączenia par na tablecie: drużyna przeciąga linie między pasującymi elementami",
    caption: "Łączenie par — jedno z 19 typów zadań.",
  },
  {
    src: "/aplikacja/simon.webp",
    alt: "Zadanie pamięciowe Simon na tablecie: kolorowe pola, które drużyna musi odtworzyć w tej samej kolejności",
    caption: "Simon — drużyna zapamiętuje sekwencję kolorów i odtwarza ją wspólnie.",
  },
  {
    src: "/aplikacja/wordle.webp",
    alt: "Zadanie słowne w stylu Wordle na tablecie z kolorowymi podpowiedziami liter",
    caption: "Zgadywanie słowa z podpowiedziami — litery podświetlają się po każdej próbie.",
  },
  {
    src: "/aplikacja/kod-od-instruktora.webp",
    alt: "Zadanie zaliczone kodem od instruktora: potwierdzenie na ekranie tabletu",
    caption: "Zadania ruchowe zalicza instruktor kodem — wynik trafia od razu do rankingu.",
  },
  {
    src: "/aplikacja/ranking-koncowy.webp",
    alt: "Ekran końcowy gry: ranking drużyn z punktami i postępem zadań",
    caption: "Koniec gry: ranking drużyn i podsumowanie postępu.",
  },
];

export const APP_TASK_TYPES = [
  "quiz",
  "quiz audio",
  "pytanie otwarte",
  "zadanie na czas",
  "zadanie na punkty",
  "Wordle",
  "wisielec",
  "Mastermind",
  "anagram",
  "szyfr Cezara",
  "memory",
  "Simon",
  "rebus",
  "Boggle",
  "mini sudoku",
  "łączenie par",
  "mocne hasło",
  "zadanie fotograficzne",
  "polowanie na kody QR",
] as const;

export const APP_FAQ = [
  {
    question: "Czy uczestnicy muszą instalować aplikację na telefonach?",
    answer:
      "Nie. Gramy na naszych tabletach, które przywozimy na event. Nikt nie instaluje niczego na prywatnym telefonie i nie podaje swoich danych.",
  },
  {
    question: "Ile typów zadań ma aplikacja?",
    answer:
      "19 — od quizów, szyfrów i zagadek słownych po zadania fotograficzne, zadania ruchowe zaliczane przez instruktora i polowanie na kody QR. Do każdego scenariusza dobieramy te, które pasują do grupy i miejsca.",
  },
  {
    question: "W jakich językach działa aplikacja?",
    answer:
      "Po polsku, angielsku, ukraińsku i rosyjsku. Każda drużyna może grać w swoim języku w tej samej grze.",
  },
  {
    question: "Jak działa ranking na żywo?",
    answer:
      "Każde zaliczone zadanie od razu zmienia wynik drużyny. Drużyny widzą swoje miejsce na tablecie, a prowadzący może pokazać ranking na dużym ekranie w sali.",
  },
  {
    question: "Czy prowadzący widzi, gdzie są drużyny?",
    answer:
      "Tak. Koordynator ma podgląd pozycji drużyn na mapie, postępu zadań i czasu przez całą grę, więc żadna grupa nie gubi się w terenie.",
  },
  {
    question: "Czy możecie dodać zadanie pod nasz pomysł?",
    answer:
      "Tak. Aplikację piszemy sami, więc jeśli scenariusz potrzebuje nowej mechaniki, możemy ją dołożyć — zamiast dopasowywać Wasz pomysł do cudzego systemu.",
  },
] as const;
