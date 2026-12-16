import { ImageResponse } from "next/og";

export const alt = "RupeeMetric — Free Finance Calculators, Scenarios & Comparisons";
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
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF9F6",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#065F46",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              fontSize: "30px",
              fontWeight: 800,
            }}
          >
            ₹
          </div>
          <div style={{ display: "flex", fontSize: "32px", fontWeight: 800, color: "#0F172A" }}>
            Rupee<span style={{ color: "#047857" }}>Metric</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: "58px", fontWeight: 800, lineHeight: 1.1, color: "#0F172A" }}>
            Plan your investments, loans &amp; taxes in seconds.
          </div>
          <div style={{ fontSize: "26px", color: "#475569" }}>
            12 Interactive Calculators · 975+ Scenarios · In-Hand Salary · Comparisons
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E7E5E4",
            paddingTop: "24px",
            fontSize: "22px",
            fontWeight: 600,
            color: "#065F46",
          }}
        >
          <span>www.rupeemetric.in</span>
          <span>100% Free · Client-Side Math</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
