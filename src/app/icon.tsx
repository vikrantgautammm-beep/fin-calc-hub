import { ImageResponse } from "next/og";

export const size = { width: 96, height: 96 };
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
          backgroundColor: "#065F46",
          borderRadius: "24px",
          color: "#FFFFFF",
          fontSize: "58px",
          fontWeight: 800,
          fontFamily: "sans-serif",
        }}
      >
        ₹
      </div>
    ),
    { ...size }
  );
}
