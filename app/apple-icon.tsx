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
          background: "linear-gradient(135deg, #D4745B 0%, #c46a52 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FAF7F0",
          fontWeight: 700,
          fontFamily: "Georgia, serif",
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
