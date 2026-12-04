import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getContactEmail, getContactPhone, toDialablePhone } from "@/lib/contact";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/site-url";
import { EVENT_FORMATS } from "@/features/landing/model/content";
import { APP_PAGE_PATH } from "@/features/app-showcase/model/app-showcase";
import { ABOUT_PAGE_PATH } from "@/features/about/model/about";
import {
  PARTNERS_PAGE_PATH,
  PARTNER_AUDIENCES,
  PARTNER_FAQ,
  PARTNER_STEPS,
} from "@/features/partners/model/partners";

/** `/dla-hoteli-i-agencji` — offer for conference hotels and event agencies. */
export function PartnersPage() {
  const contactEmail = getContactEmail();
  const contactPhone = getContactPhone();
  const siteUrl = getSiteUrl();
  const pageUrl = toAbsoluteUrl(PARTNERS_PAGE_PATH);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...PARTNER_AUDIENCES.map((audience) => ({
        "@type": "Service",
        "@id": `${pageUrl}#${audience.id}`,
        name: `Gry integracyjne ${audience.title.toLowerCase()}`,
        serviceType: "Gra integracyjna dla grup firmowych",
        description: audience.lead,
        provider: { "@id": `${siteUrl}#organization` },
        audience: {
          "@type": "BusinessAudience",
          audienceType: audience.id === "hotele" ? "Hotele konferencyjne" : "Agencje eventowe",
        },
        areaServed: [
          { "@type": "City", name: "Warszawa" },
          { "@type": "AdministrativeArea", name: "województwo mazowieckie" },
        ],
        url: `${pageUrl}#${audience.id}`,
      })),
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: PARTNER_FAQ.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SQ-Events", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Dla hoteli i agencji", item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-10 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <header className="space-y-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-ivory sm:text-4xl">
            Gry integracyjne dla hoteli i agencji eventowych
          </h1>
          <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
            Hotel konferencyjny może zaproponować grupom gotową atrakcję integracyjną, a agencja eventowa — dodać
            do programu klienta grę, która nie wymaga od niej żadnej organizacji. Przyjeżdżamy z tabletami,
            prowadzącymi i scenariuszem ułożonym pod miejsce. Działamy w Warszawie i na całym Mazowszu.
          </p>
          <nav aria-label="Na tej stronie" className="flex flex-wrap gap-3 text-sm">
            {PARTNER_AUDIENCES.map((audience) => (
              <a
                key={audience.id}
                href={`#${audience.id}`}
                className="rounded-full border border-line/70 px-4 py-1.5 text-ivory-muted transition hover:border-amber/60 hover:text-amber-soft"
              >
                {audience.title}
              </a>
            ))}
          </nav>
        </header>

        {PARTNER_AUDIENCES.map((audience) => (
          <section
            key={audience.id}
            id={audience.id}
            className="scroll-mt-24 rounded-2xl border border-line/70 bg-graphite/85 p-5 sm:p-6"
          >
            <h2 className="text-xl font-semibold tracking-tight text-ivory sm:text-2xl">{audience.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory-muted sm:text-base">{audience.lead}</p>
            <ul className="mt-4 space-y-3">
              {audience.points.map((point) => (
                <li key={point} className="flex gap-3 text-sm text-ivory-muted sm:text-base">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <figure className="mx-auto w-full max-w-xs space-y-2">
          <Image
            src="/aplikacja/mapa-gry-hotel-narvil.webp"
            alt="Mapa gry na tablecie: teren Hotelu Narvil w Serocku z punktami zadań rozmieszczonymi wokół obiektu"
            width={600}
            height={960}
            sizes="320px"
            className="h-auto w-full rounded-xl border border-line/70"
          />
          <figcaption className="text-center text-xs text-ivory-faint">
            Gra ułożona pod obiekt: punkty zadań na terenie Hotelu Narvil w Serocku.
          </figcaption>
        </figure>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-ivory">Jak wygląda współpraca</h2>
          {PARTNER_STEPS.map((step) => (
            <div key={step.title} className="space-y-1">
              <h3 className="font-semibold text-ivory">{step.title}</h3>
              <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">{step.description}</p>
            </div>
          ))}
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold tracking-tight text-ivory">Co możemy poprowadzić</h2>
          <ul className="space-y-2">
            {EVENT_FORMATS.map((format) => (
              <li key={format.id} className="text-sm text-ivory-muted sm:text-base">
                <Link href={`/#${format.id}`} className="font-semibold text-amber underline-offset-4 hover:underline">
                  {format.title}
                </Link>{" "}
                — {format.tagline}
              </li>
            ))}
          </ul>
          <p className="text-sm text-ivory-muted sm:text-base">
            Wszystkie gry działają w naszej aplikacji —{" "}
            <Link href={APP_PAGE_PATH} className="text-amber underline-offset-4 hover:underline">
              zobacz, jak wygląda na tablecie
            </Link>
            , i{" "}
            <Link href={ABOUT_PAGE_PATH} className="text-amber underline-offset-4 hover:underline">
              poznaj zespół
            </Link>
            .
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold tracking-tight text-ivory">Częste pytania hoteli i agencji</h2>
          {PARTNER_FAQ.map((item) => (
            <div key={item.question} className="space-y-1">
              <h3 className="font-semibold text-ivory">{item.question}</h3>
              <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">{item.answer}</p>
            </div>
          ))}
        </section>

        <section aria-label="Kontakt" className="rounded-2xl bg-ink p-5 sm:p-6">
          <h2 className="font-semibold text-ivory">Porozmawiajmy o współpracy</h2>
          <p className="mt-2 text-sm text-ivory-muted">
            Napiszcie, jaki to obiekt lub jaki klient, ile osób i w jakim terminie — wrócimy z propozycją zwykle w ten
            sam dzień roboczy.
          </p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`tel:${toDialablePhone(contactPhone)}`}
              className="inline-flex items-center justify-center rounded-xl bg-graphite px-5 py-3 text-sm font-semibold text-ivory transition hover:-translate-y-0.5 hover:bg-graphite-hi hover:text-amber-soft"
            >
              {contactPhone}
            </Link>
            <Link
              href={`mailto:${contactEmail}?subject=${encodeURIComponent("Współpraca: hotel / agencja eventowa")}`}
              className="inline-flex items-center justify-center rounded-xl bg-graphite px-5 py-3 text-sm font-semibold text-ivory transition hover:-translate-y-0.5 hover:bg-graphite-hi hover:text-amber-soft"
            >
              {contactEmail}
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
