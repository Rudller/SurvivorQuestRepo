import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { GUIDES, formatGuideDate, toGuidePath } from "@/features/guides/model/guides";

/** `/poradniki` — list of all guides, newest first. */
export function GuidesIndexPage() {
  const guides = [...GUIDES].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-ivory sm:text-4xl">
            Poradniki: integracja firmowa i gry dla zespołów
          </h1>
          <p className="text-sm leading-relaxed text-ivory-muted sm:text-base">
            Praktyczne wskazówki, jak zaplanować integrację firmową — w hotelu, w terenie i wieczorem po konferencji.
            Piszemy z doświadczenia przy eventach dla grup od kilkunastu do kilkuset osób.
          </p>
        </header>

        <ul className="space-y-4">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={toGuidePath(guide)}
                className="block rounded-2xl border border-line/70 bg-graphite/85 p-5 transition hover:-translate-y-0.5 hover:border-amber/60 hover:bg-graphite-hi sm:p-6"
              >
                <h2 className="text-xl font-semibold tracking-tight text-ivory sm:text-2xl">{guide.title}</h2>
                <p className="mt-1 text-xs text-ivory-faint">
                  {guide.authorName} · {formatGuideDate(guide.datePublished)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted">{guide.metaDescription}</p>
                <p className="mt-4 text-sm font-semibold text-amber">Czytaj →</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  );
}
