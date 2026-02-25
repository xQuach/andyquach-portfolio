import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 18,
          background: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F1F5F9",
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          borderRadius: 6,
          letterSpacing: "-0.5px",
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
