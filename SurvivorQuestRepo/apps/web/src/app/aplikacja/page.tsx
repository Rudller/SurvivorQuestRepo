import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site-url";
import { AppShowcasePage } from "@/features/app-showcase/components/app-showcase-page";
import { APP_PAGE_PATH } from "@/features/app-showcase/model/app-showcase";

const TITLE = "Aplikacja do gier terenowych na tabletach | SQ-Events";
const DESCRIPTION =
  "SurvivorQuest — nasza aplikacja do gier terenowych, gier hotelowych i quizów dla firm. 19 typów zadań, mapa, kody QR i ranking na żywo. Zobacz ekrany z prawdziwych gier.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: APP_PAGE_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: APP_PAGE_PATH,
    type: "website",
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

export default function AppPage() {
  return <AppShowcasePage />;
}
