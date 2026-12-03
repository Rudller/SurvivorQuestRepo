const DEV_BACKEND_API_URL = "http://localhost:3001";

function normalizeBaseUrl(url: string) {
  return url.replace(/\/+$/, "");
}

/**
 * Adres backendu dla zapytań z przeglądarki (galeria).
 *
 * Bez NEXT_PUBLIC_BACKEND_API_URL build produkcyjny pyta ten sam host, z którego
 * przyszła strona — Traefik kieruje /api na backend na każdej domenie. Wcześniej
 * domyślnym adresem był localhost:3001 także na produkcji, a obraz web nie dostaje
 * tej zmiennej, więc galeria u klienta kończyła się „Failed to fetch”.
 */
export function getBackendApiUrl() {
  const candidate = process.env.NEXT_PUBLIC_BACKEND_API_URL?.trim();
  if (candidate) {
    return normalizeBaseUrl(candidate);
  }
  return process.env.NODE_ENV === "production" ? "" : DEV_BACKEND_API_URL;
}

export function buildBackendApiUrl(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getBackendApiUrl()}/api${normalizedPath}`;
}
