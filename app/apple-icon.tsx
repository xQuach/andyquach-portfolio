import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 90,
          background: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F1F5F9",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          borderRadius: 32,
          letterSpacing: "-2px",
        }}
      >
        AQ
      </div>
    ),
    {
      ...size,
    }
  );
}
