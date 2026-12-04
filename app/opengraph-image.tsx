import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social-share card for every page. Built at build time; colours match the light theme tokens. */
export default function OpenGraphImage() {
  const beads = [
    [0, 120, "#0f5562"],
    [1, 156, "#5f9aa3"],
    [2, 180, "#0f5562"],
    [3, 190, "#5f9aa3"],
    [4, 178, "#0f5562"],
    [5, 148, "#5f9aa3"],
    [6, 112, "#0f5562"],
    [7, 80, "#b4d0d4"],
    [8, 60, "#0f5562"],
    [9, 62, "#5f9aa3"],
    [10, 84, "#0f5562"],
    [11, 118, "#5f9aa3"],
    [12, 150, "#0f5562"],
    [13, 176, "#5f9aa3"],
    [14, 190, "#0f5562"],
  ] as const;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          color: "#13232a",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#0f5562" }}>
            {SITE.fullName}
          </div>
          <div style={{ marginTop: 24, fontSize: 84, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
            Peptides, explained by the evidence
          </div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#34474e", maxWidth: 860 }}>{SITE.tagline}</div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", position: "relative", width: 640, height: 230 }}>
            {beads.map(([i, y, c]) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: i * 42,
                  top: y,
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  background: c,
                }}
              />
            ))}
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#13232a" }}>{SITE.name}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
