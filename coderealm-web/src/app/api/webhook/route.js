import { createHmac, timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;

const MAX_SKEW_SEC = 300;

function normalizeSig(s) {
  if (!s) return null;
  return s.startsWith("sha256=") ? s.slice(7) : s;
}

function safeEqualHex(a, b) {
  const A = Buffer.from(a || "", "hex");
  const B = Buffer.from(b || "", "hex");
  if (A.length !== B.length || A.length === 0) return false;
  return timingSafeEqual(A, B);
}

function sign(secret, timestamp, raw) {
  const h = createHmac("sha256", secret);
  h.update(`${timestamp}.${raw}`);
  return h.digest("hex");
}

async function parseBody(req) {
  const raw = await req.text();
  let json = null;
  try {
    if (req.headers.get("content-type")?.includes("application/json")) {
      json = JSON.parse(raw || "{}");
    }
  } catch {}
  return { raw, json };
}

function eventTypeFrom(req, json) {
  return (
    req.headers.get("x-event-type") ||
    json?.type ||
    json?.event ||
    json?.action ||
    "unknown"
  );
}

export async function GET() {
  return new Response("ok", {
    status: 200,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

export async function HEAD() {
  return new Response(null, { status: 204 });
}

export async function POST(req) {
  const secret = process.env.WEBHOOK_SECRET || "";
  const tsHeader = req.headers.get("x-timestamp") || "";
  const signatureHeader =
    req.headers.get("x-hub-signature-256") ||
    req.headers.get("x-signature") ||
    "";

  const { raw, json } = await parseBody(req);

  if (!secret) {
    if (process.env.NODE_ENV === "production") {
      return Response.json({ error: "WEBHOOK_SECRET not configured" }, { status: 500 });
    }
    return Response.json(
      { status: "ok", mode: "dev-unverified", event: eventTypeFrom(req, json), received: json ?? raw },
      { status: 202 }
    );
  }

  const normalizedSig = normalizeSig(signatureHeader);
  const expected = sign(secret, tsHeader, raw);

  const nowSec = Math.floor(Date.now() / 1000);
  const tsSec = /^\d+$/.test(tsHeader) ? parseInt(tsHeader, 10) : 0;
  const fresh = tsSec > 0 ? Math.abs(nowSec - tsSec) <= MAX_SKEW_SEC : true;

  if (!normalizedSig || !safeEqualHex(expected, normalizedSig) || !fresh) {
    return Response.json(
      { error: "invalid_signature", fresh, ts: tsHeader },
      { status: 401 }
    );
  }

  const type = eventTypeFrom(req, json);
  try {
    switch (type) {
      case "room.created":
        break;
      case "room.updated":
        break;
      case "room.deleted":
        break;
      case "user.created":
        break;
      default:
        break;
    }
  } catch (e) {
    return Response.json({ error: "handler_error", message: e?.message || "failed" }, { status: 500 });
  }

  return Response.json({ status: "ok", type }, { status: 202 });
}
