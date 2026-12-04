import type { Metadata } from "next";
import { OG_IMAGE } from "@/lib/site-url";
import { PartnersPage } from "@/features/partners/components/partners-page";
import { PARTNERS_PAGE_PATH } from "@/features/partners/model/partners";

const TITLE = "Gry integracyjne dla hoteli i agencji | SQ-Events";
const DESCRIPTION =
  "Gra hotelowa jako gotowa atrakcja dla grup w hotelu konferencyjnym i gra integracyjna do programu klienta agencji eventowej. Warszawa i Mazowsze, tablety i prowadzący w cenie.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PARTNERS_PAGE_PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PARTNERS_PAGE_PATH,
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

export default function PartnersRoute() {
  return <PartnersPage />;
}
