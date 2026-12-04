/**
 * Company social profiles — the only place they are listed.
 *
 * Read by the contact strip at the top of every page and by the JSON-LD
 * `Organization.sameAs` in the root layout, which is how Google and AI search
 * tie these profiles to sq-events.pl. An empty list renders no icons and no
 * `sameAs`; add a profile here once it exists and is public.
 */

export type SocialNetwork = "facebook" | "instagram" | "linkedin" | "youtube";

export type SocialProfile = {
  network: SocialNetwork;
  url: string;
};

export const SOCIAL_PROFILES: readonly SocialProfile[] = [
  { network: "facebook", url: "https://www.facebook.com/profile.php?id=61594142406779" },
  // { network: "instagram", url: "https://www.instagram.com/..." },
  { network: "linkedin", url: "https://www.linkedin.com/company/sq-events-pl" },
];

/**
 * Google Business Profile (share link from the profile). Rendered as the
 * "Opinie w Google" link in the footer and listed in `Organization.sameAs`,
 * which ties the profile and the website together for Google and AI search.
 */
export const GOOGLE_BUSINESS_PROFILE_URL = "https://share.google/AIRThETyBC0AgWDO6";

export const SOCIAL_LABELS: Record<SocialNetwork, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};
