import { ImageResponse } from "next/og";
import { searchContent } from "@/content/search";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = searchContent.shareAlt;

export default function ShareImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: "72px 84px", background: "#07120f", color: "#f2fffb", borderTop: "12px solid #2aae8a" }}>
      <div style={{ color: "#7fe3c6", fontSize: 36, marginBottom: 36 }}>IAdonto</div>
      <div style={{ fontSize: 64, lineHeight: 1.1, maxWidth: 980 }}>Inteligência artificial para clínicas odontológicas</div>
      <div style={{ fontSize: 29, color: "#cff7ea", marginTop: 36 }}>Captação de pacientes e agendamento pelo WhatsApp</div>
    </div>,
    size,
  );
}
