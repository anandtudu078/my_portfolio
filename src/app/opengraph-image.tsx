import { ImageResponse } from "next/og";

export const alt = "Anand Tudu — Full-Stack & AI Systems Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#09090B",
          color: "#FAFAFA",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 24,
            right: 24,
            bottom: 24,
            left: 24,
            border: "1px solid #27272A",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 11,
              right: 11,
              bottom: 11,
              left: 11,
              border: "1px solid rgba(255,255,255,0.035)",
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 25,
              height: 25,
              borderTop: "2px solid #71717A",
              borderLeft: "2px solid #71717A",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 25,
              height: 25,
              borderTop: "2px solid #71717A",
              borderRight: "2px solid #71717A",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: 25,
              height: 25,
              borderBottom: "2px solid #71717A",
              borderLeft: "2px solid #71717A",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 0,
              width: 25,
              height: 25,
              borderBottom: "2px solid #71717A",
              borderRight: "2px solid #71717A",
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              transform: "translateY(-8px)",
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 76,
                lineHeight: 1.1,
                fontWeight: 700,
                letterSpacing: "-3px",
              }}
            >
              Anand Tudu
            </p>
            <p
              style={{
                margin: "20px 0 0",
                color: "#A1A1AA",
                fontSize: 25,
                letterSpacing: "0.2px",
              }}
            >
              Full-Stack &amp; AI Systems Engineer
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginTop: 44,
                color: "#A1A1AA",
                fontFamily: "monospace",
                fontSize: 17,
                letterSpacing: "0.5px",
              }}
            >
              {[
                ["Next.js", false],
                ["Python", true],
                ["FastAPI", true],
                ["AI Agents", true],
              ].map(([label, hasSeparator], index) => (
                <div key={index} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  {hasSeparator && <span style={{ color: "#52525B" }}>•</span>}
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: 28,
              right: 30,
              color: "#52525B",
              fontFamily: "monospace",
              fontSize: 12,
              letterSpacing: "2px",
            }}
          >
            PORTFOLIO / 2026
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}