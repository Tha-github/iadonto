import { ImageResponse } from "next/og";
import { dentistAdsSearch } from "@/content/dentist-ads";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = dentistAdsSearch.alt;

export default function DentistAdsShareImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "72px 84px", background: "#07120f", color: "#f2fffb", borderTop: "12px solid #2aae8a" }}>
      <div style={{ color: "#7fe3c6", fontSize: 36, marginBottom: 36 }}>IAdonto</div>
      <div style={{ fontSize: 72, lineHeight: 1.1 }}>Tráfego pago para dentista</div>
      <div style={{ fontSize: 32, color: "#cff7ea", marginTop: 36 }}>Google Ads · Pacientes da sua região no WhatsApp</div>
    </div>,
    size,
  );
}
