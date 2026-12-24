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

// Light card: contrasts with the navy blazer and matches the white site.
// The brand teal (#16B8A6) is too pale for small text on white, so text uses a
// deeper teal; the teal itself only tints the background.
const theme = {
  background: "#E6F4F1",
  // Layers, top first: soft white light behind the face, a teal wash that
  // builds up on the right behind the photo, a teal corner bottom right, and
  // a low teal fade along the bottom edge.
  // The text side on the left stays light from top to bottom, so the teal
  // text (top line, web address) never sits on teal.
  glow: [
    "radial-gradient(ellipse 620px 520px at 82% 16%, rgba(255,255,255,0.85), rgba(255,255,255,0.35) 45%, rgba(255,255,255,0) 100%)",
    "linear-gradient(90deg, rgba(22,184,166,0) 0%, rgba(22,184,166,0) 42%, rgba(22,184,166,0.16) 70%, rgba(22,184,166,0.32) 100%)",
    "radial-gradient(ellipse 620px 440px at 100% 100%, rgba(22,184,166,0.24), rgba(22,184,166,0) 100%)",
    // Teal along the bottom edge, fading out about 150px up, just below the
    // "Book a free audit call" line, so the web address stays on light.
    // (A linear fade: the renderer misplaces positioned radial gradients.)
    "linear-gradient(0deg, rgba(22,184,166,0.22) 0%, rgba(22,184,166,0.09) 12%, rgba(22,184,166,0) 23%)",
  ].join(", "),
  accent: "#0A6B60",
  heading: "#101828",
  body: "#475467",
} as const;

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
          backgroundColor: theme.background,
          // Soft teal glow behind the photo, reaching the right edge. (Done as
          // a gradient: the renderer clips a blurred shape into a hard edge.)
          backgroundImage: theme.glow,
          color: theme.heading,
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
              fontSize: 23,
              letterSpacing: 1.2,
              color: theme.accent,
              fontWeight: 600,
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            {siteConfig.title}
          </div>
          <div
            style={{
              fontFamily: "Manrope",
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: -1.5,
              marginTop: 30,
            }}
          >
            Stop guessing where your ad spend goes
          </div>
          <div
            style={{
              fontSize: 27,
              fontWeight: 500,
              color: theme.body,
              marginTop: 32,
            }}
          >
            Paid ads · Cold email · LinkedIn outreach · Tracking
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 25,
              fontWeight: 600,
              marginTop: 58,
            }}
          >
            <span style={{ color: theme.heading }}>Book a free audit call</span>
            <span style={{ color: theme.accent, margin: "0 12px" }}>·</span>
            <span style={{ color: theme.accent }}>{siteConfig.domain}</span>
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
