import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import {
  getContactEmail,
  getContactPhone,
  toDialablePhone,
} from "@/lib/contact";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/site-url";
import { EVENT_FORMATS, PROCESS_STEPS } from "@/features/landing/model/content";
import { APP_PAGE_PATH } from "@/features/app-showcase/model/app-showcase";
import { PARTNERS_PAGE_PATH } from "@/features/partners/model/partners";
import {
  LOCATION_AREAS,
  toLocationPath,
  type LocationArea,
} from "@/features/locations/model/locations";

/**
 * One layout for every local landing page, rendered from a registry entry.
 *
 * Same visual language as the offer pages: a narrow column, one H1 with the
 * area's main phrase, then the copy, the venues, local questions and contact.
 * The JSON-LD repeats the visible text and nothing more — structured data that
 * claims what the page does not say is ignored or penalised.
 */
export function LocationPage({ area }: { area: LocationArea }) {
  const contactEmail = getContactEmail();
  const contactPhone = getContactPhone();
  const siteUrl = getSiteUrl();
  const pageUrl = toAbsoluteUrl(toLocationPath(area));
  const otherAreas = LOCATION_AREAS.filter((other) => other.slug !== area.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: area.title,
        serviceType: "Organizacja eventów firmowych",
        url: pageUrl,
        description: area.metaDescription,
        provider: { "@id": `${siteUrl}#organization` },
        areaServed: area.areaServed.map((place) => ({
          "@type": place.type,
          name: place.name,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: area.faq.map((item) => ({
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
          { "@type": "ListItem", position: 2, name: area.name, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <header className="space-y-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-ivory sm:text-4xl">
            {area.title}
          </h1>
          <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
            {area.lead}
          </p>
        </header>

        <section className="space-y-4">
          {area.body.map((paragraph) => (
            <p
              key={paragraph}
              className="text-sm leading-relaxed text-ivory-muted sm:text-base"
            >
              {paragraph}
            </p>
          ))}
        </section>

        {area.screenshot ? (
          <figure className="mx-auto w-full max-w-xs space-y-2">
            <Image
              src={area.screenshot.src}
              alt={area.screenshot.alt}
              width={600}
              height={960}
              sizes="320px"
              className="h-auto w-full rounded-xl border border-line/70"
            />
            <figcaption className="text-center text-xs text-ivory-faint">
              {area.screenshot.caption}
            </figcaption>
          </figure>
        ) : null}

        <section className="rounded-2xl border border-line/70 bg-graphite/85 p-5 sm:p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-soft">
            {area.placesHeading}
          </h2>
          <ul className="mt-4 space-y-3">
            {area.places.map((place) => (
              <li
                key={place}
                className="flex gap-3 text-sm text-ivory-muted sm:text-base"
              >
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-amber"
                  aria-hidden
                />
                <span>{place}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-ivory">
            Formaty, które prowadzimy
          </h2>
          <ul className="space-y-2">
            {EVENT_FORMATS.map((format) => (
              <li
                key={format.id}
                className="text-sm text-ivory-muted sm:text-base"
              >
                <Link
                  href={`/#${format.id}`}
                  className="font-semibold text-amber underline-offset-4 hover:underline"
                >
                  {format.title}
                </Link>{" "}
                — {format.tagline}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-ivory">
            Jak to wygląda krok po kroku
          </h2>
          {PROCESS_STEPS.map((step) => (
            <div key={step.title} className="space-y-1">
              <h3 className="font-semibold text-ivory">{step.title}</h3>
              <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
                {step.description}
              </p>
            </div>
          ))}
          <p className="text-sm text-ivory-muted sm:text-base">
            Drużyny grają na naszych tabletach —{" "}
            <Link
              href={APP_PAGE_PATH}
              className="text-amber underline-offset-4 hover:underline"
            >
              zobacz, jak wygląda aplikacja
            </Link>
            .
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-ivory">
            Częste pytania
          </h2>
          {area.faq.map((item) => (
            <div key={item.question} className="space-y-1">
              <h3 className="font-semibold text-ivory">{item.question}</h3>
              <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
                {item.answer}
              </p>
            </div>
          ))}
        </section>

        <section aria-label="Kontakt" className="rounded-2xl bg-ink p-5 sm:p-6">
          <h2 className="font-semibold text-ivory">
            Zapytaj o termin i wycenę
          </h2>
          <p className="mt-2 text-sm text-ivory-muted">
            Podaj liczbę osób, termin i miejsce — wrócimy z propozycją formatu i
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

        <p className="text-sm text-ivory-muted sm:text-base">
          Prowadzisz hotel konferencyjny albo agencję eventową?{" "}
          <Link href={PARTNERS_PAGE_PATH} className="text-amber underline-offset-4 hover:underline">
            Zobacz, jak współpracujemy z hotelami i agencjami
          </Link>
          .
        </p>

        <nav aria-label="Inne obszary" className="text-sm text-ivory-faint">
          <p>Działamy też tutaj:</p>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
            {otherAreas.map((other) => (
              <li key={other.slug}>
                <Link
                  href={toLocationPath(other)}
                  className="text-amber underline-offset-4 hover:underline"
                >
                  {other.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4">
            Więcej o formatach i zdjęcia:{" "}
            <Link
              href="/"
              className="text-amber underline-offset-4 hover:underline"
            >
              sq-events.pl
            </Link>
            {" · "}
            <Link
              href="/oferta"
              className="text-amber underline-offset-4 hover:underline"
            >
              oferta PDF
            </Link>
          </p>
        </nav>
      </main>
    </>
  );
}
