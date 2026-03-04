import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0a0a0a",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              color: "#fafafa",
              letterSpacing: "-0.02em",
            }}
          >
            Kvlar
          </div>
          <div
            style={{
              fontSize: "32px",
              color: "#22d3ee",
              textAlign: "center",
            }}
          >
            Bulletproof security for AI agents
          </div>
          <div
            style={{
              fontSize: "20px",
              color: "#a1a1a1",
              textAlign: "center",
              maxWidth: "800px",
            }}
          >
            Open-source policy engine and runtime security layer for AI agent tool calls
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
