export const runtime = "edge";

export async function GET() {
  const body = [
    "User-agent: *",
    "Allow: /",
    "Sitemap: https://your-domain.example/sitemap.xml",
  ].join("\n");

  return new Response(body, {
    status: 200,
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=86400" },
  });
}
