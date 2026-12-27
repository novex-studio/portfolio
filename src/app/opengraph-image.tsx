import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#050505",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 40 }}>NOVEX Studio</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 128, lineHeight: 1, letterSpacing: -5 }}>
          <span>We build</span>
          <span>digital products.</span>
        </div>
        <div style={{ fontSize: 28, color: "#858585" }}>Websites, web apps, Telegram bots, automation and SaaS</div>
      </div>
    ),
    size,
  );
}
