export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

function humanize(seconds) {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${d}d ${h}h ${m}m ${s}s`;
}

export async function GET() {
  const now = new Date();
  const uptimeSec = Math.floor(process.uptime());
  const mem = process.memoryUsage();

  const body = {
    status: "ok",
    service: "coderealm-web",
    env: process.env.NODE_ENV ?? "development",
    timestamp: now.toISOString(),
    uptime: { seconds: uptimeSec, human: humanize(uptimeSec) },
    region: process.env.VERCEL_REGION ?? null,
    commit: process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GIT_COMMIT ?? null,
    version: process.env.NEXT_PUBLIC_APP_VERSION ?? null,
    metrics: {
      memory: {
        rss: mem.rss,
        heapUsed: mem.heapUsed,
        heapTotal: mem.heapTotal,
        external: mem.external,
      },
    },
  };

  return Response.json(body, {
    status: 200,
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
  });
}

export async function HEAD() {
  return new Response(null, {
    status: 204,
    headers: { "Cache-Control": "no-store, no-cache, must-revalidate" },
  });
}
