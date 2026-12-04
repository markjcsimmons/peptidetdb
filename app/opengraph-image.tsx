import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social-share card for every page. Built at build time; colours match the light theme tokens. */
export default function OpenGraphImage() {
  const beads = [
    [0, 120, "#0b5d52"],
    [1, 156, "#5db8a6"],
    [2, 180, "#0b5d52"],
    [3, 190, "#5db8a6"],
    [4, 178, "#0b5d52"],
    [5, 148, "#5db8a6"],
    [6, 112, "#0b5d52"],
    [7, 80, "#f0c56e"],
    [8, 60, "#0b5d52"],
    [9, 62, "#5db8a6"],
    [10, 84, "#0b5d52"],
    [11, 118, "#5db8a6"],
    [12, 150, "#0b5d52"],
    [13, 176, "#5db8a6"],
    [14, 190, "#0b5d52"],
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
          color: "#0f2328",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#0b5d52" }}>
            {SITE.fullName}
          </div>
          <div style={{ marginTop: 24, fontSize: 84, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
            Peptides, explained by the evidence
          </div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#2e4248", maxWidth: 860 }}>{SITE.tagline}</div>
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
          <div style={{ fontSize: 44, fontWeight: 700, color: "#0f2328" }}>{SITE.name}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
