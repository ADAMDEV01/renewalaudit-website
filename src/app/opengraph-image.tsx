import { ImageResponse } from "next/og";

export const alt =
  "RenewalAudit — Know What You're Paying For. Never Miss a Renewal.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          background: "#101C2C",
          padding: "80px 90px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#1A2B3F",
          }}
        >
          <div
            style={{
              width: 34,
              height: 16,
              borderLeft: "8px solid #2C8C79",
              borderBottom: "8px solid #2C8C79",
              transform: "rotate(-45deg) translate(3px, -4px)",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 56,
            color: "#EAF0F5",
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: -2,
            maxWidth: 940,
          }}
        >
          Take Control of Your Recurring Business Costs.
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 32,
            color: "#2C8C79",
            fontSize: 30,
            fontWeight: 600,
            letterSpacing: 4,
          }}
        >
          RENEWALAUDIT — CONTRACT &amp; SUBSCRIPTION AUDIT
        </div>
      </div>
    ),
    { ...size },
  );
}
