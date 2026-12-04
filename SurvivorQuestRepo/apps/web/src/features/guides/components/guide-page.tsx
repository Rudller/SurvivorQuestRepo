import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getContactEmail, getContactPhone, toDialablePhone } from "@/lib/contact";
import { getSiteUrl, toAbsoluteUrl, OG_IMAGE } from "@/lib/site-url";
import { ABOUT_PAGE_PATH } from "@/features/about/model/about";
import { GUIDES_PATH, formatGuideDate, toGuidePath, type Guide } from "@/features/guides/model/guides";

/**
 * One guide article. `Article` JSON-LD names the author as the Person on
 * /o-nas, so the experience described there backs the advice given here.
 */
export function GuidePage({ guide }: { guide: Guide }) {
  const contactEmail = getContactEmail();
  const contactPhone = getContactPhone();
  const siteUrl = getSiteUrl();
  const pageUrl = toAbsoluteUrl(toGuidePath(guide));
  const authorUrl = `${toAbsoluteUrl(ABOUT_PAGE_PATH)}#${guide.authorId}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${pageUrl}#article`,
        headline: guide.title,
        description: guide.metaDescription,
        url: pageUrl,
        mainEntityOfPage: pageUrl,
        inLanguage: "pl-PL",
        datePublished: guide.datePublished,
        dateModified: guide.dateModified,
        image: toAbsoluteUrl(OG_IMAGE.url),
        author: { "@type": "Person", "@id": authorUrl, name: guide.authorName, url: authorUrl },
        publisher: { "@id": `${siteUrl}#organization` },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: guide.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SQ-Events", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Poradniki", item: toAbsoluteUrl(GUIDES_PATH) },
          { "@type": "ListItem", position: 3, name: guide.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <article className="space-y-8">
          <header className="space-y-4">
            <p className="text-sm text-ivory-faint">
              <Link href={GUIDES_PATH} className="text-amber underline-offset-4 hover:underline">
                Poradniki
              </Link>
            </p>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-ivory sm:text-4xl">{guide.title}</h1>
            <p className="text-sm text-ivory-faint">
              <Link href={`${ABOUT_PAGE_PATH}#${guide.authorId}`} className="underline-offset-4 hover:text-amber hover:underline">
                {guide.authorName}
              </Link>
              {" · "}
              <time dateTime={guide.dateModified}>{formatGuideDate(guide.dateModified)}</time>
            </p>
            <p className="text-base leading-relaxed text-ivory-muted">{guide.lead}</p>
          </header>

          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold tracking-tight text-ivory sm:text-2xl">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-ivory-muted sm:text-base">
                  {paragraph}
                </p>
              ))}
              {section.list ? (
                <ul className="space-y-2">
                  {section.list.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-ivory-muted sm:text-base">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-ivory sm:text-2xl">Częste pytania</h2>
            {guide.faq.map((item) => (
              <div key={item.question} className="space-y-1">
                <h3 className="font-semibold text-ivory">{item.question}</h3>
                <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">{item.answer}</p>
              </div>
            ))}
          </section>
        </article>

        <nav aria-label="Zobacz też" className="rounded-2xl border border-line/70 bg-graphite/85 p-5 sm:p-6">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-amber-soft">Zobacz też</h2>
          <ul className="mt-4 space-y-2">
            {guide.related.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-amber underline-offset-4 hover:underline sm:text-base">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-label="Kontakt" className="rounded-2xl bg-ink p-5 sm:p-6">
          <h2 className="font-semibold text-ivory">Planujecie integrację w hotelu?</h2>
          <p className="mt-2 text-sm text-ivory-muted">
            Podaj liczbę osób, termin i miejsce — wrócimy z propozycją gry i wyceną, zwykle w ten sam dzień roboczy.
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
      </main>
    </>
  );
}
