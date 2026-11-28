import { ImageResponse } from "next/og";

export const alt = "TechWebSid — Web Design & Full-Stack Development Studio";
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
          padding: "64px 72px",
          background: "linear-gradient(135deg, #090b14 0%, #15112b 55%, #1e123b 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #6938ef, #9333ea)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
                color: "#ffffff",
              }}
            >
              {"</>"}
            </div>
            <div style={{ display: "flex", fontSize: "34px", fontWeight: 900 }}>
              <span>TechWeb</span>
              <span style={{ color: "#a78bfa" }}>Sid</span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              color: "#6ee7b7",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            <span>India Studio • Global Delivery</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Modern Websites That Turn Visitors Into Paying Clients.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#cbd5e1",
              lineHeight: 1.4,
            }}
          >
            High-performance Next.js websites, online stores & custom web platforms engineered directly by Siddharth Srivastava.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span style={{ color: "#c4b5fd", fontWeight: 700 }}>techwebsid.in</span>
          <span>99+ Core Web Vitals • Direct Founder Engineering</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
