import { ImageResponse } from "next/og";

export const alt =
  "SitoOra — Realizzazione Siti Web Professionali in 72 Ore da 400€";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px",
          background:
            "linear-gradient(135deg, #0d111d 0%, #141414 55%, #1a1229 100%)",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 34,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            <span style={{ color: "#60a5fa" }}>Sito</span>
            <span style={{ color: "#a78bfa" }}>Ora</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "9999px",
              border: "1px solid rgba(96, 165, 250, 0.45)",
              background: "rgba(37, 99, 235, 0.16)",
              color: "#bfdbfe",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            Roma & Tutta Italia
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              color: "#ffffff",
            }}
          >
            Realizzazione Siti Web Professionali
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              lineHeight: 1.35,
              color: "#cbd5e1",
            }}
          >
            Sviluppo web moderno, manutenzione continua e ottimizzazione SEO per
            far crescere la tua attività online.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "14px 26px",
              borderRadius: "9999px",
              background: "rgba(34, 197, 94, 0.16)",
              border: "1px solid rgba(74, 222, 128, 0.4)",
              color: "#86efac",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Live in 72 Ore
          </div>
          <div
            style={{
              display: "flex",
              padding: "14px 26px",
              borderRadius: "9999px",
              background: "rgba(59, 130, 246, 0.18)",
              border: "1px solid rgba(96, 165, 250, 0.4)",
              color: "#93c5fd",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Sito Vetrina da 400€
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: "auto",
              fontSize: 24,
              color: "#94a3b8",
            }}
          >
            sitoora.it
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
