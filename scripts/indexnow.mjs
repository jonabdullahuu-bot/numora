// Submit URLs to IndexNow (Bing, Yandex, Seznam, Naver, etc.).
//
// Usage:
//   npm run indexnow                 -> submits every URL in the live sitemap
//   npm run indexnow -- <url> [...]  -> submits only the given URLs
//
// The key file must be live at https://numoralookup.com/<KEY>.txt (served from /public).

const KEY = "6700583754e6be4f7e3f916f4d8ad124";
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://numoralookup.com").replace(/\/$/, "");
const HOST = new URL(SITE).host;
const KEY_LOCATION = `${SITE}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function urlsFromSitemap() {
  const res = await fetch(`${SITE}/sitemap.xml`);
  if (!res.ok) throw new Error(`Could not fetch sitemap: HTTP ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
}

async function main() {
  const keyRes = await fetch(KEY_LOCATION);
  const keyBody = keyRes.ok ? (await keyRes.text()).trim() : "";
  if (keyBody !== KEY) {
    throw new Error(`Key file not live or wrong at ${KEY_LOCATION} (HTTP ${keyRes.status}). Deploy first.`);
  }

  const args = process.argv.slice(2);
  const urlList = args.length ? args : await urlsFromSitemap();
  if (!urlList.length) throw new Error("No URLs to submit.");

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
  });

  console.log(`IndexNow responded HTTP ${res.status} for ${urlList.length} URL(s):`);
  urlList.forEach((u) => console.log("  " + u));
  if (res.status !== 200 && res.status !== 202) {
    console.error(await res.text());
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
