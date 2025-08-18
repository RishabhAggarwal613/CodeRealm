import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "CodeRealm";
export const contentType = "image/png";
export const size = { width: 1200, height: 630 };

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const title = searchParams.get("t") || "CodeRealm";
  const subtitle = searchParams.get("s") || "Collaborate. Code. Ship.";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(135deg,#0b1020 0%,#151a2e 50%,#221a3a 100%)",
          color: "white",
          padding: "60px",
          justifyContent: "space-between",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background:
                "conic-gradient(from 0deg, #7c3aed, #06b6d4, #22c55e, #eab308, #f43f5e, #7c3aed)",
              filter: "saturate(1.2)",
            }}
          />
          <div style={{ fontSize: 28, opacity: 0.9 }}>CodeRealm</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05 }}>
            {title}
          </div>
          <div style={{ fontSize: 28, opacity: 0.8 }}>{subtitle}</div>
        </div>

        <div style={{ display: "flex", gap: 24, opacity: 0.85, fontSize: 22 }}>
          <span>Real-time Editor</span>
          <span>•</span>
          <span>Voice</span>
          <span>•</span>
          <span>AI Assist</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
