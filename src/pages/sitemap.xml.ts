import { getCollection } from "astro:content";

export async function GET() {
  const posts = (await getCollection("blog")).sort(
    (a, b) => a.data.sitemapOrder - b.data.sitemapOrder,
  );
  const urls = [
    `<url><loc>https://darulqutni.me/</loc><lastmod>2026-12-18</lastmod></url>`,
    ...["projects","history","blog","about","cv"].map(
      (slug) =>
        `  <url><loc>https://darulqutni.me/${slug}/</loc><lastmod>2026-12-20</lastmod></url>`,
    ),
    ...posts.map(
      (p) =>
        `  <url><loc>https://darulqutni.me/blog/${p.id}/</loc><lastmod>2026-12-18</lastmod></url>`,
    ),
  ];
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.join("\n") +
    `\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
