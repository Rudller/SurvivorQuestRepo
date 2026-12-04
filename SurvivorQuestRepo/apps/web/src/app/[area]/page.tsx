import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OG_IMAGE } from "@/lib/site-url";
import { LocationPage } from "@/features/locations/components/location-page";
import {
  LOCATION_AREAS,
  findLocationArea,
  toLocationPath,
} from "@/features/locations/model/locations";

type AreaRouteProps = {
  params: Promise<{ area: string }>;
};

/* Root-level dynamic segment: only the slugs in the registry exist, anything
   else is a 404 at build time rather than a page rendered on demand. Static
   routes (/oferta, /galeria, /o, ...) always win over this segment. */
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCATION_AREAS.map((area) => ({ area: area.slug }));
}

export async function generateMetadata({ params }: AreaRouteProps): Promise<Metadata> {
  const { area: slug } = await params;
  const area = findLocationArea(slug);
  if (!area) {
    return {};
  }

  const path = toLocationPath(area);
  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: area.metaTitle,
      description: area.metaDescription,
      url: path,
      type: "website",
      locale: "pl_PL",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: area.metaTitle,
      description: area.metaDescription,
      images: [OG_IMAGE.url],
    },
  };
}

export default async function AreaPage({ params }: AreaRouteProps) {
  const { area: slug } = await params;
  const area = findLocationArea(slug);
  if (!area) {
    notFound();
  }

  return <LocationPage area={area} />;
}
