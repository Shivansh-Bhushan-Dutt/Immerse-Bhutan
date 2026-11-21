import assert from "node:assert/strict";

const base = new URL(process.env.BASE_URL || "http://localhost:3000");
const sitemap = await fetch(new URL("/sitemap.xml", base));
assert.equal(sitemap.status, 200, "Sitemap is unavailable");
const sitemapXml = await sitemap.text();
const pending = ["/", ...Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g), (match) => new URL(match[1]).pathname)];
const pages = new Map();
const assets = new Set(["/favicon.ico"]);
const fragments = [];

while (pending.length) {
  const pathname = pending.shift();
  if (pages.has(pathname)) continue;
  const response = await fetch(new URL(pathname, base));
  assert.equal(response.status, 200, `Broken page: ${pathname}`);
  const html = await response.text();
  assert.match(html, /<title>[^<]*Immerse Bhutan/, `Missing page title: ${pathname}`);
  pages.set(pathname, html);

  for (const match of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), new URL(pathname, base));
    if (url.origin !== base.origin || url.pathname.startsWith("/api/")) continue;
    pending.push(url.pathname);
    if (url.hash) fragments.push({ path: url.pathname, id: decodeURIComponent(url.hash.slice(1)) });
  }
  for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const url = new URL(match[1].replaceAll("&amp;", "&"), base);
    if (url.origin === base.origin && (url.pathname.startsWith("/_next/") || /\.(?:png|jpg|jpeg|webp|ico|css|js)$/.test(url.pathname))) assets.add(url.pathname + url.search);
  }
  const navigation = await fetch(new URL(pathname, base), { headers: { RSC: "1" } });
  assert.equal(navigation.status, 200, `Client navigation failed: ${pathname}`);
  assert.ok(navigation.headers.get("content-type")?.includes("text/x-component"), `Invalid navigation response: ${pathname}`);
  await navigation.text();
}
for (const { path, id } of fragments) assert.ok(pages.get(path)?.includes(`id="${id}"`), `Broken section link: ${path}#${id}`);
for (const asset of assets) assert.equal((await fetch(new URL(asset, base))).status, 200, `Broken asset: ${asset}`);
assert.equal((await fetch(new URL("/this-page-does-not-exist/", base))).status, 404, "Unknown pages should return 404");

console.log(`Passed: ${pages.size} pages, ${pages.size} client-navigation responses, ${assets.size} assets, ${fragments.length} section links, and 404 handling.`);
