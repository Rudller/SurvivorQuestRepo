import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getContactEmail, getContactPhone, toDialablePhone } from "@/lib/contact";
import { getSiteUrl, toAbsoluteUrl } from "@/lib/site-url";
import { APP_PAGE_PATH } from "@/features/app-showcase/model/app-showcase";
import { ABOUT_PAGE_PATH, ABOUT_STORY, TEAM, type TeamMember } from "@/features/about/model/about";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

function MemberPhoto({ member }: { member: TeamMember }) {
  if (member.photo) {
    return (
      <Image
        src={member.photo}
        alt={`${member.name} — ${member.role}, SQ-Events`}
        width={320}
        height={320}
        className="size-28 shrink-0 rounded-2xl object-cover sm:size-32"
      />
    );
  }
  return (
    <div
      aria-hidden
      className="flex size-28 shrink-0 items-center justify-center rounded-2xl bg-graphite text-3xl font-semibold text-amber sm:size-32"
    >
      {initials(member.name)}
    </div>
  );
}

/** `/o-nas` — the people behind SQ-Events, with Person markup tied to the Organization. */
export function AboutPage() {
  const contactEmail = getContactEmail();
  const contactPhone = getContactPhone();
  const siteUrl = getSiteUrl();
  const pageUrl = toAbsoluteUrl(ABOUT_PAGE_PATH);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        name: "Kto stoi za SQ-Events",
        about: { "@id": `${siteUrl}#organization` },
      },
      ...TEAM.map((member) => ({
        "@type": "Person",
        "@id": `${pageUrl}#${member.id}`,
        name: member.name,
        jobTitle: member.role,
        worksFor: { "@id": `${siteUrl}#organization` },
        knowsAbout: member.knowsAbout,
        ...(member.photo ? { image: toAbsoluteUrl(member.photo) } : {}),
        ...(member.sameAs?.length ? { sameAs: member.sameAs } : {}),
      })),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SQ-Events", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "O nas", item: pageUrl },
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
            Kto stoi za SQ-Events
          </h1>
          {ABOUT_STORY.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-ivory-muted sm:text-base">
              {paragraph}
            </p>
          ))}
        </header>

        <section aria-label="Zespół" className="space-y-6">
          {TEAM.map((member) => (
            <article
              key={member.id}
              id={member.id}
              className="scroll-mt-24 rounded-2xl border border-line/70 bg-graphite/85 p-5 sm:p-6"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <MemberPhoto member={member} />
                <div className="space-y-1">
                  <h2 className="text-xl font-semibold tracking-tight text-ivory sm:text-2xl">{member.name}</h2>
                  <p className="text-sm font-semibold text-amber-soft">{member.role}</p>
                  {member.sameAs?.map((url) =>
                    url.includes("linkedin.com") ? (
                      <a
                        key={url}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-sm text-amber underline-offset-4 hover:underline"
                      >
                        LinkedIn →
                      </a>
                    ) : null,
                  )}
                  <ul className="flex flex-wrap gap-2 pt-2">
                    {member.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-full border border-line/70 px-3 py-1 text-xs text-ivory-muted"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {member.bio.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-relaxed text-ivory-muted sm:text-base">
                    {paragraph}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </section>

        <p className="text-sm text-ivory-muted sm:text-base">
          Zobacz,{" "}
          <Link href={APP_PAGE_PATH} className="text-amber underline-offset-4 hover:underline">
            jak wygląda nasza aplikacja
          </Link>{" "}
          i{" "}
          <Link href="/#formaty" className="text-amber underline-offset-4 hover:underline">
            jakie gry prowadzimy
          </Link>
          .
        </p>

        <section aria-label="Kontakt" className="rounded-2xl bg-ink p-5 sm:p-6">
          <h2 className="font-semibold text-ivory">Porozmawiajmy o Waszym evencie</h2>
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
