import { ImageResponse } from "next/og";

export const alt = "Virender Vikram Singh — Digital and Product Analytics Leader";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: "#020617", color: "white", padding: "70px", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: 999, background: "rgba(59,130,246,.24)", filter: "blur(100px)", right: -180, top: -280 }} />
        <div style={{ position: "absolute", inset: 0, opacity: .15, backgroundImage: "linear-gradient(rgba(148,163,184,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.25) 1px, transparent 1px)", backgroundSize: "54px 54px" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 54, height: 54, borderRadius: 16, background: "linear-gradient(135deg,#3B82F6,#06B6D4)", fontSize: 20, fontWeight: 700 }}>VS</div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>Virender Vikram Singh</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#60a5fa", fontSize: 15, letterSpacing: 4, textTransform: "uppercase", marginBottom: 22 }}>Digital Analytics · Product Intelligence · AI</div>
            <div style={{ maxWidth: 940, fontSize: 74, lineHeight: .98, letterSpacing: -4, fontWeight: 700 }}>Analytics that moves business forward.</div>
            <div style={{ marginTop: 28, color: "#94a3b8", fontSize: 23 }}>Transforming product, marketing, and customer data into measurable business growth.</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
