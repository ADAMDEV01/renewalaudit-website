/**
 * Public site URL. Set NEXT_PUBLIC_SITE_URL in production (e.g.
 * https://renewalaudit.com) so sitemap.xml, robots.txt and Open Graph tags
 * use absolute URLs.
 */
export function getSiteUrl(): string {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return url.replace(/\/+$/, "");
}
