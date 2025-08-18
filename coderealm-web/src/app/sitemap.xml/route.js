export const runtime = "edge";

export async function GET() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const urls = ["", "create", "join", "open", "previous"];
  const now = new Date().toISOString();

  const xml = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
    ...urls.map(
      (p) => `<url>
  <loc>${base}/${p}</loc>
  <lastmod>${now}</lastmod>
  <changefreq>daily</changefreq>
  <priority>${p === "" ? "1.0" : "0.8"}</priority>
</url>`
    ),
    `</urlset>`,
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "cache-control": "public, max-age=86400",
    },
  });
}
