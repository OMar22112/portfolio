import { ImageResponse } from "next/og";

// Browser tab icon: red OA on near-black.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";
// Edge runtime: the Node build of @vercel/og fails to load on Windows with Next 14.
export const runtime = "edge";

export default async function Icon() {
  const disp = await fetch(new URL("./fonts/BigShouldersDisplay-900.ttf", import.meta.url)).then((r) => r.arrayBuffer());
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b0b0c",
          borderRadius: 6,
          color: "#ff3d2e",
          fontFamily: "Disp",
          fontSize: 24,
          lineHeight: 1,
        }}
      >
        OA
      </div>
    ),
    { ...size, fonts: [{ name: "Disp", data: disp, weight: 900, style: "normal" }] },
  );
}
