import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} | ${siteConfig.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Link-preview card (WhatsApp, LinkedIn, Facebook, X). Uses the site's own
// fonts so headings render properly bold; the default fallback font has no
// bold weight. Fonts are bundled (SIL OFL) because Google Fonts can't be
// fetched at build time everywhere.
const fontDir = path.join(process.cwd(), "src", "assets", "og-fonts");

// The photo is pre-sized to exactly 435×600 (Lanczos, lightly sharpened) from
// siteConfig.portraitImage, so it is drawn 1:1 instead of being scaled down
// here, which looked soft. Re-make it if the homepage photo changes.
const photoPath = path.join(process.cwd(), "src", "assets", "og", "og-photo.png");
const photoSize = { width: 435, height: 600 };

// Brighter shades of the brand teal (#16B8A6), so small text stays readable
// on the dark background and its teal glow.
const tealLight = "#5EEAD4";
const textSoft = "#E2E8F0";
const textShadow = "0 2px 10px rgba(0, 0, 0, 0.45)";

export default async function OpenGraphImage() {
  const [photo, manrope800, inter500, inter600] = await Promise.all([
    readFile(photoPath),
    readFile(path.join(fontDir, "manrope-latin-800-normal.woff")),
    readFile(path.join(fontDir, "inter-latin-500-normal.woff")),
    readFile(path.join(fontDir, "inter-latin-600-normal.woff")),
  ]);
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#101828",
          // Brand teal glow across the top, reaching the right edge. (A blurred
          // circle was used before, but the renderer clipped its blur into a
          // hard edge that left a dark strip on the right.)
          backgroundImage:
            "radial-gradient(ellipse 760px 560px at 74% 2%, rgba(22,184,166,0.30), rgba(22,184,166,0.14) 45%, rgba(22,184,166,0) 100%)",
          color: "white",
          fontFamily: "Inter",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 0 0 72px",
            width: 790,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 22,
              letterSpacing: 1.2,
              color: tealLight,
              fontWeight: 600,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              textShadow,
            }}
          >
            <div
              style={{
                width: 32,
                height: 3,
                borderRadius: 2,
                background: tealLight,
                marginRight: 14,
              }}
            />
            {siteConfig.title}
          </div>
          <div
            style={{
              fontFamily: "Manrope",
              fontSize: 70,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: -1.5,
              marginTop: 26,
              textShadow,
            }}
          >
            Stop guessing where your ad spend goes.
          </div>
          <div
            style={{
              fontSize: 27,
              fontWeight: 500,
              color: textSoft,
              marginTop: 28,
              textShadow,
            }}
          >
            Paid ads · Cold email · LinkedIn outreach · Tracking
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 25,
              fontWeight: 600,
              marginTop: 44,
              textShadow,
            }}
          >
            <span style={{ color: "white" }}>{siteConfig.name}</span>
            <span style={{ color: tealLight, margin: "0 12px" }}>·</span>
            <span style={{ color: tealLight }}>{siteConfig.domain}</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", flex: 1 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} alt="" width={photoSize.width} height={photoSize.height} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: manrope800, weight: 800, style: "normal" },
        { name: "Inter", data: inter500, weight: 500, style: "normal" },
        { name: "Inter", data: inter600, weight: 600, style: "normal" },
      ],
    }
  );
}
