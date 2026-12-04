#!/usr/bin/env node
/**
 * Tells IndexNow (Bing, Yandex, Seznam, ...) that the site's pages changed, so
 * they recrawl them now instead of whenever they next get round to it. Bing's
 * index is also what ChatGPT search reads.
 *
 * Usage:  node scripts/indexnow.mjs https://sq-events.pl
 *
 * Reads every URL from the live /sitemap.xml and submits them in one request.
 * Ownership is proven by the key file served at /<key>.txt (it lives in
 * public/ — IndexNow keys are public by design, not a secret).
 *
 * Run after a deploy that touched apps/web; the production workflow does this.
 * Exits non-zero on failure so CI shows it, but the workflow step is
 * continue-on-error: a failed ping must never fail a deploy.
 */

const INDEXNOW_KEY = "6204646b1a3149ca25e2042ac61513aa";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const siteArg = process.argv[2];
if (!siteArg) {
  console.error("Usage: node scripts/indexnow.mjs https://example.com");
  process.exit(2);
}

const siteUrl = siteArg.replace(/\/+$/, "");
const host = new URL(siteUrl).host;
const keyLocation = `${siteUrl}/${INDEXNOW_KEY}.txt`;

async function main() {
  // The key file has to be live before IndexNow will accept anything.
  const keyResponse = await fetch(keyLocation);
  const keyBody = keyResponse.ok ? (await keyResponse.text()).trim() : "";
  if (keyBody !== INDEXNOW_KEY) {
    throw new Error(`Key file ${keyLocation} is not served correctly (HTTP ${keyResponse.status}).`);
  }

  const sitemapResponse = await fetch(`${siteUrl}/sitemap.xml`);
  if (!sitemapResponse.ok) {
    throw new Error(`Could not read ${siteUrl}/sitemap.xml (HTTP ${sitemapResponse.status}).`);
  }
  const sitemap = await sitemapResponse.text();
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => match[1].trim())
    .filter((url) => new URL(url).host === host);

  if (urlList.length === 0) {
    throw new Error("Sitemap contains no URLs for this host.");
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation, urlList }),
  });

  // 200 = accepted, 202 = accepted, key validation pending.
  if (response.status !== 200 && response.status !== 202) {
    const body = await response.text().catch(() => "");
    throw new Error(`IndexNow rejected the submission: HTTP ${response.status} ${body}`.trim());
  }

  console.log(`IndexNow: submitted ${urlList.length} URLs for ${host} (HTTP ${response.status}).`);
}

main().catch((error) => {
  console.error(`IndexNow: ${error.message}`);
  process.exit(1);
});
