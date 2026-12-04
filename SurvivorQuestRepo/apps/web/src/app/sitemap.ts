import type { MetadataRoute } from "next";
import { OFFERS, toOfferPath } from "@/features/offers/model/offers";
import { toAbsoluteUrl } from "@/lib/site-url";
import {
  LOCATION_AREAS,
  LOCATIONS_LAST_MODIFIED,
  toLocationPath,
} from "@/features/locations/model/locations";
import { APP_PAGE_LAST_MODIFIED, APP_PAGE_PATH } from "@/features/app-showcase/model/app-showcase";
import { ABOUT_PAGE_LAST_MODIFIED, ABOUT_PAGE_PATH } from "@/features/about/model/about";
import { PARTNERS_PAGE_LAST_MODIFIED, PARTNERS_PAGE_PATH } from "@/features/partners/model/partners";
import { GUIDES, GUIDES_PATH, toGuidePath } from "@/features/guides/model/guides";

type RouteConfig = {
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastModified: Date;
};

const OFFERS_LAST_MODIFIED = new Date("2026-09-16");

const ROUTE_CONFIG: Record<string, RouteConfig> = {
  "/": { changeFrequency: "weekly", priority: 1, lastModified: new Date("2026-12-04") },
  [PARTNERS_PAGE_PATH]: { changeFrequency: "monthly", priority: 0.9, lastModified: PARTNERS_PAGE_LAST_MODIFIED },
  [ABOUT_PAGE_PATH]: { changeFrequency: "monthly", priority: 0.7, lastModified: ABOUT_PAGE_LAST_MODIFIED },
  [APP_PAGE_PATH]: { changeFrequency: "monthly", priority: 0.8, lastModified: APP_PAGE_LAST_MODIFIED },
  "/oferta": { changeFrequency: "monthly", priority: 0.8, lastModified: OFFERS_LAST_MODIFIED },
  "/polityka-prywatnosci": { changeFrequency: "yearly", priority: 0.3, lastModified: new Date("2026-01-01") },
  "/polityka-cookies": { changeFrequency: "yearly", priority: 0.3, lastModified: new Date("2026-01-01") },
};

/* Built from the registry so a new offer is listed without a second edit here.
   The `/o/*` short links stay out — they are print redirects, not content. */
const OFFER_ROUTES: MetadataRoute.Sitemap = OFFERS.map((offer) => ({
  url: toAbsoluteUrl(toOfferPath(offer)),
  changeFrequency: "monthly",
  priority: 0.8,
  lastModified: OFFERS_LAST_MODIFIED,
}));

/* Local landing pages rank right under the home page: they are what an
   "integracja firmowa <miasto>" search should land on. */
const LOCATION_ROUTES: MetadataRoute.Sitemap = LOCATION_AREAS.map((area) => ({
  url: toAbsoluteUrl(toLocationPath(area)),
  changeFrequency: "monthly",
  priority: 0.9,
  lastModified: LOCATIONS_LAST_MODIFIED,
}));

/* Guides: each one dated by its own last edit; the index by the newest guide. */
const GUIDE_ROUTES: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
  url: toAbsoluteUrl(toGuidePath(guide)),
  changeFrequency: "monthly",
  priority: 0.7,
  lastModified: new Date(guide.dateModified),
}));

const GUIDES_INDEX_ROUTE: MetadataRoute.Sitemap[number] = {
  url: toAbsoluteUrl(GUIDES_PATH),
  changeFrequency: "weekly",
  priority: 0.6,
  lastModified: new Date(
    GUIDES.reduce((latest, guide) => (guide.dateModified > latest ? guide.dateModified : latest), "2026-12-04"),
  ),
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.entries(ROUTE_CONFIG).map(([path, config]) => ({
      url: toAbsoluteUrl(path),
      ...config,
    })),
    ...LOCATION_ROUTES,
    GUIDES_INDEX_ROUTE,
    ...GUIDE_ROUTES,
    ...OFFER_ROUTES,
  ];
}
