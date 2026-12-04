import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import {
  getContactEmail,
  getContactPhone,
  toDialablePhone,
} from "@/lib/contact";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/site-url";
import { WHY_APP } from "@/features/landing/model/content";
import {
  LOCATION_AREAS,
  toLocationPath,
} from "@/features/locations/model/locations";
import {
  APP_FAQ,
  APP_PAGE_PATH,
  APP_SCREENSHOTS,
  APP_TASK_TYPES,
} from "@/features/app-showcase/model/app-showcase";

/**
 * `/aplikacja` — what the teams actually see on the tablet.
 *
 * The four "why our app" points are taken from the landing copy rather than
 * retyped, so the two pages cannot describe the app differently.
 */
export function AppShowcasePage() {
  const contactEmail = getContactEmail();
  const contactPhone = getContactPhone();
  const siteUrl = getSiteUrl();
  const pageUrl = toAbsoluteUrl(APP_PAGE_PATH);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        name: "SurvivorQuest",
        applicationCategory: "GameApplication",
        operatingSystem: "Android",
        description:
          "Aplikacja na tablety do gier terenowych, gier hotelowych i quizów drużynowych dla firm: 19 typów zadań, mapa, kody QR i ranking na żywo. Używana przez SQ-Events na eventach integracyjnych.",
        inLanguage: ["pl", "en", "uk", "ru"],
        url: pageUrl,
        screenshot: APP_SCREENSHOTS.map((shot) => toAbsoluteUrl(shot.src)),
        author: { "@id": `${siteUrl}#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: APP_FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "SQ-Events",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Aplikacja",
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <header className="max-w-3xl space-y-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-ivory sm:text-4xl">
            Aplikacja do gier terenowych i hotelowych na tabletach
          </h1>
          <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
            Wszystkie nasze gry działają w SurvivorQuest — aplikacji, którą
            napisaliśmy i rozwijamy sami. Drużyny dostają od nas tablety z mapą,
            zadaniami i rankingiem na żywo, a prowadzący widzi całą grę na
            bieżąco. Poniżej prawdziwe ekrany z gier, które prowadzimy.
          </p>
        </header>

        <section aria-label="Zrzuty ekranu aplikacji" className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-ivory">
            Tak wygląda gra na tablecie
          </h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {APP_SCREENSHOTS.map((shot) => (
              <li key={shot.src}>
                <figure className="space-y-2">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={600}
                    height={960}
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="h-auto w-full rounded-xl border border-line/70"
                  />
                  <figcaption className="text-xs leading-relaxed text-ivory-faint sm:text-sm">
                    {shot.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid max-w-3xl gap-6">
          {WHY_APP.map((item) => (
            <div key={item.title} className="space-y-2">
              <h2 className="text-xl font-semibold tracking-tight text-ivory">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </section>

        <section className="max-w-3xl rounded-2xl border border-line/70 bg-graphite/85 p-5 sm:p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-soft">
            19 typów zadań
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {APP_TASK_TYPES.map((type) => (
              <li
                key={type}
                className="rounded-full border border-line/70 px-3 py-1 text-sm text-ivory-muted"
              >
                {type}
              </li>
            ))}
          </ul>
        </section>

        <section className="max-w-3xl space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-ivory">
            Częste pytania o aplikację
          </h2>
          {APP_FAQ.map((item) => (
            <div key={item.question} className="space-y-1">
              <h3 className="font-semibold text-ivory">{item.question}</h3>
              <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
                {item.answer}
              </p>
            </div>
          ))}
        </section>

        <section
          aria-label="Kontakt"
          className="max-w-3xl rounded-2xl bg-ink p-5 sm:p-6"
        >
          <h2 className="font-semibold text-ivory">
            Chcecie zobaczyć aplikację na żywo?
          </h2>
          <p className="mt-2 text-sm text-ivory-muted">
            Podaj liczbę osób, termin i miejsce — wrócimy z propozycją gry i
            wyceną, zwykle w ten sam dzień roboczy.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`tel:${toDialablePhone(contactPhone)}`}
              className="inline-flex items-center justify-center rounded-xl bg-graphite px-5 py-3 text-sm font-semibold text-ivory transition hover:-translate-y-0.5 hover:bg-graphite-hi hover:text-amber-soft"
            >
              {contactPhone}
            </Link>
            <Link
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center justify-center rounded-xl bg-graphite px-5 py-3 text-sm font-semibold text-ivory transition hover:-translate-y-0.5 hover:bg-graphite-hi hover:text-amber-soft"
            >
              {contactEmail}
            </Link>
          </div>
        </section>

        <nav
          aria-label="Gdzie działamy"
          className="max-w-3xl text-sm text-ivory-faint"
        >
          <p>Gdzie gramy:</p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {LOCATION_AREAS.map((area) => (
              <li key={area.slug}>
                <Link
                  href={toLocationPath(area)}
                  className="text-amber underline-offset-4 hover:underline"
                >
                  {area.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            <Link
              href="/"
              className="text-amber underline-offset-4 hover:underline"
            >
              ← Strona główna
            </Link>
          </p>
        </nav>
      </main>
    </>
  );
}
