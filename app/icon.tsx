import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Browser tab icon: red OA on near-black.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
  const disp = await readFile(join(process.cwd(), "app/fonts/BigShouldersDisplay-900.ttf"));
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
