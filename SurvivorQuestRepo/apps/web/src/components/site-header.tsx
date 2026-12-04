import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "@/components/wordmark";
import { getContactEmail, getContactPhone, toDialablePhone } from "@/lib/contact";
import { SOCIAL_LABELS, SOCIAL_PROFILES, type SocialNetwork } from "@/lib/social";
import { LandingHeaderVisibilityController } from "@/features/landing/components/landing-header-visibility-controller";
import { LandingNav } from "@/features/landing/components/landing-nav";

type NavItem = { href: string; label: string };

/**
 * The one menu, identical on every page so it does not change under the
 * visitor as they move between pages. Home-page sections are written as
 * "/#id"; on the home page itself `SiteHeader` turns them into "#id" so they
 * smooth-scroll instead of reloading.
 */
export const SITE_NAV_ITEMS: readonly NavItem[] = [
  { href: "/#formaty", label: "Formaty" },
  { href: "/aplikacja", label: "Aplikacja" },
  { href: "/gry-integracyjne-mazowsze", label: "Gdzie działamy" },
  { href: "/oferta", label: "Oferta" },
  { href: "/o-nas", label: "O nas" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#kontakt", label: "Kontakt" },
];

/* Dark text on the amber strip: obsidian on #f5a623 is ~9:1 contrast. Hover
   drops to 70% instead of changing hue, since amber is already the accent. */
const STRIP_LINK_CLASS =
  "inline-flex items-center gap-1.5 font-medium text-obsidian transition hover:opacity-70 focus-visible:underline focus-visible:outline-none";

function SocialIcon({ network }: { network: SocialNetwork }) {
  const common = { width: 16, height: 16, viewBox: "0 0 24 24", "aria-hidden": true } as const;
  switch (network) {
    case "facebook":
      return (
        <svg {...common} fill="currentColor">
          <path d="M14 8h2.5V4.5H14c-2.8 0-4 1.8-4 4.3V11H7.5v3.5H10V21h3.5v-6.5H16l.6-3.5h-3.1V9c0-.6.4-1 1-1z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={2}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common} fill="currentColor">
          <rect x="3" y="9" width="3.5" height="12" />
          <circle cx="4.75" cy="5" r="2" />
          <path d="M9.5 9H13v1.7c.6-1 1.8-2 3.7-2 3.2 0 3.8 2.1 3.8 4.8V21H17v-6.6c0-1.5-.3-2.7-1.9-2.7-1.6 0-2.1 1.2-2.1 2.7V21H9.5z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common} fill="currentColor">
          <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2 27 27 0 0 0 2 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8A27 27 0 0 0 22 12a27 27 0 0 0-.4-4.8zM10 15V9l5.2 3z" />
        </svg>
      );
  }
}

/**
 * Thin contact strip above the header, in normal flow: it scrolls away with
 * the page while the header below stays sticky, so the sticky height (and the
 * scroll offsets tuned to it) does not change.
 */
export function ContactStrip() {
  const contactEmail = getContactEmail();
  const contactPhone = getContactPhone();

  return (
    <div data-contact-strip className="w-full bg-amber text-xs">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <a href={`tel:${toDialablePhone(contactPhone)}`} className={STRIP_LINK_CLASS}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            {contactPhone}
          </a>
          <a href={`mailto:${contactEmail}`} className={`${STRIP_LINK_CLASS} min-w-0`}>
            <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden className="shrink-0">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
            <span className="hidden truncate sm:inline">{contactEmail}</span>
            <span className="sr-only sm:hidden">{contactEmail}</span>
          </a>
        </div>

        {SOCIAL_PROFILES.length > 0 ? (
          <ul className="flex items-center gap-3">
            {SOCIAL_PROFILES.map((profile) => (
              <li key={profile.url}>
                <a
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`SQ-Events na ${SOCIAL_LABELS[profile.network]}`}
                  className={STRIP_LINK_CLASS}
                >
                  <SocialIcon network={profile.network} />
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}

/** Contact strip + sticky header with logo and the site menu. */
export function SiteHeader({ isHomePage = false }: { isHomePage?: boolean }) {
  const navItems = isHomePage
    ? SITE_NAV_ITEMS.map((item) => ({ ...item, href: item.href.replace(/^\/#/, "#") }))
    : SITE_NAV_ITEMS;

  return (
    <>
      <ContactStrip />
      <LandingHeaderVisibilityController />
      <header
        id="landing-top-bar"
        className="sticky top-0 z-30 w-full bg-obsidian/92 backdrop-blur-xl transition-transform duration-300 supports-[backdrop-filter]:bg-obsidian/78"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo-sq-events.png" alt="Logo SQ-Events" width={67} height={40} className="h-10 w-auto" />
            <div>
              <p className="text-[11px] font-medium">
                <Wordmark />
              </p>
              <p className="text-xs text-ivory-muted">Interaktywne gry dla firm</p>
            </div>
          </Link>

          <LandingNav items={navItems} />
        </div>
      </header>
    </>
  );
}
