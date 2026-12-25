import { ImageResponse } from "next/og";

export const alt = "Digiroots — digital marketing agency in Kolhapur & Pune";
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
          justifyContent: "space-between",
          backgroundColor: "#0D451F",
          color: "#FAFEF3",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 64, fontWeight: 700, letterSpacing: -2 }}>
          <span>digiroots</span>
          <span style={{ width: 18, height: 18, borderRadius: 9999, backgroundColor: "#78B828", marginLeft: 6 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1, maxWidth: 980 }}>
            Digital Marketing Agency in Kolhapur &amp; Pune
          </div>
          <div style={{ fontSize: 32, color: "#E5F7DD" }}>
            Websites · Social Media · Reels · Branding · Meta Ads
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#AFD883" }}>
          <span>digiroots.co</span>
          <span>+91 70284 69067</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
