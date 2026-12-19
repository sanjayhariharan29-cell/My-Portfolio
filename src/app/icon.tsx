import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#E4D8B8",
          color: "#1C1812",
          border: "2px solid #1C1812",
          fontFamily: "Georgia, serif",
          fontSize: 22,
          fontWeight: 900,
        }}
      >
        H
      </div>
    ),
    { ...size }
  );
}
