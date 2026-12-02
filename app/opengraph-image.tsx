import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Auto-generated social preview image (used for Open Graph and Twitter cards).
export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#ffffff",
          color: "#09090b",
        }}
      >
        <div style={{ width: 64, height: 8, background: "#4f46e5", borderRadius: 4 }} />
        <div style={{ marginTop: 40, fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
        <div style={{ marginTop: 16, fontSize: 40, color: "#52525b" }}>{site.tagline}</div>
      </div>
    ),
    size,
  );
}
