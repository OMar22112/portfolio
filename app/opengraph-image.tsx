import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";

// Social share card: the hero in one frame. Dark, signal red surname, condensed poster type.
export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Edge runtime: the Node build of @vercel/og fails to load on Windows with Next 14.
export const runtime = "edge";

export default async function OpengraphImage() {
  const disp = await fetch(new URL("./fonts/BigShouldersDisplay-900.ttf", import.meta.url)).then((r) => r.arrayBuffer());
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "radial-gradient(circle at 78% 30%, #3a1512 0%, #0b0b0c 58%)",
          color: "#eeece6",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#97958e" }}>
          <span style={{ fontFamily: "Disp", fontSize: 40, color: "#eeece6" }}>{profile.initials}</span>
          <span>{profile.title}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontFamily: "Disp", textTransform: "uppercase", lineHeight: 0.86 }}>
          <span style={{ fontSize: 168, whiteSpace: "nowrap" }}>{profile.firstName}</span>
          <span style={{ fontSize: 168, color: "#ff3d2e", whiteSpace: "nowrap" }}>{profile.lastName}</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, maxWidth: 900, lineHeight: 1.3, borderTop: "1px solid #2a2a2f", paddingTop: 18 }}>
          {profile.intro}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Disp", data: disp, weight: 900, style: "normal" }] },
  );
}
