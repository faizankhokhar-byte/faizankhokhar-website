import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} | ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(
    path.join(process.cwd(), "public/images/faizan-hero-cutout-waist.png")
  );
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#101828",
          color: "white",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            right: 120,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "rgba(22,184,166,0.22)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 0 0 72px",
            width: 780,
          }}
        >
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              color: "#16B8A6",
              fontWeight: 700,
              textTransform: "uppercase",
            }}
          >
            {siteConfig.title}
          </div>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              lineHeight: 1.08,
              marginTop: 24,
            }}
          >
            Stop guessing where your ad spend goes.
          </div>
          <div style={{ fontSize: 26, color: "#CBD5E1", marginTop: 28 }}>
            Ads · Conversion tracking · GA4 & GTM · Automation
          </div>
          <div
            style={{ fontSize: 26, fontWeight: 700, marginTop: 44, color: "white" }}
          >
            {`${siteConfig.name} · ${siteConfig.domain}`}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", flex: 1 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} alt="" height={600} style={{ objectFit: "contain" }} />
        </div>
      </div>
    ),
    size
  );
}
