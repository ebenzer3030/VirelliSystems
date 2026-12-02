import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Virelli Systems: AI Engineering & Business Systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background:
            "radial-gradient(60% 60% at 75% 30%, rgba(61,92,255,0.35) 0%, rgba(5,6,10,1) 70%)",
          backgroundColor: "#05060A",
          color: "#F5F7FA",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, letterSpacing: 8 }}>
          <span style={{ fontWeight: 700 }}>VIRELLI</span>
          <span style={{ marginLeft: 16, color: "#6E8CFF" }}>SYSTEMS</span>
        </div>
        <div style={{ display: "flex", marginTop: 48, fontSize: 72, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
          We engineer smarter ways to work.
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 32, color: "#8B93A7" }}>
          Custom AI · Automation · Software · Integrations
        </div>
      </div>
    ),
    size
  );
}
