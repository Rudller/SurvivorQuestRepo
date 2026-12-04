import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site-url";
import { AboutPage } from "@/features/about/components/about-page";
import { ABOUT_PAGE_PATH } from "@/features/about/model/about";

const TITLE = "Kto stoi za SQ-Events — zespół i doświadczenie";
const DESCRIPTION =
  "Michał Rutkowski — 12 lat w eventach firmowych i ponad 150 zrealizowanych eventów, twórca aplikacji SurvivorQuest — i Agnieszka Rutkowska, event manager. Poznaj ludzi za SQ-Events.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: ABOUT_PAGE_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: ABOUT_PAGE_PATH,
    type: "profile",
    locale: "pl_PL",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function AboutRoute() {
  return <AboutPage />;
}
