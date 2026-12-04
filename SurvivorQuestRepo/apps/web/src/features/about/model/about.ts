/**
 * Copy for `/o-nas` — who is behind SQ-Events.
 *
 * Google and AI search weigh whether a company has real, named people with
 * relevant experience behind it ("E-E-A-T"). For a company founded in 2025 the
 * founders' track record is the strongest trust signal there is, so it is
 * stated plainly — but always as the person's experience, never as the
 * company's own event count.
 */

export const ABOUT_PAGE_PATH = "/o-nas";
export const ABOUT_PAGE_LAST_MODIFIED = new Date("2026-12-04");

export type TeamMember = {
  /** Anchor on the page and the JSON-LD `@id` fragment. */
  id: string;
  name: string;
  role: string;
  /** Served from `public/`. Without it the card shows the initials. */
  photo?: string;
  bio: readonly string[];
  highlights: readonly string[];
  /** schema.org `knowsAbout`. */
  knowsAbout: readonly string[];
  /** Public profiles for schema.org `sameAs`. */
  sameAs?: readonly string[];
};

export const TEAM: readonly TeamMember[] = [
  {
    id: "michal-rutkowski",
    name: "Michał Rutkowski",
    photo: "/zespol/michal-rutkowski.webp",
    sameAs: ["https://www.linkedin.com/in/micha%C5%82-rutkowski-69b099124/"],
    role: "Założyciel, twórca aplikacji SurvivorQuest",
    bio: [
      "Przez 12 lat, od 2012 do 2024 roku, jako event manager przy Hard-Team zaplanował i poprowadził ponad 150 eventów firmowych: teambuildingi, gry terenowe i integracyjne, konferencje i imprezy firmowe — zwykle dla 20–300 osób, a największy dla 1500. Klientami były zarówno kilkunastoosobowe start-upy, jak i jeden z największych banków w Polsce.",
      "Pracował bezpośrednio z hotelami konferencyjnymi — jako instruktor, animator i sędzia rozgrywek — i odpowiadał za technikę eventową: nagłośnienie, ekrany LED, rejestrację uczestników i gry na tabletach.",
      "Równolegle przez lata zajmował się technologią w Samsungu — wdrożeniami ekranów LED w 12 krajach i integracjami aplikacji. Tę wiedzę wykorzystał, pisząc od zera SurvivorQuest: aplikację na tablety, panel prowadzącego i serwer, na których działają wszystkie nasze gry.",
    ],
    highlights: [
      "12 lat w eventach firmowych",
      "Ponad 150 zrealizowanych eventów",
      "Grupy do 1500 osób",
      "Autor aplikacji SurvivorQuest",
    ],
    knowsAbout: [
      "organizacja eventów firmowych",
      "teambuilding",
      "gry terenowe",
      "gry hotelowe",
      "technika eventowa",
      "aplikacje mobilne",
    ],
  },
  {
    id: "agnieszka-rutkowska",
    name: "Agnieszka Rutkowska",
    photo: "/zespol/agnieszka-rutkowska.webp",
    sameAs: ["https://www.linkedin.com/in/agnieszka-rutkowska-b4690415a/"],
    role: "Event manager",
    bio: [
      "Od 3 lat prowadzi gry i aktywności integracyjne przy Hard-Team — jako prowadząca, instruktorka i speakerka, odpowiedzialna także za stronę techniczną eventów.",
      "W SQ-Events prowadzi gry na miejscu i dba o to, żeby dzień eventu przebiegł zgodnie z planem: od rozstawienia stanowisk, przez briefing drużyn, po ogłoszenie wyników.",
    ],
    highlights: ["3 lata prowadzenia gier i integracji", "Instruktorka i speakerka", "Technika eventowa"],
    knowsAbout: ["prowadzenie gier integracyjnych", "teambuilding", "technika eventowa"],
  },
];

export const ABOUT_STORY: readonly string[] = [
  "SQ-Events powstało, żeby wnieść do eventów firmowych technologię, która naprawdę coś zmienia. Większość firm na rynku prowadzi wszystkie gry według jednego schematu — te same tablety, te same zadania, inna tylko nazwa. My łączymy doświadczenie eventowe z programistycznym, więc każdą grę możemy zbudować pod konkretnego klienta: z zadaniami o jego firmie, mechaniką dobraną do grupy i — jeśli trzeba — nowym typem zadania dopisanym specjalnie na ten event.",
  "Zauważyliśmy też lukę: na rynku brakuje dobrych teambuildingów w pomieszczeniach, które wykorzystują hotel czy inny obiekt jako planszę, a nie tylko jako salę, w której się siedzi. Dlatego gry hotelowe — rozgrywane w salach, na korytarzach i w lobby, niezależne od pogody — są dla nas równie ważne jak gry w terenie.",
];
