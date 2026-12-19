import { ImageResponse } from "next/og";
import { gazetteData } from "@/data/gazette";

export const alt = `${gazetteData.edition.title} — ${gazetteData.profile.name}`;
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
          background: "#E4D8B8",
          padding: "16px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            border: "3px solid #1C1812",
            padding: "6px",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              color: "#1C1812",
              padding: "36px 52px",
              border: "1px solid #1C1812",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 20,
                letterSpacing: 3,
                textTransform: "uppercase",
                borderBottom: "2px solid #1C1812",
                paddingBottom: 14,
              }}
            >
              <span>{gazetteData.edition.editionLabel}</span>
              <span style={{ color: "#8C1D18" }}>
                {gazetteData.edition.volumeIssue}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>
                {gazetteData.edition.title}
              </div>
              <div
                style={{
                  fontSize: 28,
                  marginTop: 22,
                  maxWidth: 920,
                  fontStyle: "italic",
                  color: "#5A4F3D",
                }}
              >
                {gazetteData.profile.positioning}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 20,
                borderTop: "2px solid #1C1812",
                paddingTop: 14,
                color: "#5A4F3D",
              }}
            >
              <span>
                {gazetteData.profile.name} &middot; B.Tech AI &amp; ML, HiCET
              </span>
              <span>{gazetteData.edition.location}</span>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
