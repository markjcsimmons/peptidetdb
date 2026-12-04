import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social-share card for every page. Built at build time; colours match the light theme tokens. */
export default function OpenGraphImage() {
  const beads = [
    [0, 120, "#14248a"],
    [1, 156, "#5468d4"],
    [2, 180, "#14248a"],
    [3, 190, "#5468d4"],
    [4, 178, "#14248a"],
    [5, 148, "#5468d4"],
    [6, 112, "#14248a"],
    [7, 80, "#93a2ee"],
    [8, 60, "#14248a"],
    [9, 62, "#5468d4"],
    [10, 84, "#14248a"],
    [11, 118, "#5468d4"],
    [12, 150, "#14248a"],
    [13, 176, "#5468d4"],
    [14, 190, "#14248a"],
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
          color: "#0e1433",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 4, color: "#14248a", textTransform: "uppercase" }}>
            {SITE.fullName}
          </div>
          <div style={{ marginTop: 24, fontSize: 84, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
            Peptides, explained by the evidence
          </div>
          <div style={{ marginTop: 24, fontSize: 32, color: "#2b3258", maxWidth: 860 }}>{SITE.tagline}</div>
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
          <div style={{ fontSize: 44, fontWeight: 700, color: "#0e1433" }}>{SITE.name}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
