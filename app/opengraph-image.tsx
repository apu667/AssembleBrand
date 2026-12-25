import { ImageResponse } from "next/og";

export const alt = "AssembleBrand — Creative growth for real estate and growing businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      width: "100%",
      height: "100%",
      padding: "68px 76px",
      background: "#f7f7f3",
      color: "#171717",
      fontFamily: "Arial, sans-serif",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 700 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 54, height: 54, borderRadius: 16, background: "#171717", color: "#a5d65b", fontSize: 34 }}>A</div>
        AssembleBrand
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
        <div style={{ display: "flex", color: "#659d22", fontSize: 20, fontWeight: 700, letterSpacing: 5, textTransform: "uppercase" }}>Your Creative Growth Partner</div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 20, fontSize: 66, lineHeight: 1.08, fontWeight: 700, letterSpacing: -3 }}><div style={{ display: "flex" }}>Look ready to grow.</div><div style={{ display: "flex" }}>Give people a reason to choose you.</div></div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 24, color: "#525252" }}>Creative marketing for real estate and growing businesses.</div>
      </div>
      <div style={{ display: "flex", width: 78, height: 8, borderRadius: 8, background: "#a5d65b" }} />
    </div>,
    size,
  );
}
