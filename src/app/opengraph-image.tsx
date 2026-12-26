import { ImageResponse } from "next/og";

export const alt =
  "Kids Fun Activities — India's Everyday Kids Activity Platform (Play • Learn • Create • Explore)";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAF6EE",
          padding: "56px 64px",
          fontFamily: "Georgia, serif",
          border: "16px solid #1A221E",
        }}
      >
        {/* Top masthead */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderBottom: "2px solid #1A221E",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "12px",
                backgroundColor: "#1A221E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  transform: "rotate(45deg)",
                  backgroundColor: "#E09A24",
                  border: "3px solid #C8432D",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 700,
                  color: "#1A221E",
                  lineHeight: 1.05,
                }}
              >
                Kids Fun Activities
              </span>
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  fontFamily: "system-ui, sans-serif",
                  color: "#1F5C52",
                  letterSpacing: "2.5px",
                  marginTop: "6px",
                }}
              >
                PLAY • LEARN • CREATE • EXPLORE
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              backgroundColor: "#1F4A5C",
              color: "#FAF6EE",
              borderRadius: "6px",
              padding: "10px 20px",
              fontSize: "17px",
              fontWeight: 700,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            INDIA · AGES 4–8 · EN | हिंदी
          </div>
        </div>

        {/* Editorial Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              color: "#1A221E",
              lineHeight: 1.02,
              letterSpacing: "-2px",
            }}
          >
            Everyday play ideas,
          </div>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              fontStyle: "italic",
              color: "#C8432D",
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
            }}
          >
            zero printer needed.
          </div>
          <div
            style={{
              fontSize: "24px",
              fontFamily: "system-ui, sans-serif",
              color: "#4B544E",
              marginTop: "22px",
              lineHeight: 1.4,
            }}
          >
            15-minute screen-free activities from the Indian kitchen drawer —
            plus calm mini-games, festivals & printable A4 sheets.
          </div>
        </div>

        {/* Bottom color-block strip */}
        <div
          style={{
            display: "flex",
            width: "100%",
            border: "2px solid #1A221E",
            borderRadius: "8px",
            overflow: "hidden",
            fontFamily: "system-ui, sans-serif",
            fontSize: "18px",
            fontWeight: 700,
          }}
        >
          <div style={{ flex: 1, backgroundColor: "#C8432D", color: "#FAF6EE", padding: "14px 20px", display: "flex" }}>
            01 · Play
          </div>
          <div style={{ flex: 1, backgroundColor: "#1F5C52", color: "#FAF6EE", padding: "14px 20px", display: "flex" }}>
            02 · Learn
          </div>
          <div style={{ flex: 1, backgroundColor: "#E09A24", color: "#1A221E", padding: "14px 20px", display: "flex" }}>
            03 · Create
          </div>
          <div style={{ flex: 1, backgroundColor: "#1F4A5C", color: "#FAF6EE", padding: "14px 20px", display: "flex" }}>
            04 · Explore
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
