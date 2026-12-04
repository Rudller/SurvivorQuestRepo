import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site-url";
import { GuidesIndexPage } from "@/features/guides/components/guides-index-page";
import { GUIDES_PATH } from "@/features/guides/model/guides";

const TITLE = "Poradniki o integracji firmowej | SQ-Events";
const DESCRIPTION =
  "Jak zaplanować integrację firmową w hotelu, w terenie i wieczorem po konferencji. Praktyczne poradniki od organizatorów gier dla firm z Warszawy i Mazowsza.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: GUIDES_PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: GUIDES_PATH, type: "website", locale: "pl_PL", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE.url] },
};

export default function GuidesRoute() {
  return <GuidesIndexPage />;
}
